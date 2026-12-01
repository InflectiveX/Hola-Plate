import { useState } from 'react'
import { motion } from 'motion/react'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs'
import { CustomerSignUpForm } from '@/components/organisms/auth/CustomerSignUpForm'
import { SignInForm } from '@/components/organisms/auth/SignInForm'

const TABS = [
  { value: 'sign-in', label: 'Sign in' },
  { value: 'sign-up', label: 'Create account' }
] as const

export function CustomerAccessTabs() {
  const [activeTab, setActiveTab] = useState<string>(TABS[0].value)

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className='gap-5'>
      <TabsList className='grid h-12 w-full grid-cols-2 rounded-xl bg-muted p-1'>
        {TABS.map(tab => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className='relative h-10 cursor-pointer rounded-lg data-[state=active]:bg-transparent'>
            {activeTab === tab.value && (
              <motion.span
                layoutId='access-tab'
                aria-hidden='true'
                className='absolute inset-0 rounded-lg bg-card shadow-sm'
              />
            )}
            <span className='relative'>{tab.label}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value='sign-in'>
        <SignInForm portal='customer' />
      </TabsContent>
      <TabsContent value='sign-up'>
        <CustomerSignUpForm />
      </TabsContent>
    </Tabs>
  )
}
