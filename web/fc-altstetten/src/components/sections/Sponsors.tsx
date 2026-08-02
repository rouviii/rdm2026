import { SectionHeading } from '../ui/SectionHeading'

const SPONSORS = ['Quartierbau AG', 'Zürich West Immobilien', 'Grüental Getränke', 'SportPlus', 'Café Altstetterplatz', 'Technik Meier GmbH']

export function Sponsors() {
  return (
    <section id="sponsors" className="bg-pitch-950 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Partner" title="Unsere Sponsoren" />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {SPONSORS.map((s) => (
            <div
              key={s}
              className="flex h-20 items-center justify-center rounded-xl border border-pitch-300/10 bg-pitch-900/40 px-3 text-center text-xs font-medium text-pitch-200/60"
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
