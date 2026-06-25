'use client'

import { useState, useEffect, useRef } from 'react'

const skillBatches = [
  ['React', 'Flutter', 'C# / .NET'],
  ['Next.js', 'TypeScript', 'Node.js'],
  ['Vue.js', 'PostgreSQL', 'Firebase'],
  ['JavaScript', 'HTML / CSS', 'Tailwind CSS'],
  ['Bootstrap', 'PHP', 'Laravel'],
  ['Python', 'C++', 'Express.js'],
  ['MySQL', 'MongoDB', 'MariaDB'],
  ['React Native', 'Swift', 'Kotlin'],
]

const stats = [
  { value: '7', label: 'Projekter\ni produktion' },
  { value: '6+', label: 'Års\nerfaring' },
  { value: '20+', label: 'Teknologier\ni stakken' },
]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [batchIndex, setBatchIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  // Cycle skill batches: fade out → swap → fade in from alternating direction
  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setBatchIndex((i) => (i + 1) % skillBatches.length)
        setVisible(true)
      }, 350)
    }, 4500)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const t = setTimeout(() => el.classList.add('is-visible'), 80)
    return () => clearTimeout(t)
  }, [])

  // Alternates: even batches enter from below, odd from above
  const enterFrom = batchIndex % 2 === 0 ? '18px' : '-18px'

  return (
    <main
      id="top"
      ref={ref}
      className="fade-up min-h-screen flex flex-col justify-center pb-8 pt-28 px-6 lg:px-12 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16 lg:gap-20 items-center">

        {/* Left — headline + sub-copy */}
        <div>
          <h1 className="font-display text-[clamp(3rem,10vw,8rem)] leading-[0.95] font-light text-[#1C1B18]">
            Fullstack-
            <br />
            <em className="not-italic text-[#C85C2D]">udvikler</em>
            <br />
            i støbeskeen
          </h1>

          <p className="mt-10 font-body text-base md:text-lg text-[#5C5A54] max-w-sm leading-relaxed">
            Mit navn er Alexander Bang — 24 år, nyuddannet datatekniker og på udkig efter min
            første stilling som fullstack-udvikler inden for web- eller app-udvikling.
          </p>
        </div>

        {/* Right — stats + cycling skills, desktop only */}
        <div className="hidden lg:flex flex-col gap-8">

          {/* Stats — 3 numbers in a horizontal row */}
          <div className="grid grid-cols-3 gap-4">
            {stats.map(({ value, label }) => (
              <div key={value} className="border-t-2 border-[#C85C2D] pt-4">
                <p className="font-display text-4xl font-light text-[#1C1B18] leading-none">
                  {value}
                </p>
                <p className="font-body text-xs text-[#5C5A54] mt-2 leading-snug whitespace-pre-line">
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="h-px bg-[#D9D5CC]" />

          {/* Cycling skills — 3 shown at a time, alternating up/down */}
          <div>
            <p className="font-body text-[10px] tracking-widest uppercase text-[#5C5A54] mb-5">
              Techstack
            </p>
            <div
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : `translateY(${enterFrom})`,
                transition: 'opacity 0.35s ease, transform 0.35s ease',
              }}
              className="flex gap-6"
            >
              {skillBatches[batchIndex].map((skill) => (
                <span
                  key={skill}
                  className="font-display text-2xl font-light text-[#1C1B18]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="mt-20 lg:mt-24 flex items-center gap-3 text-xs font-body tracking-widest uppercase text-[#5C5A54]">
        <div className="w-px h-8 bg-[#D9D5CC]" />
        Scroll ned
      </div>
    </main>
  )
}
