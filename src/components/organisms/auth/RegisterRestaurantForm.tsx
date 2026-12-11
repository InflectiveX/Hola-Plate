import { AnimatePresence, motion } from 'motion/react'

import { ActionButton, TextLink } from '@/components/atoms'
import { FormAlert, StatusPanel, StepIndicator } from '@/components/molecules/auth'
import { RegistrationSteps } from '@/components/organisms/auth/RegistrationSteps'
import { STEP_SLIDE } from '@/lib/constants/motion'
import { APPROVAL_STEPS, REGISTRATION_STEPS } from '@/lib/constants/registration'
import { ROUTES } from '@/lib/constants/routes'
import { useRegistrationForm } from '@/lib/hooks/useRegistrationForm'

const STEP_TITLES = REGISTRATION_STEPS.map(step => step.title)

export function RegisterRestaurantForm() {
  const {
    register,
    password,
    errors,
    stepIndex,
    isLastStep,
    handleContinue,
    handleBack,
    isSubmitting,
    isRegistered,
    errorMessage
  } = useRegistrationForm()

  if (isRegistered) {
    return (
      <StatusPanel
        title='Waiting for approval'
        message='Your restaurant goes live once a HoloPlate admin approves it.'>
        <ol className='flex list-decimal flex-col gap-2 pl-5 text-sm'>
          {APPROVAL_STEPS.map(step => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className='mt-4 text-sm'>
          <TextLink to={ROUTES.STAFF_LOGIN}>Sign in to check your status</TextLink>
        </p>
      </StatusPanel>
    )
  }

  return (
    <form noValidate onSubmit={handleContinue} className='flex flex-col gap-6'>
      <StepIndicator titles={STEP_TITLES} currentIndex={stepIndex} />
      <FormAlert message={errorMessage} />
      <AnimatePresence mode='wait' initial={false}>
        <motion.div
          key={stepIndex}
          initial={STEP_SLIDE.initial}
          animate={STEP_SLIDE.animate}
          exit={STEP_SLIDE.exit}
          transition={STEP_SLIDE.transition}>
          <RegistrationSteps
            stepIndex={stepIndex}
            password={password}
            register={register}
            errors={errors}
          />
        </motion.div>
      </AnimatePresence>
      <div className='flex gap-3'>
        {stepIndex > 0 && (
          <ActionButton variant='outline' onClick={handleBack} className='w-32'>
            Back
          </ActionButton>
        )}
        <ActionButton type='submit' isLoading={isSubmitting}>
          {isLastStep ? 'Send for approval' : 'Continue'}
        </ActionButton>
      </div>
    </form>
  )
}
