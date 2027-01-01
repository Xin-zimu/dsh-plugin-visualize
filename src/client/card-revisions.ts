import { useMemo, useSyncExternalStore } from 'react'
import type { UseChat } from '@deepseek-ai/dsh-client-ui-chat/client'
import type { ConversationTimelineSnapshot } from '@deepseek-ai/dsh-client-ui-conversation/client'
import type { VisualizeMeta } from '../fragment.ts'
import type { TurnCard } from './TurnCards.tsx'

export const TURN_CARDS_KEY = 'dsh-visualize'

/**
 * Project a path onto its original call in this loaded session. A fresh
 * create starts a new display even if its content produced the same path.
 * A window starting with an update gives that update the position until
 * the original loads. Only settled descriptors enter the turn data.
 */
function revisionFor(timeline: ConversationTimelineSnapshot, path: string, callId: string, update: boolean): VisualizeMeta | null | undefined {
  let anchor: string | undefined
  let current: VisualizeMeta | undefined
  for (const turn of timeline.turnOrder) {
    const cards = timeline.turns.get(turn)?.data.get(TURN_CARDS_KEY)?.cards
    for (const card of cards ?? []) {
      if (card.meta.kind !== 'visualize' || card.meta.path !== path) continue
      if (card.meta.action !== 'update' || anchor === undefined) {
        if (anchor === callId) return current
        anchor = card.callId
      }
      if (card.callId === callId && anchor !== callId) return null
      if (anchor === callId) current = card.meta
    }
  }
  // A second patch within a turn is folded into that turn's first card.
  return update && anchor !== undefined && current === undefined ? null : current
}

/** A turn's data can change without the host replacing the timeline. */
function observe(timeline: ConversationTimelineSnapshot | undefined, path: string, callId: string, update: boolean) {
  if (!timeline || !path) return { subscribe: () => () => {}, read: () => undefined }
  return {
    subscribe(listener: () => void) {
      const stops: (() => void)[] = []
      for (const turn of timeline.turnOrder) {
        const data = timeline.turns.get(turn)?.data
        if (typeof data?.source === 'function') stops.push(data.source(TURN_CARDS_KEY).subscribe(listener))
      }
      return () => { for (const stop of stops) stop() }
    },
    read: () => revisionFor(timeline, path, callId, update),
  }
}

/** Keep the original call's visibility and state key, with the latest HTML. */
export function useCardRevision(useChat: UseChat | undefined, callId: string, meta: VisualizeMeta): VisualizeMeta | null {
  const timeline = useChat?.(snapshot => snapshot?.timeline)
  const update = meta.action === 'update'
  const store = useMemo(() => observe(timeline, meta.path, callId, update), [timeline, meta.path, callId, update])
  const revision = useSyncExternalStore(store.subscribe, store.read)
  return revision === undefined ? meta : revision
}
