import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Logo } from './Logo'

const LINKS = [
  { href: '#club', label: 'Verein' },
  { href: '#team', label: 'Team' },
  { href: '#matches', label: 'Spielplan' },
  { href: '#news', label: 'News' },
  { href: '#sponsors', label: 'Sponsoren' },
  { href: '#contact', label: 'Kontakt' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-pitch-950/85 backdrop-blur-md shadow-[0_1px_0_rgba(155,233,177,0.12)]' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#home" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Logo className="h-9 w-9 sm:h-10 sm:w-10" />
          <span className="font-display text-sm font-semibold tracking-wide text-pitch-50 sm:text-base">
            FC Altstetten
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-pitch-100/80 transition hover:text-lime-300"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full bg-pitch-500 px-5 py-2 text-sm font-semibold text-pitch-50 transition hover:bg-pitch-400 md:inline-block"
        >
          Mitglied werden
        </a>

        <button
          type="button"
          aria-label={open ? 'Menü schliessen' : 'Menü öffnen'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-pitch-300/30 md:hidden"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
            className="h-0.5 w-5 rounded bg-pitch-50"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="h-0.5 w-5 rounded bg-pitch-50"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
            className="h-0.5 w-5 rounded bg-pitch-50"
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-pitch-950/98 backdrop-blur-md md:hidden"
          >
            <motion.ul
              initial="closed"
              animate="open"
              exit="closed"
              variants={{ open: { transition: { staggerChildren: 0.06 } } }}
              className="flex h-full flex-col items-center justify-center gap-7"
            >
              {LINKS.map((l) => (
                <motion.li
                  key={l.href}
                  variants={{
                    closed: { opacity: 0, y: 12 },
                    open: { opacity: 1, y: 0 },
                  }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-2xl font-semibold text-pitch-50"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <motion.li variants={{ closed: { opacity: 0 }, open: { opacity: 1 } }} className="mt-4">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-lime-400 px-6 py-3 text-sm font-semibold text-ink-900"
                >
                  Mitglied werden
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
