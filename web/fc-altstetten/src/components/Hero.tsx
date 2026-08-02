import { motion } from 'framer-motion'
import { PitchScene } from '../three/PitchScene'
import { Logo } from './Logo'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex h-[100svh] min-h-[640px] w-full items-center justify-center overflow-hidden bg-pitch-950"
    >
      <PitchScene className="absolute inset-0 z-0 [&>canvas]:h-full [&>canvas]:w-full" />

      {/* readability gradients over the 3D pitch */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,_transparent_35%,_rgba(4,27,15,0.85)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-pitch-950/70 via-transparent to-pitch-950" />

      <div className="relative z-20 flex w-full max-w-3xl flex-col items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mb-6 w-40 sm:w-48 md:w-56 drop-shadow-[0_0_50px_rgba(92,213,131,0.35)]"
        >
          <Logo />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="section-label text-xs font-semibold uppercase text-pitch-300 sm:text-sm"
        >
          Zürich · Altstetten · Seit 1919
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-4 text-4xl font-bold leading-tight text-pitch-50 sm:text-5xl md:text-6xl"
        >
          Mehr als ein <span className="text-gradient">Verein.</span>
          <br />
          Eine <span className="text-gradient">Heimat.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-5 max-w-xl text-balance text-base text-pitch-100/80 sm:text-lg"
        >
          Der FC Altstetten steht seit über 100 Jahren für Leidenschaft, Zusammenhalt
          und Fussball auf dem Platz und im Quartier.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <a
            href="#matches"
            className="rounded-full bg-lime-400 px-7 py-3 text-sm font-semibold text-ink-900 shadow-glow transition hover:brightness-110 active:scale-95"
          >
            Nächste Spiele
          </a>
          <a
            href="#club"
            className="rounded-full border border-pitch-300/40 bg-white/5 px-7 py-3 text-sm font-semibold text-pitch-50 backdrop-blur transition hover:bg-white/10 active:scale-95"
          >
            Verein entdecken
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#club"
        aria-label="Nach unten scrollen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2"
      >
        <span className="flex h-9 w-6 items-start justify-center rounded-full border-2 border-pitch-200/50 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-lime-300"
          />
        </span>
      </motion.a>
    </section>
  )
}
