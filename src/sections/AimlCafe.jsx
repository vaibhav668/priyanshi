import { motion } from 'framer-motion'
import { BookOpen, Bot, Coffee, Croissant, Laptop, Refrigerator } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

const FEATURES = [
  {
    icon: Bot,
    title: 'AI & Robotics Decor',
    desc: 'Tiny friendly robots, circuit doodles, and nerdy AIML touches everywhere.',
  },
  {
    icon: BookOpen,
    title: 'Bookshelves & Library Corner',
    desc: 'Warm wooden shelves tucked into a quiet reading nook.',
  },
  {
    icon: Croissant,
    title: 'Freshly Baked Goodies',
    desc: 'Warm croissants, brownies, and cookies straight from Priyanshi’s oven.',
  },
  {
    icon: Refrigerator,
    title: 'Diet Coke Fridge',
    desc: 'Stocked 24/7 with ice-cold Diet Coke cans. Non-negotiable.',
  },
  {
    icon: Laptop,
    title: 'Cozy Study & Work Space',
    desc: 'Warm wooden tables, soft lights, and zero assignment stress.',
  },
  {
    icon: Coffee,
    title: 'Warm Wooden Interiors',
    desc: 'Cream walls, cozy corners, and the smell of coffee & baking.',
  },
]

export default function AimlCafe() {
  return (
    <section
      id="aiml-cafe"
      className="relative overflow-hidden bg-gradient-to-b from-cream-50 via-beige-200/45 to-cream-100 px-5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Future Venture"
          title="A Business Plan We Didn't Know We Needed"
          sub="Coming soon: AIML Cafe"
        />

        <Reveal delay={0.12}>
          <div className="cozy-card mt-10 rounded-[28px] p-6 sm:p-10">
            <div className="flex flex-col items-center text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-crimson-600">
                <Bot size={15} /> Coming soon: AIML Cafe
              </span>
              <p className="font-display mt-4 max-w-2xl text-2xl font-semibold leading-snug text-cocoa-900 sm:text-3xl text-balance">
                Founded by a senior who has absolutely no business plan and his first year junior who wants to live in the
                mountains.
              </p>
            </div>

            {/* Cafe feature grid */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f, idx) => {
                const Icon = f.icon
                return (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: idx * 0.06, duration: 0.5 }}
                    whileHover={{ y: -3 }}
                    className="rounded-2xl border border-cocoa-400/15 bg-cream-50/85 p-4 shadow-xs"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-100 text-crimson-600">
                      <Icon size={20} />
                    </div>
                    <h3 className="mt-3 font-semibold text-cocoa-900">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-cocoa-500">{f.desc}</p>
                  </motion.div>
                )
              })}
            </div>

            {/* Employee badge */}
            <div className="mt-8 rounded-2xl border border-pink-200 bg-pink-100/60 p-5 text-center sm:p-6">
              <p className="text-xs font-semibold tracking-widest uppercase text-crimson-600">Official Cafe Roster</p>
              <p className="font-display mt-1 text-2xl font-bold text-cocoa-900">Employee of the month: Priyanshi.</p>
              <p className="mt-1.5 text-sm text-cocoa-700 sm:text-base">
                Job description: Baking, managing the cafe, and tolerating my random ideas.
              </p>
              <p className="mt-4 inline-block rounded-full bg-cream-50 px-4 py-1.5 text-xs font-medium text-cocoa-700 shadow-xs">
                Maybe we'll build this before the AIML Department actually gets built. 😂
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
