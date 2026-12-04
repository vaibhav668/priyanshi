import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

function SodaCan({ opened }) {
  return (
    <div className="relative flex items-center justify-center py-6">
      {/* Rising fizz bubbles when opened */}
      <AnimatePresence>
        {opened &&
          Array.from({ length: 14 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 0, x: (i % 5 - 2) * 14, scale: 0.4 }}
              animate={{
                opacity: [0, 0.9, 0],
                y: [-10, -110 - (i % 4) * 24],
                x: (i % 5 - 2) * 18 + Math.sin(i) * 10,
                scale: [0.4, 1.1, 0.7],
              }}
              transition={{ duration: 1.5 + (i % 3) * 0.4, repeat: Infinity, delay: i * 0.12 }}
              className="pointer-events-none absolute top-4 h-3 w-3 rounded-full border border-crimson-400/50 bg-pink-100/80"
            />
          ))}
      </AnimatePresence>

      {/* Custom silver-and-red soda can SVG */}
      <motion.div
        animate={opened ? { rotate: [-2, 2, -1, 0], y: [0, -6, 0] } : { y: [0, -6, 0] }}
        transition={{ duration: opened ? 0.5 : 4, repeat: opened ? 0 : Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        <svg viewBox="0 0 120 200" className="h-52 w-32 drop-shadow-[0_18px_32px_rgba(77,53,42,0.22)]" aria-label="Silver and red soda can">
          <defs>
            <linearGradient id="canSilver" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d4d4d8" />
              <stop offset="35%" stopColor="#f8fafc" />
              <stop offset="70%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
          {/* Can rim top */}
          <ellipse cx="60" cy="24" rx="38" ry="10" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
          {/* Pull tab */}
          <motion.g
            animate={opened ? { rotate: -35, y: -4 } : { rotate: 0, y: 0 }}
            style={{ transformOrigin: '60px 22px' }}
          >
            <rect x="52" y="16" width="16" height="8" rx="4" fill="#64748b" />
          </motion.g>
          {/* Can body */}
          <path d="M22 24 L22 174 Q60 190 98 174 L98 24 Q60 34 22 24 Z" fill="url(#canSilver)" />
          {/* Red diagonal stripe */}
          <path d="M22 68 Q60 80 98 62 L98 118 Q60 136 22 124 Z" fill="#b83b48" />
          {/* Crisp white/silver accent line */}
          <path d="M22 76 Q60 88 98 70" stroke="#fdfaf5" strokeWidth="2.5" fill="none" opacity="0.85" />
          {/* Label text */}
          <text x="60" y="99" textAnchor="middle" fill="#fdfaf5" fontSize="15" fontWeight="bold" fontFamily="serif" fontStyle="italic">
            Diet Fizz
          </text>
          <text x="60" y="114" textAnchor="middle" fill="#fce7eb" fontSize="7.5" fontFamily="sans-serif" letterSpacing="1.5">
            ZERO REGRETS
          </text>
          {/* Bottom rim */}
          <path d="M26 175 Q60 189 94 175" stroke="#94a3b8" strokeWidth="3" fill="none" />
        </svg>
      </motion.div>
    </div>
  )
}

export default function DietCoke() {
  const [opened, setOpened] = useState(false)

  return (
    <section
      id="diet-coke"
      className="relative overflow-hidden bg-gradient-to-b from-cream-100 via-pink-100/40 to-cream-50 px-5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <SectionHeading
          eyebrow="Diet Coke Corner"
          title="Some things just bring people together."
          sub="Like us and our unnecessary loyalty to Diet Coke."
        />

        <Reveal delay={0.12}>
          <div className="cozy-card mt-10 flex flex-col items-center rounded-[28px] px-6 py-9 sm:px-10">
            <SodaCan opened={opened} />

            <button
              type="button"
              onClick={() => setOpened(true)}
              className="warm-btn mt-2 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium sm:text-base"
            >
              <Sparkles size={16} />
              <span>{opened ? 'Pssshhh! Opened!' : 'Open a virtual Diet Coke'}</span>
            </button>

            <AnimatePresence>
              {opened && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="font-hand mt-5 text-3xl font-bold text-crimson-600"
                >
                  Cheers to more random conversations! 🥤✨
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
