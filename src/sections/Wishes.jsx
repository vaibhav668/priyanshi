import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import { WISHES } from '../lib/content'

export default function Wishes() {
  return (
    <section
      id="wishes"
      className="relative overflow-hidden bg-gradient-to-b from-cream-50 via-cream-100 to-beige-200/70 px-5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-2xl">
        <SectionHeading eyebrow="Birthday Wishes" title="One Last Thing, Priyanshi." />

        <Reveal delay={0.12}>
          <div className="cozy-card relative mt-10 overflow-hidden rounded-[28px] px-7 py-10 text-center sm:px-12 sm:py-12">
            <div className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-pink-200/60 blur-3xl" />

            <motion.div
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-100 text-crimson-500"
            >
              <Sparkles size={22} />
            </motion.div>

            <div className="space-y-4 text-base leading-relaxed text-cocoa-800 sm:text-lg">
              {WISHES.map((line, i) => (
                <p
                  key={i}
                  className={
                    i === WISHES.length - 2
                      ? 'font-display pt-2 text-2xl font-bold text-crimson-600 sm:text-3xl'
                      : i === WISHES.length - 1
                        ? 'font-medium text-cocoa-900'
                        : ''
                  }
                >
                  {line}
                </p>
              ))}
            </div>

            <p className="font-hand mt-8 text-3xl font-bold text-cocoa-700">
              — From your very busy senior, Vaibhav.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
