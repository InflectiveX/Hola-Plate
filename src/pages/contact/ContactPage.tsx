import { Link } from 'react-router'

import { HoloPlateLogo } from '@/app/components/landing/atoms/HoloPlateLogo'
import { DISPLAY, RED, redField } from '@/app/components/landing/tokens'
import { ContactForm } from '@/components/organisms/contact'
import { CONTACT_EMAIL, CONTACT_STEPS } from '@/lib/constants/contact'
import { ROUTES } from '@/lib/constants/routes'

export default function ContactPage() {
  return (
    <div className='min-h-screen text-white' style={{ background: redField('50% 100%') }}>
      <header className='mx-auto flex max-w-6xl items-center justify-between px-6 py-5'>
        <Link to={ROUTES.HOME} aria-label='HoloPlate home'>
          <HoloPlateLogo tone='light' size={40} />
        </Link>
        <Link to={ROUTES.HOME} className='text-sm text-white/80 underline'>
          Back to home
        </Link>
      </header>

      <main className='mx-auto grid max-w-6xl items-start gap-12 px-6 py-10 lg:grid-cols-2 lg:py-16'>
        <section>
          <h1
            className='text-6xl uppercase leading-[1.05] sm:text-8xl'
            style={{ fontFamily: DISPLAY }}>
            Get 5 dishes free
          </h1>
          <p className='mt-5 max-w-md text-white/80'>
            Tell us about your restaurant and we will show your own dishes in 3D.
          </p>

          <ol className='mt-10 space-y-6'>
            {CONTACT_STEPS.map(([title, text], index) => (
              <li key={title} className='flex gap-4'>
                <span
                  className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white font-bold'
                  style={{ color: RED }}>
                  {index + 1}
                </span>
                <div>
                  <h2 className='font-semibold'>{title}</h2>
                  <p className='text-sm text-white/70'>{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className='mt-10 text-sm text-white/70'>
            Prefer email? Write to{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className='font-semibold text-white underline'>
              {CONTACT_EMAIL}
            </a>
          </p>
        </section>

        <div className='rounded-[2rem] bg-card p-6 text-foreground shadow-2xl sm:p-8'>
          <ContactForm />
        </div>
      </main>
    </div>
  )
}
