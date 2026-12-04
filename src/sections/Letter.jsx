import { useMemo, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { HeartHandshake } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { LETTER, NAMES } from '../lib/content'

export default function Letter() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  const paragraphs = useMemo(() => {
    let idx = 0
    return LETTER.map((p) =>
      p.split(' ').map((word) => {
        idx += 1
        return { word, delay: Math.min(idx * 0.025, 2.2) }
      }),
    )
  }, [])

  return (
    <section
      id="letter"
      className="relative overflow-hidden bg-gradient-to-b from-cream-50 via-cream-100 to-beige-200/60 px-5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="From Vaibhav"
          title="A little something for you."
          sub="Just a small note before we revisit our six-day chaos."
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={`paper relative mt-12 rounded-[26px] border border-cocoa-400/20 px-6 py-9 shadow-[0_24px_60px_-24px_rgba(77,53,42,0.28)] sm:px-12 sm:py-14 ${inView ? 'ink-on' : ''}`}
        >
          {/* Decorative red stamp */}
          <div className="mb-6 flex items-center justify-between border-b border-cocoa-400/15 pb-4">
            <span className="font-type text-xs tracking-widest uppercase text-cocoa-500">
              Note #01 • For {NAMES.her}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-3 py-1 text-xs font-medium text-crimson-600">
              <HeartHandshake size={14} /> First Year Junior
            </span>
          </div>

          <div className="ruled space-y-5 font-hand text-[1.42rem] text-ink sm:text-[1.68rem]">
            {paragraphs.map((words, pi) => (
              <p key={pi} className={pi === 0 || pi === paragraphs.length - 1 ? 'font-bold text-crimson-600' : ''}>
                {words.map((w, wi) => (
                  <span key={wi}>
                    <span className="ink-word" style={{ animationDelay: `${w.delay}s` }}>
                      {w.word}
                    </span>{' '}
                  </span>
                ))}
              </p>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-end gap-2 border-t border-cocoa-400/15 pt-5">
            <span className="font-hand text-2xl text-cocoa-700">— {NAMES.me}</span>
            <span className="text-xl" aria-hidden>😼</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
