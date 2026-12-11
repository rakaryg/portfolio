export default function Footer() {
  return (
    <footer className="bg-[#f3f2ec] border-t border-[#d5d2c7] px-5 sm:px-7 py-3 text-[11px] text-[#5c5a52]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p>&copy; {new Date().getFullYear()} Raka Ryandra Guntara.</p>
        <a
          href="#top"
          className="text-[#1a4e8a] hover:text-[#006600] underline"
        >
          Top &#9650;
        </a>
      </div>
    </footer>
  );
}
