export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#D9D5CC] py-12 px-6 lg:px-12 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        {/* Left — wordmark and tagline */}
        <div>
          <p className="font-display text-xl font-light text-[#1C1B18]">Alexander Bang</p>
          <p className="mt-1 font-body text-xs text-[#5C5A54] tracking-wide">
            Fullstack-udvikler — åben for nye muligheder
          </p>
        </div>

        {/* Center — social links */}
        <div className="flex gap-6">
          <a
            href="https://github.com/alexanderbang01"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs tracking-widest uppercase text-[#5C5A54] hover:text-[#C85C2D] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/alexanderbang01"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs tracking-widest uppercase text-[#5C5A54] hover:text-[#C85C2D] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:alexanderbang22@gmail.com"
            className="font-body text-xs tracking-widest uppercase text-[#5C5A54] hover:text-[#C85C2D] transition-colors"
          >
            Email
          </a>
        </div>

        {/* Right — meta */}
        <div className="text-right">
          <p className="font-body text-xs text-[#5C5A54]">
            © {year} Alexander Bang
          </p>
          <p className="mt-1 font-body text-xs text-[#B8B4AD]">
            Bygget med Next.js, Tailwind CSS & TypeScript
          </p>
        </div>
      </div>
    </footer>
  )
}
