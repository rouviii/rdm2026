import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-pitch-300/10 bg-pitch-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-2.5">
          <Logo className="h-8 w-8" />
          <span className="font-display text-sm font-semibold text-pitch-50">FC Altstetten</span>
        </div>
        <p className="text-xs text-pitch-200/50">
          © {new Date().getFullYear()} FC Altstetten. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  )
}
