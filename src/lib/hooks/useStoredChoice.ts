import { useState } from 'react'

function read<Choice extends string>(key: string, choices: readonly Choice[]): Choice {
  try {
    const stored = window.localStorage.getItem(key)
    return choices.find(choice => choice === stored) ?? choices[0]
  } catch {
    // Storage can be blocked; the default choice is fine.
    return choices[0]
  }
}

/** A per-browser preference. The first choice is the default. */
export function useStoredChoice<Choice extends string>(key: string, choices: readonly Choice[]) {
  const [choice, setChoice] = useState(() => read(key, choices))

  const choose = (next: Choice) => {
    setChoice(next)
    try {
      window.localStorage.setItem(key, next)
    } catch {
      // Not remembering the preference is acceptable.
    }
  }

  return [choice, choose] as const
}
