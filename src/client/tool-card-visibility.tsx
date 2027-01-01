import { useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'

// DSH keeps folded rows mounted under hidden="until-found". Track the visible
// toolviews by session and call, including overlapping mounts during replay.
const visible = new Map<string, number>()
const listeners = new Set<() => void>()
let snapshot: ReadonlySet<string> = new Set()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

function getSnapshot() {
  return snapshot
}

export function useVisibleToolCards() {
  return useSyncExternalStore(subscribe, getSnapshot)
}

export function toolCardKey(session: string | undefined, callId: string) {
  return JSON.stringify([session, callId])
}

function changeVisibility(key: string, delta: 1 | -1) {
  const count = (visible.get(key) ?? 0) + delta
  if (count === 0) visible.delete(key)
  else visible.set(key, count)
  if (snapshot.has(key) === (count > 0)) return
  snapshot = new Set(visible.keys())
  listeners.forEach(listener => listener())
}

/** Report only the settled tool surface, leaving previews and turn tails independent. */
export function ToolCard({ session, callId, children }: {
  session: string | undefined
  callId: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const key = toolCardKey(session, callId)
    let shown = false
    const update = () => {
      const next = !element.closest('[hidden], [data-turn-process-hidden="true"], [data-chat-motion="collapse"]')
      if (next === shown) return
      shown = next
      setMounted(shown)
      changeVisibility(key, shown ? 1 : -1)
    }
    const observer = new MutationObserver(update)
    for (let parent = element.parentElement; parent; parent = parent.parentElement) {
      observer.observe(parent, {
        attributes: true,
        attributeFilter: ['hidden', 'data-turn-process-hidden', 'data-chat-motion'],
      })
    }
    update()
    return () => {
      observer.disconnect()
      if (shown) changeVisibility(key, -1)
    }
  }, [session, callId])
  // Keep the observer mounted while folded. An invisible iframe would run
  // the same script as the turn-tail frame and compete for saved state.
  return <div ref={ref}>{mounted ? children : null}</div>
}
