import type { AuthUserDto } from '@hola/shared'

import { StatusPanel } from '@/components/molecules/auth'

interface SignedInPanelProps {
  user: AuthUserDto
}

export function SignedInPanel({ user }: SignedInPanelProps) {
  return (
    <StatusPanel
      title="You're signed in"
      message={`Welcome, ${user.name}. Your workspace screens are still being built.`}
    />
  )
}
