import { RotateCcw } from 'lucide-react'
import Reveal from '../components/ui/Reveal'

export default function FinalScreen({ onReplay }) {
  return (
    <section
      id="final-screen"
      className="relative flex min-h-[70svh] flex-col items-center justify-between bg-gradient-to-b from-beige-200/70 via-cream-100 to-cream-50 px-5 pb-10 pt-20 text-center sm:pt-28"
    >
      <div className="mx-auto flex max-w-xl flex-col items-center">
        <Reveal>
          <p className="eyebrow">Until Snooker &amp; Momos</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display mt-3 text-4xl font-bold text-cocoa-900 sm:text-6xl text-balance">
            Okay, that&apos;s all for now.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-4 text-lg leading-relaxed text-cocoa-700 sm:text-xl text-pretty">
            But the Kurkure momos plan is still pending. Don&apos;t think I&apos;ve forgotten. 😂
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <button
            type="button"
            onClick={onReplay}
            className="warm-btn mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-medium"
          >
            <RotateCcw size={17} />
            <span>Replay our little story</span>
          </button>
        </Reveal>
      </div>

      <footer className="mt-16 max-w-md text-xs leading-relaxed text-cocoa-500">
        Made with a little effort, a lot of random thoughts, and probably one too many Diet Cokes.
      </footer>
    </section>
  )
}
