import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'

const FIXTURES = [
  { date: 'Sa 08.08.', time: '17:30', home: 'FC Altstetten', away: 'FC Höngg', where: 'Heim' },
  { date: 'Sa 15.08.', time: '15:00', home: 'FC Wipkingen', away: 'FC Altstetten', where: 'Auswärts' },
  { date: 'So 23.08.', time: '14:00', home: 'FC Altstetten', away: 'SC Seebach', where: 'Heim' },
]

const RESULTS = [
  { date: 'Sa 01.08.', home: 'FC Altstetten', away: 'FC Unterstrass', score: '3 : 1' },
  { date: 'Sa 25.07.', home: 'FC Affoltern', away: 'FC Altstetten', score: '0 : 2' },
]

export function Matches() {
  return (
    <section id="matches" className="bg-pitch-950 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading eyebrow="Spielplan" title="Nächste Spiele & Resultate" />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-pitch-300/15 bg-pitch-900/50 p-2 sm:p-3"
          >
            <h3 className="px-4 pt-3 text-sm font-semibold uppercase tracking-wider text-lime-300">
              Kommende Spiele
            </h3>
            <ul className="mt-2 divide-y divide-pitch-300/10">
              {FIXTURES.map((f) => (
                <li key={f.date + f.home} className="flex items-center gap-4 px-4 py-4">
                  <div className="w-16 shrink-0 text-xs text-pitch-200/60">
                    <div>{f.date}</div>
                    <div>{f.time}</div>
                  </div>
                  <div className="flex-1 text-sm font-medium text-pitch-50">
                    {f.home} <span className="text-pitch-300">vs</span> {f.away}
                  </div>
                  <span className="rounded-full bg-pitch-700/50 px-2.5 py-1 text-[11px] font-semibold text-pitch-200">
                    {f.where}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-pitch-300/15 bg-pitch-900/50 p-2 sm:p-3"
          >
            <h3 className="px-4 pt-3 text-sm font-semibold uppercase tracking-wider text-lime-300">
              Letzte Resultate
            </h3>
            <ul className="mt-2 divide-y divide-pitch-300/10">
              {RESULTS.map((r) => (
                <li key={r.date} className="flex items-center gap-4 px-4 py-4">
                  <div className="w-16 shrink-0 text-xs text-pitch-200/60">{r.date}</div>
                  <div className="flex-1 text-sm font-medium text-pitch-50">
                    {r.home} <span className="text-pitch-300">–</span> {r.away}
                  </div>
                  <span className="font-display text-sm font-bold text-pitch-50">{r.score}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
