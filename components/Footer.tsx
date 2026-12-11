export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#edf2f7] to-[#dce5ef] border-t border-[#b4c5d8] px-4 sm:px-6 py-3 text-[11px] text-[#4b5d70]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p>
          &copy; {new Date().getFullYear()} Raka Ryandra Guntara. All rights
          reserved.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <span>Built with Next.js &amp; Tailwind CSS</span>
          <span className="text-[#a5b7ca]" aria-hidden="true">
            |
          </span>
          <a
            href="#top"
            className="text-[#0b5394] hover:text-[#008000] hover:underline font-semibold"
          >
            Back to top &#9650;
          </a>
        </div>
      </div>
    </footer>
  );
}
