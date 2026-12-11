export default function Navbar() {
  return (
    <header>
      {/* Classic Matte-Satin Masthead */}
      <div className="masthead-bar px-5 sm:px-7 py-5 text-white">
        <h1 className="text-[24px] sm:text-[26px] font-bold font-heading leading-tight">
          Raka Ryandra Guntara
        </h1>
        <p className="text-[12px] text-[#d5e4f2] mt-0.5">Fullstack Engineer</p>
      </div>

      {/* Horizontal Navigation Strip */}
      <div className="bg-[#f3f2ec] border-b border-[#d5d2c7] px-5 sm:px-7 py-2 text-[12px] flex flex-wrap items-center justify-between gap-2">
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-4"
        >
          <a
            href="#top"
            className="font-bold text-[#1a4e8a] hover:text-[#006600] hover:underline"
          >
            Home
          </a>
          <a
            href="#projects"
            className="font-bold text-[#1a4e8a] hover:text-[#006600] hover:underline"
          >
            Experience
          </a>
          <a
            href="#books"
            className="font-bold text-[#1a4e8a] hover:text-[#006600] hover:underline"
          >
            Library
          </a>
        </nav>

        <div className="flex items-center gap-2 text-[11px] text-[#7a776d]">
          <a
            href="#"
            aria-label="GitHub profile"
            className="text-[#1a4e8a] hover:text-[#006600] underline"
          >
            GitHub
          </a>
          <span aria-hidden="true">&middot;</span>
          <a
            href="#"
            aria-label="LinkedIn profile"
            className="text-[#1a4e8a] hover:text-[#006600] underline"
          >
            LinkedIn
          </a>
          <span aria-hidden="true">&middot;</span>
          <a
            href="mailto:your@email.com"
            aria-label="Send email"
            className="text-[#1a4e8a] hover:text-[#006600] underline"
          >
            Email
          </a>
        </div>
      </div>
    </header>
  );
}
