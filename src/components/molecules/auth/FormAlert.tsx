import { CircleAlert } from 'lucide-react'
import { motion } from 'motion/react'

import { SHAKE } from '@/lib/constants/motion'

interface FormAlertProps {
  message?: string
}

export function FormAlert({ message }: FormAlertProps) {
  if (!message) return null

  return (
    <motion.div
      role='alert'
      animate={SHAKE.animate}
      transition={SHAKE.transition}
      className='flex items-start gap-3 rounded-xl border border-destructive/25 bg-destructive/5 p-3.5 text-sm text-destructive'>
      <CircleAlert aria-hidden='true' className='mt-0.5 size-4 shrink-0' />
      <p>{message}</p>
    </motion.div>
  )
}
