"use client";

import Image from "next/image";
import { useState } from "react";
import { BookOpen, Star } from "lucide-react";

interface Book {
  title: string;
  author: string;
  category: string;
  rating: number;
  status: "Reading" | "Completed" | "Plan to Read";
  cover: string;
  spineColor: string;
}

const books: Book[] = [
  {
    title: "Cries in the Drizzle",
    author: "Yu Hua",
    category: "Fiction",
    rating: 4,
    status: "Completed",
    cover: "/books/cries-in-the-drizzle.jpg",
    spineColor: "#3b5d6c",
  },
  {
    title: "Animal Farm",
    author: "George Orwell",
    category: "Satire",
    rating: 5,
    status: "Completed",
    cover: "/books/animal-farm.jpg",
    spineColor: "#7d2e28",
  },
  {
    title: "Percy Jackson and the Olympians: The Lightning Thief",
    author: "Rick Riordan",
    category: "Fantasy",
    rating: 5,
    status: "Completed",
    cover: "/books/the-lightning-thief.jpg",
    spineColor: "#1f4f7a",
  },
  {
    title: "1984",
    author: "George Orwell",
    category: "Dystopian",
    rating: 5,
    status: "Completed",
    cover: "/books/1984.jpg",
    spineColor: "#5a2626",
  },
  {
    title: "No Longer Human",
    author: "Osamu Dazai",
    category: "Fiction",
    rating: 3,
    status: "Completed",
    cover: "/books/no-longer-human.jpg",
    spineColor: "#3a3f4b",
  },
  {
    title: "Hyouka",
    author: "Honobu Yonezawa",
    category: "Mystery",
    rating: 5,
    status: "Completed",
    cover: "/books/hyouka.jpg",
    spineColor: "#2d5a7b",
  },
  {
    title: "Credit of the Fool (Hyouka Vol. 2)",
    author: "Honobu Yonezawa",
    category: "Mystery",
    rating: 0,
    status: "Reading",
    cover: "/books/credit-of-the-fool.jpg",
    spineColor: "#46634a",
  },
];

function BookCover({ book }: { book: Book }) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !book.cover) {
    return (
      <div
        className="relative aspect-[2/3] w-[124px] sm:w-[132px] rounded-[2px] overflow-hidden web2-book-frame flex flex-col justify-between p-2.5 text-white select-none transition-transform duration-150 group-hover:-translate-y-0.5"
        style={{ backgroundColor: book.spineColor }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 web2-book-spine pointer-events-none"
        />
        <div className="relative z-10 h-full border border-white/30 rounded-[1px] p-2 flex flex-col justify-between">
          <span className="text-[9px] uppercase tracking-wider text-white/80 font-semibold">
            {book.category}
          </span>
          <span className="text-[11px] font-bold font-heading leading-snug line-clamp-4">
            {book.title}
          </span>
          <span className="text-[10px] text-white/85 truncate border-t border-white/25 pt-1">
            {book.author}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[2/3] w-[124px] sm:w-[132px] rounded-[2px] overflow-hidden web2-book-frame transition-transform duration-150 group-hover:-translate-y-0.5">
      <Image
        src={book.cover}
        alt={`Cover of ${book.title} by ${book.author}`}
        fill
        sizes="132px"
        className="object-cover"
        onError={() => setHasError(true)}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 web2-book-spine pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 web2-book-sheen pointer-events-none"
      />
    </div>
  );
}

export default function Books() {
  return (
    <section id="books" className="web2-panel overflow-hidden scroll-mt-4">
      <div className="web2-panel-header px-4 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BookOpen size={14} className="text-[#008000]" aria-hidden="true" />
          <h2 className="text-[14px] font-bold font-heading text-[#133d6b]">
            Library
          </h2>
        </div>
        <span className="text-[11px] text-[#4f6275]">
          {books.length} titles cataloged
        </span>
      </div>

      <div className="px-4 py-2.5 bg-[#f7fafd] border-b border-[#dce6f0] text-[12px] text-[#4a5f75]">
        I&apos;m not a big reader, but here are some books that have influenced
        my journey.
      </div>

      <div className="p-4 bg-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {books.map((book) => {
            const clampedRating = Math.max(
              0,
              Math.min(5, Math.round(book.rating)),
            );

            const statusClasses =
              book.status === "Completed"
                ? "border-[#7dbb7d] text-[#0b5d0b] bg-[#e6f5e6]"
                : book.status === "Reading"
                  ? "border-[#7aaed9] text-[#144d80] bg-[#e4f0fb]"
                  : "border-[#b8bec6] text-[#4a525d] bg-[#f0f1f3]";

            return (
              <article
                key={book.title}
                className="group border border-[#b9cbe0] rounded-[4px] bg-white overflow-hidden flex flex-col h-full shadow-[0_1px_2px_rgba(24,48,78,0.06)] hover:border-[#008000] transition-colors"
              >
                {/* Bookshelf Cover Stage */}
                <div className="bg-gradient-to-b from-[#edf3f9] via-[#f6f9fc] to-[#e2ecf6] border-b-2 border-[#b7c7d9] py-4 px-3 flex items-center justify-center">
                  <BookCover book={book} />
                </div>

                {/* Metadata */}
                <div className="p-3 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-[3px] border ${statusClasses}`}
                    >
                      {book.status}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-[#5a7088] truncate">
                      {book.category}
                    </span>
                  </div>

                  <h3
                    title={book.title}
                    className="text-[13px] font-bold font-heading text-[#133d6b] group-hover:text-[#008000] transition-colors leading-snug line-clamp-3 mb-1"
                  >
                    {book.title}
                  </h3>
                  <p className="text-[11px] text-[#55697e] mb-3">
                    by {book.author}
                  </p>

                  <div className="mt-auto pt-2 border-t border-[#e6edf5] flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={
                        clampedRating > 0
                          ? `Rated ${clampedRating} out of 5 stars`
                          : "Not rated yet"
                      }
                    >
                      {[0, 1, 2, 3, 4].map((starIndex) => (
                        <Star
                          key={starIndex}
                          size={13}
                          aria-hidden="true"
                          fill={
                            starIndex < clampedRating ? "currentColor" : "none"
                          }
                          className={
                            starIndex < clampedRating
                              ? "text-[#e59b00]"
                              : "text-[#cfd7e0]"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-[#5c7085] font-semibold">
                      {clampedRating > 0 ? `${clampedRating}/5` : "In progress"}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
