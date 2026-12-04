import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Coffee, HelpCircle, Mountain, Music, Smile, Sparkles, Utensils } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import { TIMELINE_MOMENTS } from '../lib/content'

function MountainLibraryArt() {
  return (
    <div className="my-4 overflow-hidden rounded-2xl border border-cocoa-400/20 bg-gradient-to-b from-pink-100/70 via-cream-100 to-beige-200/80 p-4">
      <svg viewBox="0 0 360 140" className="h-32 w-full" aria-label="Cozy mountain library and bakery illustration">
        {/* Sun */}
        <circle cx="290" cy="36" r="18" fill="#f9d0d9" />
        {/* Mountains */}
        <path d="M0 120 L75 45 L145 120 Z" fill="#c7b09e" />
        <path d="M85 120 L175 30 L265 120 Z" fill="#9b7a69" />
        <path d="M200 120 L285 48 L360 120 Z" fill="#b59885" />
        {/* Snow caps */}
        <path d="M175 30 L152 54 L168 50 L178 58 L192 49 L198 54 Z" fill="#fdfaf5" />
        <path d="M75 45 L60 60 L72 57 L80 63 L90 59 Z" fill="#fdfaf5" />
        {/* Cozy cabin / library */}
        <rect x="132" y="76" width="86" height="44" rx="4" fill="#fdfaf5" stroke="#7c5c4c" strokeWidth="2" />
        <path d="M124 78 L175 48 L226 78 Z" fill="#b83b48" />
        {/* Little bookshelf window */}
        <rect x="144" y="88" width="24" height="22" rx="2" fill="#f2e4d3" stroke="#7c5c4c" strokeWidth="1.5" />
        <line x1="144" y1="99" x2="168" y2="99" stroke="#7c5c4c" strokeWidth="1.5" />
        <rect x="147" y="90" width="4" height="8" fill="#d95d67" />
        <rect x="153" y="91" width="4" height="7" fill="#7c5c4c" />
        <rect x="159" y="90" width="4" height="8" fill="#f1aab9" />
        {/* Door */}
        <rect x="182" y="92" width="18" height="28" rx="2" fill="#7c5c4c" />
        {/* Cafe sign */}
        <rect x="155" y="64" width="40" height="10" rx="3" fill="#4d352a" />
        <text x="175" y="71.5" textAnchor="middle" fill="#fdfaf5" fontSize="6" fontFamily="sans-serif">
          AIML CAFE
        </text>
        {/* Ground */}
        <rect x="0" y="118" width="360" height="22" fill="#e5cfb8" />
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-cocoa-700">
        <span className="inline-flex items-center gap-1 rounded-full bg-cream-50 px-2.5 py-1">📚 Cozy Library</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-cream-50 px-2.5 py-1">🥐 Fresh Baking</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-cream-50 px-2.5 py-1">☕ Mountain Coffee</span>
      </div>
    </div>
  )
}

function ChatSnippet({ messages }) {
  return (
    <div className="space-y-2.5">
      {messages.map((m, idx) => (
        <div key={idx} className={`flex ${m.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
          <div
            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-xs ${
              m.sender === 'me'
                ? 'rounded-br-sm bg-cocoa-700 text-cream-50'
                : 'rounded-bl-sm bg-pink-100 text-cocoa-900 border border-pink-200/80'
            }`}
          >
            <span className="mb-0.5 block text-[10px] font-semibold tracking-wider uppercase opacity-70">
              {m.sender === 'me' ? 'Vaibhav' : 'Priyanshi'}
            </span>
            {m.text}
          </div>
        </div>
      ))}
    </div>
  )
}

function MomentCard({ moment, index }) {
  const [open, setOpen] = useState(index === 0)
  const [musicRevealed, setMusicRevealed] = useState(false)
  const [dealAccepted, setDealAccepted] = useState(false)

  return (
    <Reveal delay={index * 0.05} y={20} amount={0.15}>
      <div className="cozy-card overflow-hidden rounded-[24px] transition-all duration-300">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-pink-100 font-display text-lg font-bold text-crimson-600">
              {index + 1}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold tracking-widest uppercase text-crimson-500">
                  {moment.day}
                </span>
                <span className="rounded-full bg-beige-200 px-2.5 py-0.5 text-[11px] font-medium text-cocoa-700">
                  {moment.badge}
                </span>
              </div>
              <h3 className="font-display mt-0.5 text-xl font-semibold text-cocoa-900 sm:text-2xl">
                {moment.title}
              </h3>
            </div>
          </div>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream-100 text-cocoa-700"
          >
            <ChevronDown size={18} />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-cocoa-400/15 px-5 pb-6 pt-4 sm:px-7">
                {moment.messages && <ChatSnippet messages={moment.messages} />}

                {/* Moment 2: subtle smile animation */}
                {moment.type === 'smile' && (
                  <div className="mt-4 flex items-center gap-2.5 rounded-xl bg-pink-100/70 px-4 py-2.5 text-sm text-cocoa-800">
                    <motion.span
                      animate={{ scale: [1, 1.2, 1], rotate: [0, 8, -8, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity }}
                      className="text-crimson-500"
                    >
                      <Smile size={20} />
                    </motion.span>
                    <span>{moment.note}</span>
                  </div>
                )}

                {/* Moment 3: Music Confession with "Wait, what?" reveal */}
                {moment.type === 'music' && (
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-cream-100 p-4 border border-cocoa-400/15">
                      <p className="text-xs font-semibold tracking-wider uppercase text-cocoa-500">
                        What I told you my favourite music artist was:
                      </p>
                      <p className="font-display mt-1 text-2xl font-bold italic text-crimson-600">
                        “{moment.fakeArtist}”
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setMusicRevealed((v) => !v)}
                        className="inline-flex items-center gap-2 rounded-full border border-crimson-400/40 bg-pink-100 px-4 py-2 text-sm font-medium text-crimson-600 transition-colors hover:bg-pink-200"
                      >
                        <HelpCircle size={15} />
                        {musicRevealed ? 'Hide actual name' : 'Wait, what?'}
                      </button>
                      <AnimatePresence>
                        {musicRevealed && (
                          <motion.div
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0 }}
                            className="inline-flex items-center gap-2 rounded-full bg-cocoa-700 px-4 py-2 text-sm font-medium text-cream-50"
                          >
                            <Music size={14} /> Actual answer: {moment.realArtist}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <p className="text-sm italic text-cocoa-500">{moment.note}</p>
                  </div>
                )}

                {/* Moment 4: IEEE Day Incident */}
                {moment.type === 'ieee' && (
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-cocoa-500">{moment.context}</p>
                    <blockquote className="rounded-2xl border-l-4 border-crimson-500 bg-pink-100/60 px-4 py-3.5 text-sm leading-relaxed text-cocoa-900 sm:text-base">
                      “{moment.thought}”
                    </blockquote>
                  </div>
                )}

                {/* Moment 5: Himalayas Illustration */}
                {moment.type === 'himalayas' && <MountainLibraryArt />}

                {/* Moment 7: Pending Kurkure Momos Plan */}
                {moment.type === 'momos' && (
                  <div className="space-y-4">
                    <p className="text-xs font-semibold tracking-wider uppercase text-crimson-500">
                      {moment.headline}
                    </p>
                    <h4 className="font-display text-2xl font-bold text-cocoa-900">{moment.subline}</h4>
                    <p className="text-sm leading-relaxed text-cocoa-700 sm:text-base">{moment.body}</p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setDealAccepted((v) => !v)}
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                          dealAccepted
                            ? 'bg-cocoa-700 text-cream-50'
                            : 'warm-btn'
                        }`}
                      >
                        <Utensils size={15} />
                        {dealAccepted ? 'Deal locked! Snooker + Momos soon 😼' : 'Deal? 😼'}
                      </button>
                      {dealAccepted && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="inline-flex items-center gap-1 text-sm font-medium text-crimson-600"
                        >
                          <Sparkles size={15} /> Birthday treat confirmed!
                        </motion.span>
                      )}
                    </div>
                  </div>
                )}

                {/* Standard note for intro / voice */}
                {(moment.type === 'intro' || moment.type === 'voice') && moment.note && (
                  <p className="mt-3.5 text-sm italic text-cocoa-500">{moment.note}</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  )
}

export default function Timeline() {
  return (
    <section id="timeline" className="relative bg-cream-50 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Our Six-Day Story"
          title="Six Days, So Many Random Conversations"
          sub="A small collection of things that somehow became our inside jokes. Tap any card to open the moment."
        />

        <div className="mt-12 space-y-4">
          {TIMELINE_MOMENTS.map((m, i) => (
            <MomentCard key={m.id} moment={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
