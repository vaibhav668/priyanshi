import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Cake, Coffee, MailOpen, Sparkles } from 'lucide-react'

const lineVariants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  show: (d) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { delay: d, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  }),
}

function CozyEnvelope({ open, onClick }) {
  return (
    <div className="relative flex items-center justify-center py-4" style={{ perspective: 900 }}>
      <motion.button
        type="button"
        onClick={onClick}
        aria-label="Open envelope"
        className="relative h-[146px] w-[240px] cursor-pointer focus-visible:outline-none"
        animate={open ? { y: 18, scale: 0.96 } : { y: [0, -8, 0] }}
        transition={open ? { duration: 0.6 } : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Envelope back */}
        <div className="absolute inset-0 rounded-xl bg-beige-300 shadow-[0_24px_60px_-20px_rgba(77,53,42,0.35)]" />
        {/* Letter peeking out */}
        <motion.div
          className="paper absolute inset-x-3 top-3 flex h-[116px] flex-col items-center justify-center rounded-lg border border-cocoa-400/20 shadow-sm"
          animate={open ? { y: -88 } : { y: 0 }}
          transition={{ duration: 0.85, delay: open ? 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-display text-xs tracking-[0.2em] uppercase text-crimson-500">for my first year junior</span>
          <span className="font-hand mt-0.5 text-4xl text-cocoa-900">Priyanshi</span>
        </motion.div>
        {/* Envelope front */}
        <div
          className="absolute inset-0 rounded-xl bg-cream-100 border border-cocoa-400/20"
          style={{ clipPath: 'polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%)' }}
        />
        {/* Envelope flap */}
        <motion.div
          className="absolute inset-x-0 top-0 h-[92px] origin-top rounded-t-xl bg-beige-200 border-t border-cocoa-400/15"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', transformStyle: 'preserve-3d' }}
          animate={open ? { rotateX: 180 } : { rotateX: 0 }}
          transition={{ duration: 0.7 }}
        />
        {/* Red wax seal */}
        <motion.div
          className="absolute left-1/2 top-[56%] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-crimson-500 text-xs text-cream-50 shadow-md"
          animate={open ? { opacity: 0, scale: 0.5 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
        >
          😼
        </motion.div>
      </motion.button>
    </div>
  )
}

export default function Hero({ opened, onOpen }) {
  const [opening, setOpening] = useState(false)

  const begin = useCallback(() => {
    if (opening) return
    setOpening(true)
    window.setTimeout(onOpen, 1150)
  }, [opening, onOpen])

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden bg-[radial-gradient(ellipse_at_top,_#fce7eb_0%,_#fdfaf5_48%,_#f2e4d3_100%)] px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[max(4.5rem,env(safe-area-inset-top))] text-center"
    >
      {/* Floating decorative cozy elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <motion.div
          className="absolute left-[8%] top-[18%] flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-100/80 text-crimson-500 shadow-sm"
          animate={{ y: [0, -14, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Cake size={22} />
        </motion.div>
        <motion.div
          className="absolute right-[10%] top-[22%] flex h-11 w-11 items-center justify-center rounded-full bg-beige-200/90 text-cocoa-700 shadow-sm"
          animate={{ y: [0, 12, 0], rotate: [3, -5, 3] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        >
          <Coffee size={20} />
        </motion.div>
        <motion.div
          className="absolute bottom-[18%] left-[12%] hidden h-10 w-10 items-center justify-center rounded-full bg-cream-100/90 text-crimson-400 shadow-sm sm:flex"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <Sparkles size={18} />
        </motion.div>
        <motion.span
          className="absolute bottom-[22%] right-[12%] hidden text-2xl sm:block"
          animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        >
          😼
        </motion.span>
      </div>

      {/* Top copy */}
      <div className="relative z-10 flex max-w-2xl flex-col items-center gap-3">
        <AnimatePresence mode="wait">
          {!opening ? (
            <motion.div key="intro" className="flex flex-col items-center gap-3" exit={{ opacity: 0, y: -12, transition: { duration: 0.35 } }}>
              <motion.p variants={lineVariants} initial="hidden" animate="show" custom={0.15} className="eyebrow">
                A little late, but definitely not forgotten!
              </motion.p>
              <motion.h1
                variants={lineVariants}
                initial="hidden"
                animate="show"
                custom={0.35}
                className="font-display text-[2.3rem] font-bold leading-[1.08] text-cocoa-900 sm:text-5xl md:text-6xl text-balance"
              >
                Happy Belated Birthday, <span className="text-warm-accent italic">Priyanshi!</span> 🎂
              </motion.h1>
              <motion.p
                variants={lineVariants}
                initial="hidden"
                animate="show"
                custom={0.55}
                className="max-w-lg text-base leading-relaxed text-cocoa-700/90 sm:text-lg text-pretty"
              >
                To the person who somehow became an important name in just six days.
              </motion.p>
              <motion.span
                variants={lineVariants}
                initial="hidden"
                animate="show"
                custom={0.7}
                className="inline-block rounded-full border border-crimson-400/25 bg-pink-100/80 px-3.5 py-1 text-xs font-medium text-crimson-600"
              >
                11 months late for Jan 1, or 1 month early for the next one — pick whichever sounds better 😼
              </motion.span>
            </motion.div>
          ) : (
            <motion.div
              key="opened"
              className="flex flex-col items-center gap-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
            >
              <p className="eyebrow">Here we go</p>
              <h1 className="font-display text-3xl font-bold text-cocoa-900 sm:text-5xl">
                Six days, a few inside jokes, and one <span className="text-warm-accent italic">late wish.</span>
              </h1>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Center envelope */}
      <motion.div
        className="relative z-10 my-2"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.7 }}
      >
        <CozyEnvelope open={opening || opened} onClick={begin} />
      </motion.div>

      {/* Bottom CTA */}
      <div className="relative z-10 flex flex-col items-center gap-4">
        <AnimatePresence mode="wait">
          {!opening && !opened ? (
            <motion.button
              key="open-btn"
              onClick={begin}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.75, duration: 0.7 } }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="warm-btn flex min-h-12 items-center gap-2.5 rounded-full px-7 py-3 text-base font-medium"
            >
              <MailOpen size={18} />
              <span>Open your little surprise</span>
              <ArrowRight size={17} />
            </motion.button>
          ) : (
            <motion.p
              key="scroll-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm font-medium text-cocoa-500"
            >
              Scroll down to explore ↓
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
