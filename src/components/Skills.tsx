const groups = [
  {
    category: 'Frontend',
    items: [
      { name: 'HTML5 & CSS', level: 'Professionel' },
      { name: 'JavaScript', level: 'Professionel' },
      { name: 'TypeScript', level: 'Avanceret' },
      { name: 'React', level: 'Avanceret' },
      { name: 'Vue.js', level: 'Intermediær' },
      { name: 'Tailwind CSS', level: 'Professionel' },
      { name: 'Bootstrap', level: 'Avanceret' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'PHP / Laravel', level: 'Professionel' },
      { name: 'Node.js / Express.js', level: 'Avanceret' },
      { name: 'C# / .NET Core', level: 'Avanceret' },
      { name: 'Python', level: 'Intermediær' },
      { name: 'C++', level: 'Intermediær' },
    ],
  },
  {
    category: 'Databaser',
    items: [
      { name: 'MySQL / MariaDB', level: 'Avanceret' },
      { name: 'PostgreSQL', level: 'Avanceret' },
      { name: 'MongoDB', level: 'Intermediær' },
      { name: 'Firebase', level: 'Intermediær' },
    ],
  },
  {
    category: 'App-udvikling',
    items: [
      { name: 'Flutter (Dart)', level: 'Avanceret' },
      { name: 'React Native', level: 'Intermediær' },
      { name: 'Swift', level: 'Basis' },
      { name: 'Kotlin', level: 'Basis' },
    ],
  },
]

const levelDot: Record<string, number> = {
  Basis: 1,
  Intermediær: 2,
  Avanceret: 3,
  Professionel: 4,
}

export default function Skills() {
  return (
    <section
      id="kompetencer"
      className="border-t border-[#D9D5CC] py-24 px-6 lg:px-12 max-w-6xl mx-auto"
    >
      {/* Section marker */}
      <div className="flex items-center gap-4 mb-16 fade-up">
        <span className="font-body text-xs tracking-widest uppercase text-[#C85C2D]">02</span>
        <div className="flex-1 h-px bg-[#D9D5CC]" />
        <span className="font-body text-xs tracking-widest uppercase text-[#5C5A54]">
          Kompetencer
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-24">
        {/* Left — heading */}
        <div className="fade-up">
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight">
            Tech
            <br />
            <em className="not-italic text-[#C85C2D]">stack</em>
          </h2>
          <p className="mt-6 font-body text-sm text-[#5C5A54] leading-relaxed max-w-xs">
            En oversigt over de teknologier og værktøjer, jeg arbejder med — fra
            web og backend til mobiludvikling.
          </p>
        </div>

        {/* Right — grouped skill lists in two columns on wider screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12 fade-up">
          {groups.map((group) => (
            <div key={group.category}>
              <h3 className="font-body text-xs tracking-widest uppercase text-[#5C5A54] mb-5 pb-3 border-b border-[#D9D5CC]">
                {group.category}
              </h3>
              <ul className="space-y-3">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between font-body text-sm"
                  >
                    <span className="text-[#1C1B18]">{skill.name}</span>
                    <span className="flex items-center gap-2">
                      <span className="text-xs text-[#5C5A54] hidden sm:inline">{skill.level}</span>
                      {/* Dot indicators */}
                      <span className="flex gap-1">
                        {[1, 2, 3, 4].map((n) => (
                          <span
                            key={n}
                            className={`w-1.5 h-1.5 rounded-full ${
                              n <= levelDot[skill.level]
                                ? 'bg-[#C85C2D]'
                                : 'bg-[#D9D5CC]'
                            }`}
                          />
                        ))}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
