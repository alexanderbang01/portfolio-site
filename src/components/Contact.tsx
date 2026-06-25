'use client'

import { useState, FormEvent } from 'react'

type FormState = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
  const [state, setState] = useState<FormState>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = (data: FormData) => {
    const errs: Record<string, string> = {}
    if (!data.get('name')) errs.name = 'Navn er påkrævet'
    if (!data.get('email')) errs.email = 'Email er påkrævet'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.get('email') as string))
      errs.email = 'Ugyldig email-adresse'
    if (!data.get('message')) errs.message = 'Besked er påkrævet'
    return errs
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const errs = validate(data)
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setErrors({})
    setState('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
        }),
      })
      setState(res.ok ? 'success' : 'error')
    } catch {
      setState('error')
    }
  }

  return (
    <section
      id="kontakt"
      className="border-t border-[#D9D5CC] py-24 px-6 lg:px-12 max-w-6xl mx-auto"
    >
      {/* Section marker */}
      <div className="flex items-center gap-4 mb-16 fade-up">
        <span className="font-body text-xs tracking-widest uppercase text-[#C85C2D]">05</span>
        <div className="flex-1 h-px bg-[#D9D5CC]" />
        <span className="font-body text-xs tracking-widest uppercase text-[#5C5A54]">Kontakt</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-24">
        {/* Left — heading & social links */}
        <div className="fade-up">
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight">
            Lad os <em className="not-italic text-[#C85C2D]">tale</em> sammen
          </h2>
          <p className="mt-6 font-body text-sm text-[#5C5A54] leading-relaxed max-w-xs">
            Er du på udkig efter en engageret fullstack-udvikler? Skriv til mig — jeg
            svarer inden for et par hverdage.
          </p>

          <div className="mt-10 space-y-3">
            <a
              href="mailto:alexanderbang22@gmail.com"
              className="flex items-center gap-3 font-body text-sm text-[#5C5A54] hover:text-[#C85C2D] transition-colors group"
            >
              <span className="text-xs tracking-widest uppercase w-16 shrink-0">Email</span>
              <span className="group-hover:underline">alexanderbang22@gmail.com</span>
            </a>
            <a
              href="https://linkedin.com/in/alexanderbang01"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-body text-sm text-[#5C5A54] hover:text-[#C85C2D] transition-colors group"
            >
              <span className="text-xs tracking-widest uppercase w-16 shrink-0">LinkedIn</span>
              <span className="group-hover:underline">alexanderbang ↗</span>
            </a>
            <a
              href="https://github.com/alexanderbang"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-body text-sm text-[#5C5A54] hover:text-[#C85C2D] transition-colors group"
            >
              <span className="text-xs tracking-widest uppercase w-16 shrink-0">GitHub</span>
              <span className="group-hover:underline">alexanderbang ↗</span>
            </a>
          </div>
        </div>

        {/* Right — form */}
        <div className="fade-up">
          {state === 'success' ? (
            <div className="py-12 border border-[#D9D5CC] px-8 text-center">
              <p className="font-display text-2xl font-light text-[#1C1B18] mb-2">Tak!</p>
              <p className="font-body text-sm text-[#5C5A54]">
                Din besked er sendt. Jeg vender tilbage hurtigst muligt.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block font-body text-xs tracking-widest uppercase text-[#5C5A54] mb-2">
                  Navn
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="w-full bg-transparent border border-[#D9D5CC] rounded-lg px-4 py-3 font-body text-sm text-[#1C1B18] placeholder:text-[#B8B4AD] focus:outline-none focus:border-[#C85C2D] transition-colors"
                  placeholder="Dit fulde navn"
                />
                {errors.name && (
                  <p className="mt-1 font-body text-xs text-[#C85C2D]">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block font-body text-xs tracking-widest uppercase text-[#5C5A54] mb-2">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="w-full bg-transparent border border-[#D9D5CC] rounded-lg px-4 py-3 font-body text-sm text-[#1C1B18] placeholder:text-[#B8B4AD] focus:outline-none focus:border-[#C85C2D] transition-colors"
                  placeholder="din@email.dk"
                />
                {errors.email && (
                  <p className="mt-1 font-body text-xs text-[#C85C2D]">{errors.email}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block font-body text-xs tracking-widest uppercase text-[#5C5A54] mb-2">
                  Besked
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full bg-transparent border border-[#D9D5CC] rounded-lg px-4 py-3 font-body text-sm text-[#1C1B18] placeholder:text-[#B8B4AD] focus:outline-none focus:border-[#C85C2D] transition-colors resize-none"
                  placeholder="Fortæl mig om den stilling eller det projekt du har i tankerne..."
                />
                {errors.message && (
                  <p className="mt-1 font-body text-xs text-[#C85C2D]">{errors.message}</p>
                )}
              </div>

              {state === 'error' && (
                <p className="font-body text-xs text-[#C85C2D]">
                  Noget gik galt. Prøv igen eller skriv direkte til alexanderbang22@gmail.com.
                </p>
              )}

              <button
                type="submit"
                disabled={state === 'sending'}
                className="inline-flex items-center gap-2 bg-[#1C1B18] text-[#F5F2EC] font-body text-sm px-8 py-3 rounded-lg hover:bg-[#C85C2D] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {state === 'sending' ? 'Sender...' : 'Send besked'}
                {state !== 'sending' && <span aria-hidden>→</span>}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
