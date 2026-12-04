import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Hero from './sections/Hero'
import Letter from './sections/Letter'
import AsciiPortrait from './sections/AsciiPortrait'
import SixDaysChat from './sections/SixDaysChat'
import AimlCafe from './sections/AimlCafe'
import DietCoke from './sections/DietCoke'
import Finale from './sections/Finale'
import Wishes from './sections/Wishes'
import FinalScreen from './sections/FinalScreen'
import ProgressRail from './components/ui/ProgressRail'
import MusicToggle from './components/ui/MusicToggle'

const CANVAS_FONTS = [
  '700 84px "Caveat"',
  '600 34px "Cormorant Garamond"',
  'italic 600 44px "Cormorant Garamond"',
  '500 16px "Inter"',
]

function useFontsReady(timeout = 2500) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let done = false
    const finish = () => {
      if (!done) {
        done = true
        setReady(true)
      }
    }
    const t = window.setTimeout(finish, timeout)
    if (document.fonts?.load) {
      Promise.all(CANVAS_FONTS.map((f) => document.fonts.load(f)))
        .then(() => document.fonts.ready)
        .then(finish, finish)
    } else {
      finish()
    }
    return () => window.clearTimeout(t)
  }, [timeout])
  return ready
}

function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center gap-4 bg-cream-50"
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
    >
      <motion.span
        className="h-11 w-11 rounded-full border-2 border-pink-200 border-t-crimson-500"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      <p className="eyebrow">Wrapping your little surprise</p>
    </motion.div>
  )
}

export default function App() {
  const fontsReady = useFontsReady()
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (!opened) {
      window.scrollTo(0, 0)
      root.classList.add('locked')
    } else {
      root.classList.remove('locked')
    }
    return () => root.classList.remove('locked')
  }, [opened])

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [])

  const handleOpen = useCallback(() => {
    setOpened(true)
    window.requestAnimationFrame(() =>
      window.requestAnimationFrame(() =>
        document.getElementById('letter')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      ),
    )
  }, [])

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!fontsReady && <Preloader key="pre" />}</AnimatePresence>
      <ProgressRail visible={opened} />
      <main className="relative">
        {fontsReady && <Hero opened={opened} onOpen={handleOpen} />}
        {opened && (
          <>
            <Letter />
            <AsciiPortrait />
            <SixDaysChat />
            <AimlCafe />
            <DietCoke />
            <Finale />
            <Wishes />
            <FinalScreen onReplay={handleReplay} />
          </>
        )}
      </main>
      {fontsReady && <MusicToggle />}
    </MotionConfig>
  )
}
