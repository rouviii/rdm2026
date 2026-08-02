import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'

const SQUADS = [
  { name: '1. Mannschaft', league: '3. Liga', tag: 'Herren' },
  { name: '2. Mannschaft', league: '4. Liga', tag: 'Herren' },
  { name: 'Frauenteam', league: '2. Liga', tag: 'Damen' },
  { name: 'Junior:innen A', league: 'A-Junioren', tag: 'Nachwuchs' },
  { name: 'Junior:innen B', league: 'B-Junioren', tag: 'Nachwuchs' },
  { name: 'FUNiño', league: 'Kinderfussball', tag: 'Nachwuchs' },
]

export function Team() {
  return (
    <section id="team" className="bg-pitch-900/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Mannschaften" title="Vom FUNiño bis zur 1. Mannschaft" />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SQUADS.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-pitch-300/15 bg-gradient-to-br from-pitch-800 to-pitch-950 p-6 transition hover:border-pitch-300/40"
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-pitch-400/10 blur-2xl transition group-hover:bg-lime-400/20" />
              <span className="section-label text-[11px] font-semibold uppercase text-pitch-400">
                {s.tag}
              </span>
              <h3 className="mt-2 text-xl font-bold text-pitch-50">{s.name}</h3>
              <p className="mt-1 text-sm text-pitch-200/70">{s.league}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
