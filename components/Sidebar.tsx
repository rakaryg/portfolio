import { books } from "@/data/books";
import { experience } from "@/data/experience";

export default function Sidebar() {
  const finishedCount = books.filter((b) => b.status === "Completed").length;
  const readingCount = books.filter((b) => b.status === "Reading").length;
  const topRated = books.filter((b) => b.rating >= 5);

  return (
    <aside
      aria-label="Sidebar"
      className="bg-[#faf9f5] border-t md:border-t-0 md:border-l border-[#e0ddd4] p-5 space-y-6 text-[12px] text-[#3a3832]"
    >
      {/* Profile */}
      <div>
        <h2 className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#4a4840] border-b border-[#dcd9cf] pb-1 mb-2.5">
          Profile
        </h2>
        <p className="font-bold text-[#1f6b1f] mb-1">Fullstack Engineer</p>
        <p className="text-[11px] text-[#5c5a52] leading-relaxed">
          Working across {experience.length} stacks:{" "}
          {experience.map((item) => item.title).join(", ")}.
        </p>
        <p className="text-[11px] text-[#5c5a52] mt-2">
          Bookshelf:{" "}
          <strong className="text-[#222222]">{finishedCount} finished</strong>
          {readingCount > 0 ? `, ${readingCount} reading` : ""}.
        </p>
      </div>

      {/* 5-Star Picks */}
      {topRated.length > 0 && (
        <div>
          <h2 className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#4a4840] border-b border-[#dcd9cf] pb-1 mb-2.5">
            5-Star Picks
          </h2>
          <ul className="space-y-2">
            {topRated.map((book) => (
              <li key={book.title} className="leading-snug">
                <div className="font-semibold text-[#222222]">{book.title}</div>
                <div className="text-[11px] text-[#6b685f]">{book.author}</div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Elsewhere */}
      <div>
        <h2 className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#4a4840] border-b border-[#dcd9cf] pb-1 mb-2.5">
          Elsewhere
        </h2>
        <ul className="space-y-1.5 text-[12px]">
          <li className="flex items-baseline gap-2">
            <span aria-hidden="true" className="text-[#9b988e] text-[10px]">
              &#9642;
            </span>
            <a
              href="#"
              aria-label="GitHub profile"
              className="text-[#1a4e8a] hover:text-[#006600] underline"
            >
              GitHub
            </a>
          </li>
          <li className="flex items-baseline gap-2">
            <span aria-hidden="true" className="text-[#9b988e] text-[10px]">
              &#9642;
            </span>
            <a
              href="#"
              aria-label="LinkedIn profile"
              className="text-[#1a4e8a] hover:text-[#006600] underline"
            >
              LinkedIn
            </a>
          </li>
          <li className="flex items-baseline gap-2">
            <span aria-hidden="true" className="text-[#9b988e] text-[10px]">
              &#9642;
            </span>
            <a
              href="mailto:your@email.com"
              aria-label="Send email"
              className="text-[#1a4e8a] hover:text-[#006600] underline"
            >
              Email
            </a>
          </li>
        </ul>
      </div>

      {/* Colophon */}
      <div className="pt-3 border-t border-dotted border-[#d5d2c7] text-[11px] text-[#737066]">
        Set in Georgia &amp; Verdana.
      </div>
    </aside>
  );
}
