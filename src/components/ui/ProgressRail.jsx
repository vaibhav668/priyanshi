import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { SECTIONS } from '../../lib/content'

export default function ProgressRail({ visible }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  const [active, setActive] = useState('hero')
  const [pct, setPct] = useState(0)

  useEffect(() => {
    return scrollYProgress.on('change', (v) => setPct(Math.round(v * 100)))
  }, [scrollYProgress])

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [visible])

  if (!visible) return null

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-pink-300 via-crimson-400 to-cocoa-500"
        style={{ scaleX }}
      />
      <div className="glass fixed left-3 top-[max(0.75rem,env(safe-area-inset-top))] z-40 hidden items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-medium text-cocoa-700 sm:flex md:left-5 md:top-5">
        <span className="h-2 w-2 rounded-full bg-crimson-500" />
        <span>{pct}% explored</span>
      </div>
      <nav aria-label="Sections" className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex">
        {SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="group flex items-center justify-end gap-3" aria-label={s.label}>
            <span className="pointer-events-none translate-x-2 text-[0.68rem] tracking-[0.18em] uppercase text-cocoa-500/0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-cocoa-700">
              {s.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-500 ${
                active === s.id
                  ? 'h-6 w-[5px] bg-crimson-500 shadow-[0_0_10px_rgba(184,59,72,0.45)]'
                  : 'h-[5px] w-[5px] bg-cocoa-400/40 group-hover:bg-crimson-400'
              }`}
            />
          </a>
        ))}
      </nav>
    </>
  )
}
