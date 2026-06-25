const timeline = [
  {
    type: 'erfaring',
    title: 'IT-supporter',
    subtitle: 'Virksomhedspraktik',
    org: 'Silkeborg Gymnasium',
    period: 'Feb 2026 — Mar 2026',
    description:
      'Arbejde som IT-supporter i skolens IT-afdeling med daglig hjælp til elever, undervisere og personale.',
    bullets: [
      'Fejlfinding og løsning af hardware- og softwareproblemer',
      'Support på Windows og macOS',
      'Hjælp til Microsoft 365 og skolens interne systemer',
      'Opsætning og klargøring af computere',
      'Vedligeholdelse og fejlfinding på printere',
    ],
    tags: ['Windows', 'macOS', 'Microsoft 365', 'Hardware', 'Support'],
  },
  {
    type: 'erfaring',
    title: 'Programmør',
    subtitle: 'Skoleoplæring',
    org: 'Mercantec Skoleoplæringscenter, Viborg',
    period: 'Aug 2019 — Jun 2025',
    description:
      'Under min skoleoplæring arbejdede jeg med flere projekter, som i dag er taget i brug og anvendes i daglig drift. Jeg havde ansvar for design, udvikling, test og løbende vedligeholdelse.',
    bullets: [
      'Udviklede Kollegie App i Flutter — i produktion hos Mercantec',
      'Byggede internt faktureringssystem i C# / WPF',
      'Udviklede GDPR-fokuseret RKV-webapplikation',
    ],
    tags: ['Flutter', 'C#', '.NET', 'WPF', 'Web', 'SQL'],
  },
  {
    type: 'uddannelse',
    title: 'Datatekniker (EUX)',
    subtitle: 'Speciale i programmering',
    org: 'Mercantec, Viborg',
    period: 'Aug 2019 — Jun 2025',
    description:
      'Erhvervsuddannelse med gymnasieniveau. Bredt fundament inden for softwareudvikling, databaser, netværk og IT-infrastruktur med fokus på praksisnær læring.',
    bullets: [],
    tags: ['JavaScript', 'TypeScript', 'C#', 'SQL', 'Flutter', 'HTML/CSS', 'Netværk'],
  },
]

export default function Experience() {
  return (
    <section
      id="erfaring"
      className="border-t border-[#D9D5CC] py-24 px-6 lg:px-12 max-w-6xl mx-auto"
    >
      {/* Section marker */}
      <div className="flex items-center gap-4 mb-16 fade-up">
        <span className="font-body text-xs tracking-widest uppercase text-[#C85C2D]">04</span>
        <div className="flex-1 h-px bg-[#D9D5CC]" />
        <span className="font-body text-xs tracking-widest uppercase text-[#5C5A54]">
          Erfaring & Uddannelse
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-24">
        {/* Left heading */}
        <div className="fade-up">
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight">
            Min <em className="not-italic text-[#C85C2D]">baggrund</em>
          </h2>
          <p className="mt-6 font-body text-sm text-[#5C5A54] leading-relaxed max-w-xs">
            Uddannelse og praktisk erfaring — de byggesten jeg bringer med ind i mit
            næste job.
          </p>
        </div>

        {/* Right — timeline */}
        <div className="relative fade-up">
          {/* Vertical rule */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-[#D9D5CC] hidden md:block" />

          <div className="space-y-12">
            {timeline.map((entry, i) => (
              <div key={i} className="md:pl-10 relative">
                {/* Timeline dot */}
                <span className="hidden md:block absolute -left-[4.5px] top-1 w-2.5 h-2.5 rounded-full border-2 border-[#C85C2D] bg-[#F5F2EC]" />

                {/* Type badge */}
                <span className="font-body text-xs tracking-widest uppercase text-[#C85C2D] mb-2 block">
                  {entry.type === 'uddannelse' ? 'Uddannelse' : 'Erhvervserfaring'}
                </span>

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                  <h3 className="font-display text-lg md:text-xl font-light text-[#1C1B18]">
                    {entry.title}
                    {entry.subtitle && (
                      <span className="font-body text-sm text-[#5C5A54] ml-2">
                        ({entry.subtitle})
                      </span>
                    )}
                  </h3>
                  <span className="font-body text-xs text-[#5C5A54] tabular-nums whitespace-nowrap">
                    {entry.period}
                  </span>
                </div>

                <p className="font-body text-sm text-[#C85C2D] mb-3">{entry.org}</p>

                <p className="font-body text-sm text-[#5C5A54] leading-relaxed">
                  {entry.description}
                </p>

                {entry.bullets.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {entry.bullets.map((b, bi) => (
                      <li key={bi} className="font-body text-sm text-[#5C5A54] flex gap-2">
                        <span className="text-[#C85C2D] shrink-0">—</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-body text-xs text-[#5C5A54] border border-[#D9D5CC] px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
