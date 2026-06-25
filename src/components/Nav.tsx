'use client'

import { useState, useEffect } from 'react'

const links = [
  { label: 'Om mig',      href: '#om-mig',      index: '01' },
  { label: 'Kompetencer', href: '#kompetencer',  index: '02' },
  { label: 'Projekter',   href: '#projekter',    index: '03' },
  { label: 'Erfaring',    href: '#erfaring',     index: '04' },
  { label: 'Kontakt',     href: '#kontakt',      index: '05' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-[#F5F2EC]/95 backdrop-blur-sm border-b border-[#D9D5CC]' : ''
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16">
        <a
          href="#top"
          onClick={close}
          className="font-display text-base font-semibold tracking-tight hover:text-[#C85C2D] transition-colors"
        >
          Alexander Bang
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-[#5C5A54] hover:text-[#1C1B18] transition-colors font-body tracking-wide"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Luk menu' : 'Åbn menu'}
          className="md:hidden text-sm font-body tracking-wide text-[#5C5A54] hover:text-[#1C1B18] transition-colors cursor-pointer"
        >
          {open ? 'Luk' : 'Menu'}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open ? 'max-h-[calc(100dvh-4rem)] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#F5F2EC] px-6 pb-10 flex flex-col" style={{ minHeight: 'calc(100dvh - 4rem)' }}>

          <ul className="flex flex-col mt-2">
            {links.map((l) => (
              <li key={l.href} className="border-b border-[#D9D5CC]">
                <a
                  href={l.href}
                  onClick={close}
                  className="flex items-center justify-between py-5 group"
                >
                  <span className="font-display text-[clamp(2rem,9vw,3rem)] font-light text-[#1C1B18] group-hover:text-[#C85C2D] transition-colors">
                    {l.label}
                  </span>
                  <span className="font-body text-xs tracking-widest uppercase text-[#5C5A54]">
                    {l.index}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-8 border-t border-[#D9D5CC]">
            <p className="font-body text-[10px] tracking-widest uppercase text-[#5C5A54] mb-2">
              Mail
            </p>
            <a
              href="mailto:alexanderbang22@gmail.com"
              className="font-body text-sm text-[#1C1B18] hover:text-[#C85C2D] transition-colors"
            >
              alexanderbang22@gmail.com
            </a>
          </div>

        </div>
      </div>
    </header>
  )
}
