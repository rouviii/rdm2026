import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'

const STATS = [
  { value: '1919', label: 'Gegründet' },
  { value: '9', label: 'Mannschaften' },
  { value: '450+', label: 'Mitglieder' },
  { value: '3', label: 'Naturrasenplätze' },
]

export function About() {
  return (
    <section id="club" className="relative bg-pitch-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Der Verein" title="Zuhause im Zürcher Westen" />

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:items-center md:gap-16">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="text-lg leading-relaxed text-pitch-100/80"
          >
            Seit 1919 prägt der FC Altstetten den Fussball im Zürcher Kreis 9. Vom
            Kinderfussball bis zur ersten Mannschaft bieten wir jedem und jeder
            Spieler:in ein sportliches Zuhause – geprägt von Teamgeist, Respekt und
            der grün-weissen Leidenschaft, die Generationen verbindet.
          </motion.p>

          <div className="grid grid-cols-2 gap-5">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-pitch-300/15 bg-gradient-to-b from-pitch-850 to-pitch-900 p-6 text-center"
              >
                <div className="font-display text-3xl font-bold text-gradient sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-pitch-200/70">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
