import { lazy, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Wind } from 'lucide-react'
import LazyCanvas from '../components/ui/LazyCanvas'
import CssStars from '../components/ui/CssStars'
import Reveal from '../components/ui/Reveal'
import { NAMES } from '../lib/content'

const FinaleScene = lazy(() => import('../components/three/FinaleScene'))

function CakeFallback({ lit }) {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_70%,#4d352a,#1c120d_75%)]">
      <CssStars count={70} />
      <div className="absolute bottom-[28%] left-1/2 flex -translate-x-1/2 flex-col items-center">
        <div className="flex gap-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex flex-col items-center">
              <motion.span
                className="h-4 w-2.5 rounded-full bg-[#fcd38d] shadow-[0_0_16px_6px_rgba(252,211,141,0.6)]"
                animate={lit ? { scaleY: [1, 1.25, 0.9, 1] } : { opacity: 0, scale: 0 }}
                transition={lit ? { duration: 0.6, repeat: Infinity } : { duration: 0.4 }}
              />
              <span className="h-6 w-1.5 bg-pink-200" />
            </div>
          ))}
        </div>
        <div className="h-12 w-40 rounded-t-lg bg-pink-200" />
        <div className="h-16 w-56 rounded-t-lg bg-crimson-500" />
        <div className="h-2 w-64 rounded-full bg-cream-100" />
      </div>
    </div>
  )
}

const shadow = { textShadow: '0 2px 24px rgba(18,10,6,0.9), 0 0 2px rgba(18,10,6,0.7)' }

export default function Finale() {
  const [lit, setLit] = useState(true)
  const [celebrate, setCelebrate] = useState(0)

  const blow = () => {
    if (lit) {
      setLit(false)
      setCelebrate((c) => c + 1)
    } else {
      setLit(true)
    }
  }

  return (
    <section id="finale" className="relative min-h-[100svh] overflow-hidden bg-[#1b120e]">
      <LazyCanvas className="absolute inset-0" camera={{ position: [0, 0.8, 7], fov: 45 }} fallback={<CakeFallback lit={lit} />}>
        <FinaleScene lit={lit} celebrate={celebrate} />
      </LazyCanvas>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-cream-50/20 to-transparent" />

      <div className="pointer-events-none relative flex min-h-[100svh] flex-col items-center justify-between px-5 pb-[max(5rem,calc(env(safe-area-inset-bottom)+4rem))] pt-20 text-center sm:pt-28">
        <div className="flex flex-col items-center gap-4">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-pink-200" style={shadow}>
              Make a wish
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-[2.6rem] font-bold leading-[1.04] text-cream-50 sm:text-7xl text-balance" style={shadow}>
              Happy Belated Birthday, <span className="italic text-pink-200">{NAMES.her}!</span> 🎂
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-lg text-base text-cream-100/90 sm:text-lg text-pretty" style={shadow}>
              Here&apos;s to great music, unlimited Diet Coke, that little mountain library, and our pending Kurkure momos treat.
            </p>
          </Reveal>
        </div>

        <div className="flex w-full max-w-2xl flex-col items-center gap-4">
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={blow}
              className="warm-btn flex min-h-12 items-center gap-2 rounded-full px-7 text-sm font-medium sm:text-base"
            >
              <Wind size={17} /> {lit ? 'Make a wish & blow the candles' : 'Light them again'}
            </button>
          </div>
          <AnimatePresence>
            {!lit && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="font-hand text-3xl text-pink-200"
                style={shadow}
              >
                wish saved. no take-backs. 😼
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
