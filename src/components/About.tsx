import Image from 'next/image'

export default function About() {
  return (
    <section id="om-mig" className="border-t border-[#D9D5CC] py-24 px-6 lg:px-12 max-w-6xl mx-auto">
      {/* Section marker */}
      <div className="flex items-center gap-4 mb-16 fade-up">
        <span className="font-body text-xs tracking-widest uppercase text-[#C85C2D]">01</span>
        <div className="flex-1 h-px bg-[#D9D5CC]" />
        <span className="font-body text-xs tracking-widest uppercase text-[#5C5A54]">Om mig</span>
      </div>

      {/* Asymmetric two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-24">
        {/* Left — photo */}
        <div className="fade-up">
          <div className="aspect-[3/4] relative bg-[#E8E4DC] overflow-hidden rounded-xl">
            {/* Place your photo at public/profile.jpg */}
            <Image
              src="/profile.jpeg"
              alt="Alexander Bang, fullstack-udvikler"
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 33vw"
              priority
            />
          </div>
          <p className="mt-3 font-body text-xs text-[#5C5A54] tracking-wide">
              Galla 2024 — Viborg, Danmark
          </p>
        </div>

        {/* Right — bio text */}
        <div className="fade-up">
          <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-light leading-tight mb-8">
            Kode, nysgerrighed
            <br />
            <em className="not-italic text-[#C85C2D]">og detaljen</em>
          </h2>

          <div className="space-y-5 font-body text-base text-[#5C5A54] leading-relaxed max-w-xl">
            <p>
              Jeg er 24 år og har afsluttet min uddannelse som{' '}
              <strong className="text-[#1C1B18] font-medium">
                datatekniker (EUX) med speciale i programmering
              </strong>{' '}
              fra Mercantec i Viborg. Uddannelsen er erhvervsuddannelse med gymnasieniveau
              og kombinerer praktisk softwareudvikling med teori inden for databaser,
              netværk og IT-infrastruktur.
            </p>
            <p>
              Det der driver mig er at tage en opgave hele vejen fra idé til færdigt
              produkt. Jeg er lige så komfortabel med at sætte et nyt system op fra
              bunden som jeg er med at sætte mig ind i eksisterende kode og bygge videre
              på det der allerede er der. Jeg arbejder med hele stacken — frontend,
              backend, databaser og mobiludvikling.
            </p>
            <p>
              Jeg fungerer godt både selvstændigt og som del af et team. Jeg sætter pris
              på faglig sparring og bidrager gerne med det jeg ved, når andre sidder fast.
              Jeg søger en stilling, hvor jeg kan vokse fagligt og levere løsninger der
              rent faktisk bruges i hverdagen.
            </p>
          </div>

          {/* Quick facts */}
          <dl className="mt-10 grid grid-cols-2 gap-y-5 gap-x-8 font-body text-sm border-t border-[#D9D5CC] pt-8">
            {[
              ['Uddannelse', 'Datatekniker EUX, spec. i programmering'],
              ['Bopæl', 'Ans, nær Silkeborg'],
              ['Tilgængelighed', 'Hurtigst muligt'],
              ['Arbejdsform', 'Fuldtid — web & app'],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs tracking-widest uppercase text-[#5C5A54] mb-1">{label}</dt>
                <dd className="text-[#1C1B18]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
