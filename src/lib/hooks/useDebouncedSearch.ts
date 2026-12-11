import { useEffect, useRef, useState } from 'react'

import { TIMING } from '@/lib/constants/timing'

/** Keeps typing responsive and reports the search term once the user pauses. */
export function useDebouncedSearch(value: string, onCommit: (value: string) => void) {
  const [draft, setDraft] = useState(value)
  const [seenValue, setSeenValue] = useState(value)
  const commit = useRef(onCommit)

  // Follow outside changes (back button, shared link) without undoing what is being typed.
  if (value !== seenValue) {
    setSeenValue(value)
    if (value !== draft.trim()) setDraft(value)
  }

  useEffect(() => {
    commit.current = onCommit
  }, [onCommit])

  useEffect(() => {
    if (draft.trim() === value) return undefined
    const timer = window.setTimeout(() => commit.current(draft.trim()), TIMING.SEARCH_DEBOUNCE_MS)
    return () => window.clearTimeout(timer)
  }, [draft, value])

  return { draft, setDraft }
}
