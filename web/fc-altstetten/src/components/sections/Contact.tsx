import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'

export function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="bg-pitch-900/60 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading eyebrow="Kontakt" title="Schreib uns eine Nachricht" />

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="space-y-5 lg:col-span-2"
          >
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-pitch-400">Adresse</div>
              <p className="mt-1 text-pitch-50">Sportanlage Buchlern<br />8048 Zürich-Altstetten</p>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-pitch-400">E-Mail</div>
              <p className="mt-1 text-pitch-50">info@fcaltstetten.ch</p>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-pitch-400">Training</div>
              <p className="mt-1 text-pitch-50">Di & Do, 18:30–20:00 Uhr</p>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
            className="space-y-4 rounded-2xl border border-pitch-300/15 bg-pitch-950/60 p-6 lg:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                placeholder="Name"
                className="rounded-lg border border-pitch-300/20 bg-pitch-900/60 px-4 py-3 text-sm text-pitch-50 placeholder:text-pitch-200/40 focus:border-lime-400 focus:outline-none"
              />
              <input
                required
                type="email"
                placeholder="E-Mail"
                className="rounded-lg border border-pitch-300/20 bg-pitch-900/60 px-4 py-3 text-sm text-pitch-50 placeholder:text-pitch-200/40 focus:border-lime-400 focus:outline-none"
              />
            </div>
            <textarea
              required
              rows={4}
              placeholder="Deine Nachricht"
              className="w-full rounded-lg border border-pitch-300/20 bg-pitch-900/60 px-4 py-3 text-sm text-pitch-50 placeholder:text-pitch-200/40 focus:border-lime-400 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-lime-400 px-6 py-3 text-sm font-semibold text-ink-900 transition hover:brightness-110 sm:w-auto"
            >
              {sent ? 'Danke! Nachricht gesendet ✓' : 'Nachricht senden'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
