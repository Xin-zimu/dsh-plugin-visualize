// @vitest-environment jsdom

/**
 * The frame helpers that stand in for the boilerplate nearly every card
 * writes: controls wired to one render and its readouts (`dshViz.bind`),
 * numbers formatted for reading (`dshViz.fmt`), a Chart.js chart that can be
 * fed before its fonts are ready (`dshViz.chart`), and tabs that switch
 * without script. Each runs inside a real frame document.
 */

import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { buildFrameDoc, HEIGHT_MESSAGE_TYPE, STATE_MESSAGE_TYPE } from '../src/shell.ts'
import type { CardState } from '../src/viz-helper.ts'
import { runFrame } from './run-frame.ts'

const BASE = { title: 'T', themeVars: {}, colorScheme: 'light', reportToken: 'call-1', savesState: true } as const

/** Run a fragment, optionally from saved state and with extra globals. */
function frame(fragment: string, saved?: CardState, setup?: (window: Window & typeof globalThis) => void) {
  return runFrame(buildFrameDoc({ ...BASE, fragment, savedState: saved }), setup)
}

type Fmt = (n: unknown, o?: unknown) => string

describe('formula rendering', () => {
  it('typesets marked TeX locally and keeps invalid or unmarked text readable', async () => {
    const fragment = String.raw`<span data-viz-tex>\frac{\sin(N\omega/2)}{N\sin(\omega/2)}</span>
      <span data-viz-tex>\badcommand</span><code>x^2</code>`
    const { document, window, settle } = frame(fragment)
    await settle()
    expect(document.querySelectorAll('math mfrac')).toHaveLength(1)
    expect(document.querySelectorAll('[data-viz-tex]')[1]?.textContent).toBe('\\badcommand')
    expect(document.querySelector('code')?.textContent).toBe('x^2')
    expect(document.querySelector('script[src]')).toBeNull()
    window.close()
  })
})

describe('frame height', () => {
  it('shrinks below the previous viewport and still includes overflowing content', async () => {
    let contentHeight = 485
    const { window, posted, settle } = frame('<div>Plot</div>', undefined, win => {
      Object.defineProperty(win.Element.prototype, 'scrollHeight', {
        get() { return this === win.document.documentElement ? 800 : contentHeight },
      })
    })
    await settle()
    const heights = () => posted.flatMap(message => {
      const report = message as { type: string; height: number }
      return report.type === HEIGHT_MESSAGE_TYPE ? [report.height] : []
    })
    expect(heights().at(-1)).toBe(485)
    contentHeight = 920
    window.dispatchEvent(new window.Event('load'))
    expect(heights().at(-1)).toBe(920)
    window.close()
  })
})

describe('DTFT explorer', () => {
  it('draws typeset equations and recomputes samples, magnitude and phase', async () => {
    const lesson = readFileSync('assets/examples/dtft-explorer.html', 'utf8')
    const { document, window, settle } = frame(lesson)
    await settle()
    const set = (name: string, value: string) => {
      const field = document.querySelector<HTMLInputElement>(`[name="${name}"]`)!
      field.value = value
      field.dispatchEvent(new window.Event('input', { bubbles: true }))
    }
    const read = (key: string) => document.querySelector(`[data-viz-out="${key}"]`)!.textContent
    const curve = () => document.querySelector('#dtft-spectrum path[stroke]')!.getAttribute('d')
    expect(document.querySelectorAll('math semantics annotation[encoding="application/x-tex"]')).toHaveLength(3)
    expect(document.querySelectorAll('#dtft-time circle')).toHaveLength(20)
    const initial = curve()
    set('count', '32')
    expect(document.querySelectorAll('#dtft-time circle')).toHaveLength(35)
    expect(curve()).not.toBe(initial)
    set('tone', '0')
    set('cursor', '0')
    expect(read('amplitude')).toBe('32.000')
    set('window', 'hann')
    expect(read('amplitude')).toBe('15.500')
    set('window', 'rect')
    set('cursor', '0.5')
    expect(read('angle')).toBe('未定义')
    set('tone', '0.5')
    expect(read('amplitude')).toBe('16.000')
    document.querySelector<HTMLButtonElement>('#dtft-phase')!.click()
    const before = curve()
    set('delay', '1')
    expect(read('amplitude')).toBe('16.000')
    expect(read('angle')).toBe('−0.5π')
    expect(curve()).not.toBe(before)
    const spectrum = document.querySelector<SVGSVGElement>('#dtft-spectrum')!
    spectrum.setPointerCapture = () => {}
    spectrum.dispatchEvent(new window.MouseEvent('pointerdown', { clientX: 35 + 547 / 2 }))
    expect(read('cursor')).toBe('0')
    expect(read('amplitude')).toBe('0.000')
    const saved = (window['dshViz'] as { state: { get(key: string): unknown } }).state
    expect(saved.get('phase')).toBe(true)
    document.querySelector<HTMLButtonElement>('#dtft-reset')!.click()
    expect(saved.get('phase')).toBe(false)
    expect(curve()).toBe(initial)
    await settle()
    window.close()
  })
})

describe('dshViz.plot', () => {
  const demo = `<section id="demo" data-viz-keep>
    <input id="duration" type="range" name="T" min="0.5" max="8" step="0.25" value="2">
    <output data-viz-out="width"></output><div id="spectrum"></div>
    </section><script>
    const plot = dshViz.plot('#spectrum', {
      x: { domain: [-3, 3], label: 'f (Hz)' }, y: { domain: [0, 1], label: 'Amplitude' }
    })
    dshViz.bind('#demo', ({ T }) => {
      const zero = 1 / T
      plot.update({
        curves: [{ value: f => f === 0 ? 1 : Math.abs(Math.sin(Math.PI*f*T)/(Math.PI*f*T)),
          keyPoints: [-zero, 0, zero] }],
        highlight: [-zero, zero]
      })
      return { width: 2 * zero }
    })
    </script>`

  it('aligns the sampled peak, exact zeros and band, and restores the saved slider', async () => {
    const { document, window, posted } = frame(demo)
    const input = document.querySelector('input')!
    const svg = document.querySelector('svg')!
    const draw = () => new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()))
    for (const duration of [2, 4, 8]) {
      input.value = String(duration)
      input.dispatchEvent(new window.Event('input', { bubbles: true }))
      await draw()
      expect(document.querySelectorAll('#spectrum > svg')).toHaveLength(1)
      expect(document.querySelector('svg')).toBe(svg)
      const area = svg.querySelector('svg')!
      const width = Number(area.getAttribute('width'))
      const height = Number(area.getAttribute('height'))
      const band = area.querySelector('rect')!
      const path = area.querySelector('path')!.getAttribute('d')!
      const points = [...path.matchAll(/[ML]([^,]+),([^ML]+)/g)].map(match => [Number(match[1]), Number(match[2])])
      const zero = 1 / duration
      const left = width * (3 - zero) / 6
      const right = width * (3 + zero) / 6
      expect(points).toContainEqual([width / 2, 0])
      expect(points).toContainEqual([left, height])
      expect(points).toContainEqual([right, height])
      expect(Number(band.getAttribute('x'))).toBe(left)
      expect(Number(band.getAttribute('width'))).toBe(right - left)
      expect(document.querySelector('output')!.textContent).toBe(String(2 * zero))
    }
    const saved = (posted.filter(message => (message as { type: string }).type === STATE_MESSAGE_TYPE).at(-1) as { state: CardState }).state
    const replay = frame(demo, saved)
    await new Promise<void>(resolve => replay.window.requestAnimationFrame(() => resolve()))
    expect(replay.document.querySelector('input')!.value).toBe('8')
    expect(replay.document.querySelector('path')!.getAttribute('d')).toBe(svg.querySelector('path')!.getAttribute('d'))
    replay.window.close()
    window.close()
  })

  it('samples both band edges even when the model only marks the peak', async () => {
    const { document, window } = frame(demo.replace('keyPoints: [-zero, 0, zero]', 'keyPoints: [0]'))
    const input = document.querySelector('input')!
    for (const duration of [2, 4, 8]) {
      input.value = String(duration)
      input.dispatchEvent(new window.Event('input', { bubbles: true }))
      await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()))
      const area = document.querySelector('svg svg')!
      const width = Number(area.getAttribute('width'))
      const height = Number(area.getAttribute('height'))
      const path = area.querySelector('path')!.getAttribute('d')!
      for (const edge of [-1 / duration, 1 / duration]) {
        expect(path.split(/[ML]/)).toContain(`${width * (edge + 3) / 6},${height}`)
      }
      expect(area.querySelectorAll('circle')).toHaveLength(1)
    }
    window.close()
  })

  it('links integer stems and a moving curve, batching changes and releasing removed plots', async () => {
    const observers: { disconnected: boolean }[] = []
    const { document, window } = frame(`<section id="lab">
      <input type="range" name="n" min="1" max="8" value="2">
      <output data-viz-out="total"></output><div id="samples"></div><div id="curves"></div>
      </section><script>
      const axes = { x: {domain: [-1,8]}, y: {domain: [0,8]} }
      const samples = dshViz.plot('#samples', axes)
      const curves = dshViz.plot('#curves', axes)
      window.calls = 0
      dshViz.bind('#lab', ({n}) => {
        samples.update({curves: [{samples: Array.from({length:n}, (_,i) => [i,n])}]})
        curves.update({curves: [{value: x => x}, {value: x => { calls++; return n }}]})
        return {total: n*n}
      })
      </script>`, undefined, win => {
      win.ResizeObserver = class {
        disconnected = false
        constructor() { observers.push(this) }
        observe() {}
        unobserve() {}
        disconnect() { this.disconnected = true }
      }
    })
    const draw = () => new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()))
    await draw()
    const paths = () => Array.from(document.querySelectorAll('#curves path'), path => path.getAttribute('d'))
    const before = paths()
    const calls = window['calls']
    const input = document.querySelector('input')!
    for (const n of [3, 4, 5]) {
      input.value = String(n)
      input.dispatchEvent(new window.Event('input', { bubbles: true }))
    }
    await draw()
    expect(window['calls']).toBe(Number(calls) * 2)
    expect(paths()).toHaveLength(2)
    expect(paths()[0]).toBe(before[0])
    expect(paths()[1]).not.toBe(before[1])
    expect(document.querySelector('output')!.textContent).toBe('25')
    const area = document.querySelector('#samples svg svg')!
    expect(area.querySelectorAll('line')).toHaveLength(5)
    expect(area.querySelectorAll('circle')).toHaveLength(5)
    const width = Number(area.getAttribute('width'))
    const height = Number(area.getAttribute('height'))
    area.querySelectorAll('line').forEach((line, i) => {
      expect(Number(line.getAttribute('x1'))).toBe(width * (i + 1) / 9)
      expect(Number(line.getAttribute('y1'))).toBe(height)
      expect(Number(line.getAttribute('y2'))).toBe(height * 3 / 8)
    })
    document.querySelector('#lab')!.remove()
    await draw()
    expect(observers.slice(0, 2).map(o => o.disconnected)).toEqual([true, true])
    window.close()
  })

  it('splits a path at an off-grid pole and at nonfinite samples', async () => {
    const { document, window } = frame(`<div id="p"></div><script>
      dshViz.plot('#p', { x: {domain: [-1,1]}, y: {domain: [-5,5]} }).update({
        curves: [{value: x => 1/(x-0.13), breaks: [0.13]},
                 {value: x => 1/x, keyPoints: [0]}]
      })
    </script>`)
    await new Promise<void>(resolve => window.requestAnimationFrame(() => resolve()))
    const paths = document.querySelectorAll('svg svg path')
    expect(paths).toHaveLength(2)
    for (const path of paths) {
      expect(path.getAttribute('d')).not.toMatch(/NaN|Infinity/)
      expect(path.getAttribute('d')!.match(/M/g)).toHaveLength(2)
    }
    window.close()
  })
})

describe('dshViz.fmt', () => {
  const fmt = frame('').window['dshViz'] as { fmt: Fmt }
  const f: Fmt = (n, o = {}) => fmt.fmt(n, { locale: 'en-US', ...(typeof o === 'number' ? { digits: o } : o as object) })

  it('groups thousands and picks readable precision by default', () => {
    expect(f(1234567.891)).toBe('1,234,567.89')
    expect(f(42)).toBe('42')
    expect(f(0.000123)).toBe('0.00012')
    expect(f(0)).toBe('0')
  })

  it('takes fixed digits, significant digits and a unit', () => {
    expect(f(3, 2)).toBe('3.00')
    expect(f(0.1, { digits: 2, unit: '/min' })).toBe('0.10/min')
    expect(f(123456, { sig: 2 })).toBe('120,000')
  })

  it('formats percent, compact, signed and currency values', () => {
    expect(f(0.1234, { percent: true })).toBe('12.3%')
    expect(f(1530000, { compact: true })).toBe('1.5M')
    expect(f(0.032, { percent: true, sign: true })).toBe('+3.2%')
    expect(f(-5, { sign: true })).toBe('-5')
    expect(f(1999.5, { currency: 'USD' })).toBe('$1,999.50')
  })

  it('shows a dash for a missing number', () => {
    expect(f(NaN)).toBe('—')
    expect(f(null)).toBe('—')
    expect(f(Infinity)).toBe('Infinity')
  })
})

const FORM = `<div id="lab">
  <input name="n" type="range" min="1" max="10" value="4">
  <input name="on" type="checkbox" checked>
  <select name="size"><option value="8">8</option><option value="16" selected>16</option></select>
  <select name="algo"><option>quick</option><option selected>merge</option></select>
  <input type="radio" name="shape" value="sq"><input type="radio" name="shape" value="ci" checked>
  <input data-viz-param="label" name="ignored" type="text" value="hi">
  <button name="go">go</button>
  <output data-viz-out="n"></output><output data-viz-out="double"></output><output data-viz-out="big"></output>
</div>`

describe('dshViz.bind', () => {
  it('renders once on load with typed params and fills readouts from params and the return value', () => {
    const running = frame(`${FORM}<script>
      window.calls = [];
      dshViz.bind('#lab', function (p) { calls.push(p); return { double: p.n * 2 + ' items', big: 12345.678 }; });
    </script>`)
    expect(running.window['calls']).toEqual([{ n: 4, on: true, size: 16, algo: 'merge', shape: 'ci', label: 'hi' }])
    const out = (k: string) => running.document.querySelector(`[data-viz-out="${k}"]`)!.textContent
    expect(out('n')).toBe('4')
    expect(out('double')).toBe('8 items')
    expect(out('big')).toBe(running.window['dshViz'] && (running.window['dshViz'] as { fmt: Fmt }).fmt(12345.678))
  })

  it('renders again on a change, once per distinct state, and on demand', () => {
    const running = frame(`${FORM}<script>
      window.calls = 0;
      window.again = dshViz.bind(document.getElementById('lab'), function () { calls++; });
    </script>`)
    const range = running.document.querySelector('[name=n]') as HTMLInputElement
    range.value = '7'
    range.dispatchEvent(new running.window.Event('input', { bubbles: true }))
    // A slider's release fires change with the same value: no second draw.
    range.dispatchEvent(new running.window.Event('change', { bubbles: true }))
    expect(running.window['calls']).toBe(2)
    expect(running.document.querySelector('[data-viz-out="n"]')!.textContent).toBe('7')
    expect((running.window['again'] as () => { n: number })().n).toBe(7)
    expect(running.window['calls']).toBe(3)
  })

  it('draws its first render from kept values', () => {
    const running = frame(`<div id="lab" data-viz-keep><input id="lab-n" name="n" type="range" value="4"></div><script>
      window.first = null;
      dshViz.bind('#lab', function (p) { if (first === null) first = p.n; });
    </script>`, { 'keep:lab-n': '9' })
    expect(running.window['first']).toBe(9)
  })
})

/** A stand-in for Chart.js: records configs and updates. */
function fakeChart(window: Window & typeof globalThis) {
  const charts: { config: { data: { labels?: unknown[]; datasets: { data?: unknown[] }[] }; options: Record<string, unknown> }; updates: number }[] = []
  class Chart {
    static defaults = { font: {}, scale: { grid: {}, border: {} }, elements: { line: {}, point: {} }, plugins: { legend: { labels: {} } } }
    config: (typeof charts)[number]['config']
    updates = 0
    constructor(_canvas: unknown, config: (typeof charts)[number]['config']) {
      this.config = config
      charts.push(this)
    }
    get data() { return this.config.data }
    update() { this.updates++ }
  }
  Object.assign(window, { Chart, charts })
  // jsdom has no canvas; the colour probe only needs a writable fillStyle.
  window.HTMLCanvasElement.prototype.getContext = (() => ({ fillStyle: '#000' })) as never
}

describe('dshViz.chart', () => {
  it('takes data before fonts are ready, then draws once with the latest', async () => {
    const running = frame(`<div id="c"><canvas id="c-plot"></canvas></div><script>
      window.plot = dshViz.chart('#c-plot', function (theme) {
        return { type: 'line', data: { datasets: [{ borderColor: theme.series[0], backgroundColor: theme.fade(theme.series[0]) }] } };
      });
      plot.update([0, 1], [5, 6]);
      plot.update([0, 1, 2], [5, 6, 7]);
    </script>`, undefined, fakeChart)
    const charts = running.window['charts'] as ReturnType<typeof Array<{ config: any; updates: number }>>
    expect(charts).toHaveLength(0)
    await (running.window['plot'] as { ready: Promise<unknown> }).ready
    expect(charts).toHaveLength(1)
    const { config } = charts[0]!
    expect(config.data.labels).toEqual([0, 1, 2])
    expect(config.data.datasets[0].data).toEqual([5, 6, 7])
    expect(config.options).toMatchObject({ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } })
    expect(charts[0]!.updates).toBe(0)
    ;(running.window['plot'] as { update(...args: unknown[]): void }).update(undefined, [1, 1, 1])
    expect(config.data.datasets[0].data).toEqual([1, 1, 1])
    expect(config.data.labels).toEqual([0, 1, 2])
    expect(charts[0]!.updates).toBe(1)
  })

  it('keeps an explicit legend and sizing, and fades a fill down the plot area', async () => {
    const running = frame(`<div id="c"><canvas id="c-plot"></canvas></div><script>
      window.plot = dshViz.chart(document.getElementById('c-plot'), {
        type: 'bar', data: { labels: ['a'], datasets: [{ data: [1] }] },
        options: { maintainAspectRatio: true, plugins: { legend: { position: 'top' } } },
      });
    </script>`, undefined, fakeChart)
    const plot = running.window['plot'] as { ready: Promise<{ config: any }>; theme: { fade(c: string, a?: number): (ctx: unknown) => unknown } }
    const chart = await plot.ready
    expect(chart.config.options).toMatchObject({ responsive: true, maintainAspectRatio: true, plugins: { legend: { position: 'top' } } })
    const stops: [number, string][] = []
    const gradient = { addColorStop: (at: number, c: string) => stops.push([at, c]) }
    const fill = plot.theme.fade('rgba(10, 20, 30, 1)', 0.5)
    expect(fill({ chart: { chartArea: undefined } })).toBeNull()
    expect(fill({ chart: { chartArea: { top: 0, bottom: 200 }, ctx: { createLinearGradient: () => gradient } } })).toBe(gradient)
    expect(stops.map(([at]) => at)).toEqual([0, 1])
  })
})

const TABS = `<div id="dash" data-viz-keep><div class="viz-tabs" id="views">
  <button class="viz-tab" role="tab" aria-selected="true" aria-controls="p-a">A</button>
  <button class="viz-tab" role="tab" aria-selected="false" aria-controls="p-b">B</button>
</div></div>
<section id="p-a">a</section><section id="p-b">b</section>`

describe('tabs', () => {
  it('show the selected tab’s panel from the start and switch on click', async () => {
    const running = frame(TABS)
    await running.settle()
    const doc = running.document
    expect([doc.getElementById('p-a')!.hidden, doc.getElementById('p-b')!.hidden]).toEqual([false, true])
    // Showing the default pick is not a choice the reader made.
    expect(running.posted.filter(m => (m as { type?: unknown }).type === STATE_MESSAGE_TYPE)).toEqual([])
    ;(doc.querySelectorAll('.viz-tab')[1] as HTMLButtonElement).click()
    expect([doc.getElementById('p-a')!.hidden, doc.getElementById('p-b')!.hidden]).toEqual([true, false])
    expect(doc.querySelectorAll('.viz-tab')[1]!.getAttribute('aria-selected')).toBe('true')
    expect(running.posted).toContainEqual({ type: STATE_MESSAGE_TYPE, token: 'call-1', state: { 'tab:views': 1 } })
  })

  it('click a kept pick back on load, so the card’s own handlers run', async () => {
    const running = frame(`${TABS}<script>
      window.picked = [];
      document.getElementById('views').addEventListener('click', function (e) { picked.push(e.target.textContent); });
    </script>`, { 'tab:views': 1 })
    await running.settle()
    expect(running.window['picked']).toEqual(['B'])
    expect(running.document.getElementById('p-b')!.hidden).toBe(false)
    expect(running.document.getElementById('p-a')!.hidden).toBe(true)
  })
})
