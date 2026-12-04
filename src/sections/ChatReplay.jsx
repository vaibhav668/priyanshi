import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, RotateCcw, Send, Sparkles } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { CHAT_MESSAGES } from '../lib/content'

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

export default function ChatReplay() {
  const [visibleCount, setVisibleCount] = useState(2)
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef(null)
  const timerRef = useRef(null)

  const hasMore = visibleCount < CHAT_MESSAGES.length

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [visibleCount, isTyping])

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const revealNext = () => {
    if (!hasMore || isTyping) return
    const nextMsg = CHAT_MESSAGES[visibleCount]
    if (nextMsg.typing) {
      setIsTyping(true)
      timerRef.current = window.setTimeout(() => {
        setIsTyping(false)
        setVisibleCount((c) => Math.min(c + 1, CHAT_MESSAGES.length))
      }, 650)
    } else {
      setVisibleCount((c) => Math.min(c + 1, CHAT_MESSAGES.length))
    }
  }

  const revealAll = () => {
    window.clearTimeout(timerRef.current)
    setIsTyping(false)
    setVisibleCount(CHAT_MESSAGES.length)
  }

  const replay = () => {
    window.clearTimeout(timerRef.current)
    setIsTyping(false)
    setVisibleCount(1)
  }

  const shown = CHAT_MESSAGES.slice(0, visibleCount)

  return (
    <section
      id="chat"
      className="relative bg-gradient-to-b from-beige-200/50 via-cream-100 to-cream-50 px-5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          eyebrow="Chat Replay"
          title="Revisiting Our Six Days"
          sub="Tap to reveal the next message and relive how it all started."
        />

        <div className="cozy-card mt-10 overflow-hidden rounded-[28px]">
          {/* Messaging app header */}
          <div className="flex items-center justify-between border-b border-cocoa-400/15 bg-cream-50/90 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-200 font-display text-lg font-bold text-crimson-600">
                P
              </div>
              <div>
                <p className="font-semibold text-cocoa-900">Priyanshi (First Year Junior)</p>
                <p className="text-xs text-cocoa-500">
                  {isTyping ? 'typing...' : `${visibleCount} of ${CHAT_MESSAGES.length} messages`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={replay}
              className="inline-flex items-center gap-1.5 rounded-full border border-cocoa-400/25 bg-cream-100 px-3.5 py-1.5 text-xs font-medium text-cocoa-700 transition-colors hover:bg-beige-200"
            >
              <RotateCcw size={13} /> Replay
            </button>
          </div>

          {/* Chat feed */}
          <div
            ref={scrollRef}
            onClick={revealNext}
            className="h-[430px] cursor-pointer space-y-3.5 overflow-y-auto bg-cream-50/60 px-4 py-5 sm:px-6"
            title={hasMore ? 'Click to reveal next message' : ''}
          >
            {shown.map((msg, i) => {
              const showDay = i === 0 || shown[i - 1].day !== msg.day
              const isMe = msg.sender === 'me'
              return (
                <div key={msg.id}>
                  {showDay && (
                    <div className="my-3 flex justify-center">
                      <span className="rounded-full bg-beige-200 px-3 py-0.5 text-[11px] font-semibold tracking-wider uppercase text-cocoa-700">
                        {msg.day}
                      </span>
                    </div>
                  )}
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`relative max-w-[84%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-xs sm:text-[0.94rem] ${
                        isMe
                          ? 'rounded-br-sm bg-cocoa-700 text-cream-50'
                          : 'rounded-bl-sm border border-pink-200 bg-pink-100 text-cocoa-900'
                      }`}
                    >
                      <span className="mb-0.5 block text-[10px] font-semibold tracking-wider uppercase opacity-70">
                        {isMe ? 'Vaibhav' : 'Priyanshi'}
                      </span>
                      <p>{msg.text}</p>
                      {msg.reaction && (
                        <span className="absolute -bottom-2.5 right-2 rounded-full border border-cocoa-400/20 bg-cream-50 px-1.5 py-0.5 text-xs shadow-xs">
                          {msg.reaction}
                        </span>
                      )}
                    </div>
                  </motion.div>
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

          {/* Controls footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-cocoa-400/15 bg-cream-100/80 px-4 py-3.5 sm:px-6">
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
                  <Sparkles size={15} /> End of six-day highlights 😼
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
        </div>
      </div>
    </section>
  )
}
