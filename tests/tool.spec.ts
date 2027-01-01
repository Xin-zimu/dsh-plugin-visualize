import { describe, expect, it } from 'vitest'
import { Context } from '@deepseek-ai/cordis'
import { ToolsService } from '@deepseek-ai/dsh-tools'
import { apply, Config } from '../src/index.ts'
import { visualizeTool } from '../src/tool.ts'
import { visualizeSkillProvider } from '../src/skill.ts'

/**
 * The workspace write must run under the *session-level* sandbox policy
 * (regression for issue #1): resolve `ctx.get('sandboxPolicy')` with the
 * calling session, resolve the path against the policy's workspace root, and
 * forward the policy to `writeText` — otherwise a confining backend falls back
 * to its process-level default root and denies the write.
 */
describe('visualizeTool sandbox policy', () => {
  it('resolves the session policy and forwards it to the workspace write', async () => {
    const session = { header: { cwd: '/work/session' } }
    const policy = { mode: 'workspace-write', workspaceRoot: '/work/session' }
    const calls: { resolveRequest?: unknown; resolveCwd?: string | undefined; writePolicy?: unknown } = {}
    const ctx = {
      get: (name: string) => name === 'sandboxPolicy'
        ? { resolve: (request: unknown) => { calls.resolveRequest = request; return policy } }
        : undefined,
      fs: {
        resolve: async (path: string, options: { cwd?: string }) => {
          calls.resolveCwd = options.cwd
          return { displayPath: `${options.cwd}/${path}` }
        },
        writeText: async (_t: unknown, _c: unknown, _e: unknown, _s: unknown, sandboxPolicy: unknown) => {
          calls.writePolicy = sandboxPolicy
          return { version: 1 }
        },
      },
    } as unknown as Context

    const tool = visualizeTool(ctx, 1000)
    const value = await tool.execute(
      { fragment: '<div id="lab">x</div>', title: 'Lab' },
      { agent: { session } } as never,
    )

    expect(calls.resolveRequest).toEqual({ session })
    expect(calls.resolveCwd).toBe('/work/session')
    expect(calls.writePolicy).toBe(policy)
    expect((value as { path: string }).path).toMatch(/^\/work\/session\/viz\/lab-[0-9a-f]{8}\.whale\.html$/)
  })

  it('patches the workspace copy on update and writes the result beside it', async () => {
    const base = '<div id="lab"><p>p99 480ms</p></div>'
    const written: { path?: string; content?: string } = {}
    const reads: string[] = []
    const ctx = {
      get: () => undefined,
      fs: {
        resolve: async (path: string, options: { cwd?: string }) => ({ displayPath: `${options.cwd}/${path}`, path }),
        readText: async (target: { path: string }) => {
          reads.push(target.path)
          return base
        },
        writeText: async (target: { displayPath: string }, content: string) => {
          written.path = target.displayPath
          written.content = content
          return { version: 1 }
        },
      },
    } as unknown as Context

    const tool = visualizeTool(ctx, 1000)
    const args = {
      action: 'update' as const,
      path: 'viz/lab-0badf00d.html',
      title: 'Lab',
      old_str: 'p99 480ms',
      new_str: 'p99 120ms',
    }
    const value = await tool.execute(
      args,
      { agent: { session: { header: { cwd: '/work/session' } } } } as never,
    ) as { action: string; fragment: string; path: string }

    expect(reads).toEqual(['viz/lab-0badf00d.html'])
    expect(value.action).toBe('update')
    expect(value.fragment).toBe('<div id="lab"><p>p99 120ms</p></div>')
    // The patch rewrites its own source, so the card keeps one stable path.
    expect(value.path).toBe('/work/session/viz/lab-0badf00d.html')
    expect(written.path).toBe(value.path)
    expect(written.content).toBe(value.fragment)
    expect(tool.output?.presentationMeta?.(args, value)).toMatchObject({
      kind: 'visualize', action: 'update', path: value.path, fragment: value.fragment,
    })
  })

  /**
   * Regression: patches used to land on content-addressed *new* paths, so two
   * patches in one reply both read the original card and each wrote a file
   * carrying only its own edit — the first correction vanished silently.
   */
  it('chains a second patch in the same reply onto the first', async () => {
    const files: Record<string, string> = {
      'viz/lab-0badf00d.html': '<div id="lab"><p>步 1 / 1</p><script>s="步 "+i</script></div>',
    }
    const ctx = {
      get: () => undefined,
      fs: {
        resolve: async (path: string, options: { cwd?: string }) => ({ displayPath: `${options.cwd}/${path}`, path }),
        readText: async (target: { path: string }) => files[target.path]!,
        writeText: async (target: { path: string }, content: string) => {
          files[target.path] = content
          return { version: 1 }
        },
      },
    } as unknown as Context

    const tool = visualizeTool(ctx, 1000)
    const exec = { agent: { session: { header: { cwd: '/work/session' } } } } as never
    const patch = async (oldStr: string, newStr: string) => await tool.execute(
      { action: 'update', path: 'viz/lab-0badf00d.html', title: 'Lab', old_str: oldStr, new_str: newStr },
      exec,
    ) as { path: string; fragment: string }

    await patch('<p>步 1 / 1</p>', '<p>第 1 / 1 步</p>')
    const second = await patch('s="步 "+i', 's="第 "+i')

    // Both edits survive, in the one file the card is addressed by.
    expect(second.fragment).toBe('<div id="lab"><p>第 1 / 1 步</p><script>s="第 "+i</script></div>')
    expect(files['viz/lab-0badf00d.html']).toBe(second.fragment)
    expect(second.path).toBe('/work/session/viz/lab-0badf00d.html')
  })

  it('fails loud on the arguments each action cannot run without', async () => {
    const ctx = {
      get: () => undefined,
      fs: {
        resolve: async (path: string, options: { cwd?: string }) => ({ displayPath: `${options.cwd}/${path}`, path }),
        readText: async () => '<div>x</div>',
        writeText: async () => ({ version: 1 }),
      },
    } as unknown as Context
    const tool = visualizeTool(ctx, 1000)
    const exec = { agent: { session: { header: { cwd: '/work/session' } } } } as never

    await expect(tool.execute({}, exec)).rejects.toThrow(/`fragment` is required when action is "create"/)
    await expect(tool.execute({ action: 'update', old_str: 'x', new_str: 'y', title: 'T' }, exec))
      .rejects.toThrow(/`path` is required when action is "update"/)
    await expect(tool.execute({ action: 'update', path: 'viz/a.html', old_str: 'x', new_str: 'y' }, exec))
      .rejects.toThrow(/`title` is required when action is "update"/)
    // An empty new_str is a deletion, so only an absent one is refused.
    await expect(tool.execute({ action: 'update', path: 'viz/a.html', title: 'T', old_str: '<div>' }, exec))
      .rejects.toThrow(/`new_str` is required when action is "update"/)
  })

  it('lets creates run in parallel but serialises updates against their base', () => {
    const ctx = { get: () => undefined, fs: {} } as unknown as Context
    const tool = visualizeTool(ctx, 1000)
    expect(tool.isConcurrencySafe?.({ fragment: '<div>x</div>' })).toBe(true)
    expect(tool.isConcurrencySafe?.({
      action: 'update',
      path: 'viz/a.html',
      title: 'T',
      old_str: 'x',
      new_str: 'y',
    })).toBe(false)
  })

  it('still writes without a sandboxPolicy service in the composition', async () => {
    const calls: { writePolicy?: unknown } = {}
    const ctx = {
      get: () => undefined,
      fs: {
        resolve: async (path: string, options: { cwd?: string }) => ({ displayPath: `${options.cwd}/${path}` }),
        writeText: async (_t: unknown, _c: unknown, _e: unknown, _s: unknown, sandboxPolicy: unknown) => {
          calls.writePolicy = sandboxPolicy
          return { version: 1 }
        },
      },
    } as unknown as Context

    const tool = visualizeTool(ctx, 1000)
    await tool.execute(
      { fragment: '<div id="lab">x</div>' },
      { agent: { session: { header: { cwd: '/work/session' } } } } as never,
    )
    expect(calls.writePolicy).toBeUndefined()
  })
})

/**
 * The minimal preset shows this tool beside a bare shell and no skill tool.
 * The description must hand such an agent a readable contract, or it goes
 * searching the user's home directories for one.
 */
describe('visualizeTool description', () => {
  it('registers at startup before DSH selects a tool registry for the agent', () => {
    const ctx = new Context()
    ctx.provide('systemPrompt', {
      tools: () => {},
      section: () => () => {},
      getSectionOrder: () => 10100,
    } as never)
    ctx.provide('skills', { registerProvider: () => {} } as never)
    ctx.provide('fs', {} as never)
    const tools = new ToolsService(ctx)
    apply(ctx, Config({} as never))
    const tool = tools.getRegistration('visualize')
    // Desktop registers the skill tool later. The initial definition is
    // reused by the model, so it must already be safe to send as-is.
    expect(tool?.description).toContain('dshViz.plot')
    expect(tool?.description).not.toMatch(/\.md\b|DSH_HOME|<workspace>/)
    expect(tool?.guidance?.text).toContain('signed slope')
  })

  it('keeps the common path compact, self-contained and scoped to the card', async () => {
    const host = { get: () => ({ getSectionOrder: () => 10100 }) } as unknown as Context
    const tool = visualizeTool(host, 100000)
    const entry = await visualizeSkillProvider().get({} as never, {})
    const sizes = {
      description: tool.description.length,
      guidance: tool.guidance!.text.length,
      parameters: JSON.stringify(tool.parameters).length,
      skillListing: entry!.description!.length,
    }
    console.info('visualize prompt characters', sizes)
    expect(tool.description).not.toContain('read the same contract from')
    expect(sizes.description).toBeLessThan(1800)
    expect(sizes.guidance).toBeLessThan(900)
    expect(sizes.parameters).toBeLessThan(1500)
    expect(sizes.skillListing).toBeLessThan(250)
    expect(tool.guidance!.text).toMatch(/skip skill and reference reads/i)
    expect(tool.guidance!.text).toContain('Never put data-viz tags in chat')
    expect(tool.guidance!.text).toContain('$\\frac{a}{b}$')
    expect(tool.guidance!.text).toContain('^{')
    expect(tool.guidance!.text).toMatch(/zero gradient.*first.order/i)
    expect(tool.description).toContain('label:')
    expect(tool.description).toContain('data-viz-sig')
    expect(tool.description).toContain('breaks')
    expect(tool.description).toContain('keyPoints')
    expect(tool.description).toContain('old_str')
  })

  it('avoids filesystem detours on a skill-enabled host and teaches signed and approximate results', () => {
    const host = {
      tools: { getRegistration: (name: string) => name === 'skill' ? { name } : undefined },
      get: () => ({ getSectionOrder: () => 10100 }),
    } as unknown as Context
    const tool = visualizeTool(host, 100000)
    expect(tool.description).not.toMatch(/\.md\b|DSH_HOME|<workspace>/)
    expect(tool.description).toContain('"whale" card style')
    expect(tool.description).toContain('data-viz-approx')
    expect(tool.description).toContain('var(--border)')
    expect(tool.guidance!.text).toContain('signed slope')
    expect(tool.guidance!.text).toContain('Skip cosmetic updates')
    console.info('skill-enabled description + guidance characters', tool.description.length, tool.guidance!.text.length)
  })

  it('returns a single actionable warning without asking for a cosmetic retry', async () => {
    const tool = visualizeTool({ get: () => undefined, fs: {
      resolve: async (path: string) => ({ displayPath: path }),
      writeText: async () => ({ version: 1 }),
    } } as unknown as Context, 10000)
    const result = await tool.execute(
      { source: '<section style="border:1px solid #d0d7de">Gradient</section>', title: 'Gradient' },
      { agent: { session: { header: { cwd: '/work/session' } } } } as never,
    ) as { warnings: string }
    expect(result.warnings.match(/VZ101/g)).toHaveLength(1)
    expect(result.warnings).toContain('VZ101 warn at')
    expect(result.warnings).not.toContain('patch these')
    expect(result.warnings).toContain('Skip cosmetic updates')
  })

  it('offers proactive authoring without prescribing a fixed lesson', async () => {
    const host = { get: () => ({ getSectionOrder: () => 10100 }) } as unknown as Context
    const tool = visualizeTool(host, 100000)
    const skill = await visualizeSkillProvider().get({} as never, {})
    expect(tool.description).toContain('Use visualize proactively')
    expect(tool.description).toContain('the user requests text only')
    expect(tool.guidance?.text).toContain('use visualize in this turn')
    expect(tool.guidance?.text).toContain('one-sentence answer')
    expect(tool.guidance?.text).toContain('call visualize directly')
    expect(tool.description).toContain('dshViz.bind')
    expect(tool.description).toContain('dshViz.plot')
    expect(skill?.content).toContain('dshViz.plot')
    expect(tool.description).toContain('<span data-viz-tex>')
    expect(tool.guidance?.text).toContain('<div data-viz-tex>')
    expect(tool.guidance?.text).toContain('at the top of the HTML card')
    expect(skill?.content).toContain('<div data-viz-tex>')
    expect(skill?.content).toContain('$$e^{-\\frac{t}{RC}}$$')
    expect([tool.description, tool.guidance?.text, skill?.description].join('\n')).not.toMatch(/load (?:the visualize skill )?before the first/i)
    expect(visualizeTool({} as Context, 100000).guidance).toBeUndefined()
    expect(skill?.content).toContain('pass the complete HTML fragment or')
    expect(skill?.content).toContain('OpenUI program in `source`')
    expect([tool.description, JSON.stringify(tool.parameters), skill?.content].join('\n')).not.toMatch(/example:dtft|dtft-explorer/i)
  })

  it('expands the DTFT lesson into a stored HTML fragment for replay', async () => {
    let written = ''
    const ctx = {
      get: () => undefined,
      fs: {
        resolve: async (path: string) => ({ displayPath: path }),
        writeText: async (_target: unknown, content: string) => { written = content },
      },
    } as unknown as Context
    const tool = visualizeTool(ctx, 100000)
    const result = await tool.execute(
      { backend: 'html', source: 'example:dtft', title: 'DTFT' },
      { agent: { session: { header: { cwd: '/work/session' } } } } as never,
    ) as { source: string; backend: string }
    expect(result.backend).toBe('html')
    expect(result.source).toContain('id="dtft-spectrum"')
    expect(result.source).toBe(written)
  })

  it('names an on-disk contract for agents that cannot load skills', async () => {
    const { existsSync, statSync } = await import('node:fs')
    const { dirname, isAbsolute, join } = await import('node:path')
    const tool = visualizeTool({} as Context, 1000)

    // The contract sentence ends at the next clause, not at the first space:
    // a checkout may live under a path with a space in it (this one does —
    // `D:\Deepseek WorkSpace\...`), and the old `(\S+\.md)` could not carry
    // that path, so it reported `undefined` while the description named the
    // file correctly. The path is data, not a delimiter, so capture it up to
    // the sentence that follows.
    const named = /read the same contract from (.+?\.md)\s/u.exec(tool.description)
    expect(named, 'the description must name the contract file').not.toBeNull()
    const contractPath = named![1]!

    // What the claim promises: an agent with only a file or shell tool can
    // open it, from any working directory, and it is the shipped contract.
    expect(isAbsolute(contractPath)).toBe(true)
    expect(existsSync(contractPath)).toBe(true)
    expect(statSync(contractPath).isFile()).toBe(true)
    expect(contractPath.endsWith('.md')).toBe(true)
    // And the relative references inside that file (`references/charts.md`,
    // `examples/…`) resolve against the directory it actually sits in — that
    // is the second half of the sentence's promise, so check it instead of
    // trusting it.
    const resourceDir = dirname(contractPath)
    expect(statSync(resourceDir).isDirectory()).toBe(true)
    expect(tool.description).toContain(resourceDir)
    for (const relative of ['references/charts.md', 'references/design.md', 'examples/interactive-simulator.html']) {
      expect(existsSync(join(resourceDir, relative)), relative).toBe(true)
    }
    expect(tool.description).toContain('do not search for it anywhere else')
  })
})
