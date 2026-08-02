import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'

const NEWS = [
  {
    date: '28. Juli 2026',
    title: 'Saisonstart 2026/27: Kader der 1. Mannschaft steht',
    excerpt: 'Mit drei Neuzugängen und einem eingespielten Kern startet das Team in die neue Saison.',
  },
  {
    date: '14. Juli 2026',
    title: 'Neuer Kunstrasenplatz offiziell eingeweiht',
    excerpt: 'Nach monatelangem Umbau steht dem Verein ab sofort ein moderner Trainingsplatz zur Verfügung.',
  },
  {
    date: '02. Juli 2026',
    title: 'Sommer-Fussballcamp für Kinder ausgebucht',
    excerpt: 'Über 80 Kinder aus dem Quartier nahmen an unserem beliebten Ferienangebot teil.',
  },
]

export function News() {
  return (
    <section id="news" className="bg-pitch-900/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Aktuell" title="News aus dem Verein" />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {NEWS.map((n, i) => (
            <motion.article
              key={n.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col rounded-2xl border border-pitch-300/15 bg-gradient-to-b from-pitch-800/70 to-pitch-950 p-6"
            >
              <div className="mb-4 h-36 w-full rounded-xl bg-[repeating-linear-gradient(115deg,_#157a41_0_18px,_#0f5c33_18px_36px)] opacity-80" />
              <time className="text-xs font-medium uppercase tracking-wide text-pitch-400">
                {n.date}
              </time>
              <h3 className="mt-2 text-lg font-bold leading-snug text-pitch-50">
                {n.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-pitch-200/70">{n.excerpt}</p>
              <a href="#" className="mt-4 text-sm font-semibold text-lime-300 hover:underline">
                Weiterlesen →
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
