import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Terminal, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#about", label: "СОБЫТИЕ" },
  { href: "#areas", label: "НАПРАВЛЕНИЯ ПОДГОТОВКИ" },
  { href: "#program", label: "ПРОГРАММА" },
  { href: "#location", label: "КООРДИНАТЫ" },
  { href: "#gallery", label: "АРХИВ" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#2A2E2A] bg-[#0A0C0A]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-350 items-center justify-between px-5 py-3 lg:px-8">
        <a href="#top" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center border border-[#F5A623] bg-[#F5A623]/10">
            <Terminal className="h-4 w-4 text-[#F5A623]" strokeWidth={2} />
          </div>
          <div className="leading-none">
            <p className="font-mono text-[9px] tracking-[0.25em] text-[#7A827A]">
              MVD.RF / IITT
            </p>
            <p className="mt-1 font-mono text-[11px] font-bold tracking-tight text-[#D8DED8]">
              ИНСТИТУТ ИТ И ТЕЛЕКОММУНИКАЦИЙ
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative font-mono text-xs tracking-[0.18em] text-[#9AA39A] transition hover:text-[#F5A623]"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#F5A623] transition-all group-hover:w-full" />
            </a>
          ))}
          <a
            href="#register"
            className="border border-[#F5A623] px-4 py-2 font-mono text-xs font-bold tracking-[0.15em] text-[#F5A623] transition hover:bg-[#F5A623] hover:text-[#0A0C0A]"
          >
            [ ЗАРЕГИСТРИРОВАТЬСЯ ]
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="border border-[#2A2E2A] p-2 text-[#D8DED8] lg:hidden"
          aria-label="Меню"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t border-[#2A2E2A] bg-[#0A0C0A] lg:hidden"
          >
            <div className="divide-y divide-[#2A2E2A]">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-5 py-4 font-mono text-[11px] tracking-[0.18em] text-[#9AA39A] hover:bg-[#F5A623]/10 hover:text-[#F5A623]"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
