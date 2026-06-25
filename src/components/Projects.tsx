'use client'

import { useState, useEffect, useRef } from 'react'

type Project = {
  index: string
  title: string
  year: string
  role: string
  summary: string
  detail: string[]
  tags: string[]
}

const projects: Project[] = [
  {
    index: '001',
    title: 'Kollegie App',
    year: '2023',
    role: 'Fullstack-udvikler & Designer',
    summary:
      'Mobilapplikation til beboerne på Mercantecs kollegium i Viborg — i daglig drift siden 2023.',
    detail: [
      'Appen er bygget i Flutter (Dart) og al kommunikation med serveren sker via API-endpoints. Direkte adgang til databasen er fravalgt, så al data valideres server-side inden det gemmes i PostgreSQL.',
      'Første gang appen åbnes, gennemgår brugeren et onboarding-flow, hvor navn, værelsenummer og telefonnummer registreres. Herefter er appen fuldt tilgængelig. Beboerne kan følge ugens madplan, se kommende begivenheder, læse nyheder, finde information om kollegiet og slå personalets kontaktoplysninger op.',
      'Appen understøtter in-app-notifikationer og giver brugeren mulighed for at tilmelde og afmelde sig begivenheder. Personlige oplysninger kan opdateres når som helst, for eksempel ved skift af værelse, og brugeren kan til enhver tid slette sin konto.',
      'Brugervenlighed var en gennemgående prioritet. Appen er designet til at fungere præcis som en moderne mobilapp forventes at fungere: intuitiv navigation, klart hierarki og ingen unødig kompleksitet.',
    ],
    tags: ['Flutter', 'Dart', 'PostgreSQL', 'REST API'],
  },
  {
    index: '002',
    title: 'Faktureringssystem',
    year: '2022',
    role: 'Udvikler — Windows-applikation',
    summary:
      'Internt faktureringssystem bygget i C# / WPF til indkøbsansvarlig hos Mercantec.',
    detail: [
      'Systemet scanner automatisk mapper for OIOXML-filer, parser og normaliserer de indkomne fakturaer og gemmer dem i en lokal database.',
      'Fakturaerne præsenteres herefter i en overskuelig WPF-brugergrænseflade designet til daglig brug af ikke-tekniske medarbejdere.',
      'En central teknisk udfordring var at håndtere variationer i OIOXML-strukturer, hvor samme datafelter kan have forskellige navne afhængigt af afsender. Løsningen blev en fleksibel mapping-komponent, der normaliserer strukturerne inden lagring.',
      'Brugeroplevelsen blev vægtet højt — systemet skulle være enkelt, hurtigt og uden unødvendig kompleksitet.',
    ],
    tags: ['C#', '.NET', 'WPF', 'OIOXML', 'SQL'],
  },
  {
    index: '003',
    title: 'RKV-system',
    year: '2024',
    role: 'Fullstack-udvikler',
    summary:
      'Webbaseret løsning til oprettelse af RKV\'er (Realkompetencevurdering), i daglig brug hos Mercantec.',
    detail: [
      'Systemet bruges af undervisere og instruktører til at vurdere ansøgeres tidligere kompetencer inden studiestart.',
      'Det indeholder digitale vurderingsskemaer og faglige spørgsmål tilpasset de enkelte uddannelser, og genererer automatisk en PDF-rapport ved afslutning af vurderingen.',
      'Af hensyn til GDPR gemmes ingen følsomme personoplysninger (fx CPR-numre) permanent i databasen. Når PDF\'en er genereret, nulstilles data og brugeren viderestilles til forsiden.',
      'Projektet krævede løbende vedligeholdelse og support, da løsningen er taget i brug som standardværktøj i organisationen.',
    ],
    tags: ['Web', 'GDPR', 'PDF-generering', 'Database'],
  },
  {
    index: '004',
    title: 'Kollegie Admin',
    year: '2023',
    role: 'Fullstack-udvikler',
    summary:
      'Separat administrationsværktøj til kollegiets personale — det CMS der holder Kollegie App opdateret med frisk indhold.',
    detail: [
      'Da Kollegie App ikke selv indeholder redaktørfunktionalitet, krævede det et dedikeret administrationsværktøj. Frem for at bygge dette ind i selve appen blev der udviklet en separat hjemmeside udelukkende til kollegiets personale.',
      'Fra hjemmesiden kan personalet opdatere ugens madplan samt oprette, redigere og slette begivenheder, nyheder og kontaktoplysninger på personalet. Ændringer reflekteres straks i appen via API-kald.',
      'Hjemmesiden er bygget i PHP med Tailwind CSS og JavaScript og kommunikerer direkte med PostgreSQL-databasen. Brugerinput valideres server-side inden lagring.',
      'Da hjemmesiden henvender sig til ikke-tekniske brugere, var brugervenlighed og enkelthed et ufravigeligt krav. Indholdet er organiseret i overskuelige sektioner, og hvert flow er designet til at kunne bruges uden teknisk forforståelse.',
    ],
    tags: ['PHP', 'JavaScript', 'Tailwind CSS', 'PostgreSQL'],
  },
]

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [visible, setVisible] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const openModal = (project: Project) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setSelected(project)
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)))
  }

  const closeModal = () => {
    setVisible(false)
    document.body.style.overflow = ''
    closeTimer.current = setTimeout(() => setSelected(null), 300)
  }

  // Close on Escape key + restore scroll on unmount
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal() }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <section
      id="projekter"
      className="border-t border-[#D9D5CC] py-24 px-6 lg:px-12 max-w-6xl mx-auto"
    >
      {/* Section marker */}
      <div className="flex items-center gap-4 mb-16 fade-up">
        <span className="font-body text-xs tracking-widest uppercase text-[#C85C2D]">03</span>
        <div className="flex-1 h-px bg-[#D9D5CC]" />
        <span className="font-body text-xs tracking-widest uppercase text-[#5C5A54]">Projekter</span>
      </div>

      <div className="mb-12 fade-up">
        <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight">
          Udvalgte <em className="not-italic text-[#C85C2D]">projekter</em>
        </h2>
      </div>

      {/* Editorial index list */}
      <ol className="space-y-0">
        {projects.map((project) => (
          <li
            key={project.index}
            className="fade-up group border-t border-[#D9D5CC] last:border-b"
          >
            <button
              onClick={() => openModal(project)}
              className="w-full text-left py-6 grid grid-cols-[auto_1fr_auto] gap-6 items-start cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C85C2D] focus-visible:ring-offset-2"
            >
              <span className="font-body text-xs text-[#5C5A54] pt-1.5 tabular-nums">
                {project.index}
              </span>

              <div>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="font-display text-xl md:text-2xl font-light text-[#1C1B18] group-hover:text-[#C85C2D] transition-colors">
                    {project.title}
                  </h3>
                  <span className="font-body text-xs text-[#5C5A54] tracking-wide">
                    {project.year} — {project.role}
                  </span>
                </div>

                <p className="mt-3 font-body text-sm text-[#5C5A54] leading-relaxed max-w-2xl">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-body text-xs text-[#5C5A54] border border-[#D9D5CC] px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <span className="font-body text-xs text-[#5C5A54] group-hover:text-[#C85C2D] transition-colors pt-1.5 whitespace-nowrap">
                Læs mere →
              </span>
            </button>
          </li>
        ))}
      </ol>

      {/* Modal — kept in DOM during close so the exit transition can play */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          {/* Backdrop */}
          <div
            className={`absolute inset-0 bg-[#1C1B18]/80 backdrop-blur-sm transition-opacity duration-300 ${
              visible ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={closeModal}
          />

          {/* Panel */}
          <div
            className={`relative z-10 bg-[#F5F2EC] w-full max-w-3xl max-h-[90vh] overflow-y-auto scrollbar-hide rounded-2xl transition-all duration-300 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {/* Header */}
            <div className="sticky top-0 bg-[#F5F2EC] border-b border-[#D9D5CC] px-8 py-5 flex items-start justify-between gap-4 rounded-t-2xl">
              <div>
                <p className="font-body text-xs tracking-widest uppercase text-[#C85C2D] mb-1">
                  {selected.index} — {selected.year}
                </p>
                <h3 className="font-display text-2xl font-light text-[#1C1B18]">
                  {selected.title}
                </h3>
                <p className="font-body text-sm text-[#5C5A54] mt-0.5">{selected.role}</p>
              </div>
              <button
                onClick={closeModal}
                aria-label="Luk"
                className="cursor-pointer font-body text-sm text-[#5C5A54] hover:text-[#C85C2D] transition-colors shrink-0 mt-1"
              >
                Luk ×
              </button>
            </div>

            {/* Body */}
            <div className="px-8 py-8">
              <div className="space-y-4">
                {selected.detail.map((paragraph, i) => (
                  <p key={i} className="font-body text-sm text-[#5C5A54] leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[#D9D5CC] flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-body text-xs text-[#5C5A54] border border-[#D9D5CC] px-2 py-0.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
