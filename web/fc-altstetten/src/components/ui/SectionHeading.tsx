import { motion } from 'framer-motion'

export function SectionHeading({
  eyebrow,
  title,
  align = 'center',
}: {
  eyebrow: string
  title: string
  align?: 'center' | 'left'
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <span className="section-label text-xs font-semibold uppercase text-pitch-400">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-bold text-pitch-50 sm:text-4xl">{title}</h2>
    </motion.div>
  )
}
