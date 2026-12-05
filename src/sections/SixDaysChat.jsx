import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { MessageCircle, Pause, Play, RotateCcw, Send, Smile, Sparkles, Utensils } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { SIX_DAY_CHAT } from '../lib/content'

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-1 py-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-2 w-2 rounded-full bg-cocoa-400"
          animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  )
}

function MountainLibraryMini() {
  return (
    <div className="mt-2.5 overflow-hidden rounded-2xl border border-cocoa-400/20 bg-gradient-to-b from-pink-100/70 via-cream-100 to-beige-200/80 p-3">
      <svg viewBox="0 0 360 120" className="h-24 w-full" aria-label="Cozy mountain library and bakery illustration">
        <circle cx="290" cy="30" r="15" fill="#f9d0d9" />
        <path d="M0 105 L75 35 L145 105 Z" fill="#c7b09e" />
        <path d="M85 105 L175 22 L265 105 Z" fill="#9b7a69" />
        <path d="M200 105 L285 40 L360 105 Z" fill="#b59885" />
        <path d="M175 22 L152 46 L168 42 L178 50 L192 41 L198 46 Z" fill="#fdfaf5" />
        <rect x="135" y="64" width="80" height="41" rx="4" fill="#fdfaf5" stroke="#7c5c4c" strokeWidth="2" />
        <path d="M127 66 L175 38 L223 66 Z" fill="#b83b48" />
        <rect x="146" y="74" width="22" height="20" rx="2" fill="#f2e4d3" stroke="#7c5c4c" strokeWidth="1.5" />
        <rect x="180" y="78" width="16" height="27" rx="2" fill="#7c5c4c" />
        <rect x="0" y="103" width="360" height="17" fill="#e5cfb8" />
      </svg>
      <div className="mt-1.5 flex flex-wrap justify-center gap-2 text-[11px] font-medium text-cocoa-700">
        <span className="rounded-full bg-cream-50 px-2.5 py-0.5">📚 Mountain Library</span>
        <span className="rounded-full bg-cream-50 px-2.5 py-0.5">🥐 Baking</span>
        <span className="rounded-full bg-cream-50 px-2.5 py-0.5">☕ AIML Cafe</span>
      </div>
    </div>
  )
}

export default function SixDaysChat() {
  const [visibleCount, setVisibleCount] = useState(1)
  const [isTyping, setIsTyping] = useState(false)
  const [autoPlay, setAutoPlay] = useState(true)
  const [dealAccepted, setDealAccepted] = useState(false)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 })
  const scrollRef = useRef(null)
  const timerRef = useRef(null)
  const autoRef = useRef(null)

  const hasMore = visibleCount < SIX_DAY_CHAT.length

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [visibleCount, isTyping])

  // Auto-advance typing animation only after the user reaches this section
  useEffect(() => {
    window.clearTimeout(autoRef.current)
    if (!isInView || !autoPlay || !hasMore || isTyping) return undefined

    autoRef.current = window.setTimeout(() => {
      const nextMsg = SIX_DAY_CHAT[visibleCount]
      if (nextMsg?.typing) {
        setIsTyping(true)
        timerRef.current = window.setTimeout(() => {
          setIsTyping(false)
          setVisibleCount((c) => Math.min(c + 1, SIX_DAY_CHAT.length))
        }, 700)
      } else {
        setVisibleCount((c) => Math.min(c + 1, SIX_DAY_CHAT.length))
      }
    }, 1150)

    return () => window.clearTimeout(autoRef.current)
  }, [isInView, autoPlay, hasMore, isTyping, visibleCount])

  useEffect(
    () => () => {
      window.clearTimeout(timerRef.current)
      window.clearTimeout(autoRef.current)
    },
    [],
  )

  const revealNext = () => {
    if (!hasMore || isTyping) return
    const nextMsg = SIX_DAY_CHAT[visibleCount]
    if (nextMsg.typing) {
      setIsTyping(true)
      timerRef.current = window.setTimeout(() => {
        setIsTyping(false)
        setVisibleCount((c) => Math.min(c + 1, SIX_DAY_CHAT.length))
      }, 550)
    } else {
      setVisibleCount((c) => Math.min(c + 1, SIX_DAY_CHAT.length))
    }
  }

  const revealAll = () => {
    window.clearTimeout(timerRef.current)
    window.clearTimeout(autoRef.current)
    setAutoPlay(false)
    setIsTyping(false)
    setVisibleCount(SIX_DAY_CHAT.length)
  }

  const replay = () => {
    window.clearTimeout(timerRef.current)
    window.clearTimeout(autoRef.current)
    setIsTyping(false)
    setDealAccepted(false)
    setVisibleCount(1)
    setAutoPlay(true)
  }

  const shown = SIX_DAY_CHAT.slice(0, visibleCount)

  return (
    <section
      id="six-days"
      ref={sectionRef}
      className="relative bg-gradient-to-b from-cream-50 via-cream-100 to-beige-200/50 px-5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          eyebrow="Our Six-Day Story"
          title="Six Days, So Many Random Conversations"
          sub="A small collection of things that somehow became our inside jokes—replayed in one floating chat."
        />

        {/* Floating Chat Window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="cozy-card mt-10 overflow-hidden rounded-[30px] shadow-[0_28px_70px_-24px_rgba(77,53,42,0.3)]"
        >
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cocoa-400/15 bg-cream-50/95 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-200 font-display text-lg font-bold text-crimson-600">
                P
              </div>
              <div>
                <p className="font-semibold text-cocoa-900">Priyanshi &amp; Vaibhav 😼</p>
                <p className="text-xs text-cocoa-500">
                  {isTyping ? 'typing...' : `${visibleCount} of ${SIX_DAY_CHAT.length} messages`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {hasMore && (
                <button
                  type="button"
                  onClick={() => setAutoPlay((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-full border border-cocoa-400/25 bg-cream-100 px-3 py-1.5 text-xs font-medium text-cocoa-700 hover:bg-beige-200"
                >
                  {autoPlay ? <Pause size={12} /> : <Play size={12} />}
                  <span>{autoPlay ? 'Pause' : 'Auto'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={replay}
                className="inline-flex items-center gap-1 rounded-full border border-cocoa-400/25 bg-cream-100 px-3 py-1.5 text-xs font-medium text-cocoa-700 hover:bg-beige-200"
              >
                <RotateCcw size={12} /> Replay
              </button>
            </div>
          </div>

          {/* Scrollable Chat Feed */}
          <div
            ref={scrollRef}
            onClick={revealNext}
            className="h-[480px] cursor-pointer space-y-3.5 overflow-y-auto bg-cream-50/65 px-4 py-5 sm:px-6"
            title={hasMore ? 'Click to reveal next message' : ''}
          >
            {shown.map((msg, i) => {
              const showDay = i === 0 || shown[i - 1].day !== msg.day
              const isMe = msg.sender === 'me'
              const isSystem = msg.sender === 'system'

              return (
                <div key={msg.id}>
                  {showDay && (
                    <div className="my-4 flex justify-center">
                      <span className="rounded-full bg-beige-200 px-3.5 py-1 text-[11px] font-semibold tracking-wider uppercase text-cocoa-700">
                        {msg.day}
                      </span>
                    </div>
                  )}

                  {isSystem ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mx-auto max-w-md rounded-2xl border border-cocoa-400/15 bg-cream-100/90 px-4 py-2.5 text-center text-xs font-medium italic text-cocoa-600"
                    >
                      {msg.text}
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`relative max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-xs sm:text-[0.94rem] ${
                          isMe
                            ? 'rounded-br-sm bg-cocoa-700 text-cream-50'
                            : 'rounded-bl-sm border border-pink-200 bg-pink-100 text-cocoa-900'
                        }`}
                      >
                        <span className="mb-0.5 block text-[10px] font-semibold tracking-wider uppercase opacity-70">
                          {isMe ? 'Vaibhav' : 'Priyanshi'}
                        </span>
                        <p>{msg.text}</p>

                        {msg.note && (
                          <p className="mt-1.5 border-t border-white/15 pt-1 text-[11px] italic opacity-85">
                            {msg.note}
                          </p>
                        )}

                        {msg.special === 'smile' && (
                          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-cream-50/15 px-2.5 py-0.5 text-xs">
                            <motion.span
                              animate={{ scale: [1, 1.25, 1], rotate: [0, 8, -8, 0] }}
                              transition={{ duration: 2.2, repeat: Infinity }}
                            >
                              <Smile size={14} />
                            </motion.span>
                            <span>cute &amp; playful deal</span>
                          </div>
                        )}

                        {msg.reaction && (
                          <span className="absolute -bottom-2.5 right-2 rounded-full border border-cocoa-400/20 bg-cream-50 px-1.5 py-0.5 text-xs shadow-xs">
                            {msg.reaction}
                          </span>
                        )}
                      </div>

                      {msg.special === 'himalayas' && (
                        <div className="w-full max-w-[88%]">
                          <MountainLibraryMini />
                        </div>
                      )}

                      {msg.special === 'momos' && (
                        <div className="mt-3 flex flex-wrap items-center gap-2" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            onClick={() => setDealAccepted((v) => !v)}
                            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                              dealAccepted ? 'bg-cocoa-700 text-cream-50' : 'warm-btn'
                            }`}
                          >
                            <Utensils size={14} />
                            {dealAccepted ? 'Deal locked! Snooker + Kurkure Momos soon 😼' : 'Deal? 😼'}
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>
              )
            })}

            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-start"
                >
                  <div className="rounded-2xl rounded-bl-sm border border-beige-300 bg-cream-100 px-4 py-2">
                    <TypingDots />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-cocoa-400/15 bg-cream-100/85 px-4 py-3.5 sm:px-6">
            {hasMore ? (
              <>
                <button
                  type="button"
                  onClick={revealNext}
                  disabled={isTyping}
                  className="warm-btn flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium disabled:opacity-60 sm:flex-none"
                >
                  <Send size={15} />
                  <span>{isTyping ? 'Typing...' : 'Next message'}</span>
                </button>
                <button
                  type="button"
                  onClick={revealAll}
                  className="inline-flex items-center gap-1.5 rounded-full border border-cocoa-400/25 bg-cream-50 px-4 py-2.5 text-xs font-medium text-cocoa-700 hover:bg-beige-200"
                >
                  <MessageCircle size={14} /> Show all
                </button>
              </>
            ) : (
              <div className="flex w-full flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-crimson-600">
                  <Sparkles size={15} /> All six days replayed 😼
                </span>
                <button
                  type="button"
                  onClick={replay}
                  className="warm-btn inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium"
                >
                  <RotateCcw size={14} /> Replay conversation
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
