'use client'

import { useSyncExternalStore } from 'react'

type MapSize = {
  width: number
  height: number
}

const BREAKPOINTS: Array<{ query: string; size: MapSize }> = [
  { query: '(max-width: 576px)', size: { width: 320, height: 400 } },
  { query: '(max-width: 768px)', size: { width: 500, height: 400 } },
  { query: '(max-width: 992px)', size: { width: 600, height: 500 } },
  { query: '(min-width: 993px)', size: { width: 800, height: 600 } },
]

const DEFAULT_SIZE: MapSize = { width: 800, height: 600 }

// Returns one of the constant objects above so the snapshot is referentially stable
function getSize(): MapSize {
  for (const { query, size } of BREAKPOINTS) {
    if (window.matchMedia(query).matches) return size
  }
  return DEFAULT_SIZE
}

function subscribe(onChange: () => void) {
  const queries = BREAKPOINTS.map(({ query }) => window.matchMedia(query))
  queries.forEach((mq) => mq.addEventListener('change', onChange))
  return () => queries.forEach((mq) => mq.removeEventListener('change', onChange))
}

// Undefined on the server and during hydration, so callers can render a placeholder
export default function useMapSize(): MapSize | undefined {
  return useSyncExternalStore<MapSize | undefined>(subscribe, getSize, () => undefined)
}
