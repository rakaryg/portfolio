"use client";

import Image from "next/image";
import { useState } from "react";
import { books, type Book } from "@/data/books";

function BookCover({ book, sizeClass }: { book: Book; sizeClass: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !book.cover) {
    return (
      <div
        className={`relative aspect-[2/3] ${sizeClass} overflow-hidden book-cover-shadow flex flex-col justify-between p-2 text-white select-none`}
        style={{ backgroundColor: book.spineColor }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 book-spine-crease pointer-events-none"
        />
        <div className="relative z-10 h-full border border-white/30 p-1.5 flex flex-col justify-between">
          <span className="text-[8px] uppercase tracking-wider text-white/80">
            {book.category}
          </span>
          <span className="text-[11px] font-bold font-heading leading-snug line-clamp-4">
            {book.title}
          </span>
          <span className="text-[9px] text-white/85 truncate border-t border-white/25 pt-1">
            {book.author}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[2/3] ${sizeClass} overflow-hidden book-cover-shadow`}
    >
      <Image
        src={book.cover}
        alt={`Cover of ${book.title} by ${book.author}`}
        fill
        sizes="120px"
        className="object-cover"
        onError={() => setHasError(true)}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 book-spine-crease pointer-events-none"
      />
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  const clamped = Math.max(0, Math.min(5, Math.round(rating)));

  return (
    <span
      className="inline-flex items-center tracking-tight text-[13px] leading-none select-none"
      aria-label={
        clamped > 0 ? `Rated ${clamped} out of 5 stars` : "Not rated yet"
      }
      title={clamped > 0 ? `${clamped} / 5` : "On going"}
    >
      {[0, 1, 2, 3, 4].map((index) => (
        <span
          key={index}
          aria-hidden="true"
          className={index < clamped ? "text-[#d98200]" : "text-[#d5d2c7]"}
        >
          &#9733;
        </span>
      ))}
    </span>
  );
}

export default function Books() {
  const readingBooks = books.filter((book) => book.status === "Reading");
  const finishedBooks = books.filter((book) => book.status !== "Reading");

  return (
    <section id="books" className="scroll-mt-4">
      <h2 className="font-heading text-[18px] font-bold text-[#222222] border-b border-[#dcd9cf] pb-1.5 mb-2">
        Library
      </h2>

      <p className="text-[12px] italic text-[#5c5a52] mb-4">
        I&apos;m not a big reader, but here are some books that have influenced
        my journey.
      </p>

      {/* Currently Reading Note Box */}
      {readingBooks.length > 0 && (
        <div className="space-y-3 mb-6">
          {readingBooks.map((book) => (
            <article
              key={book.title}
              className="bg-[#fdfae8] border border-[#dfd7ae] p-3.5 flex flex-col sm:flex-row gap-4 items-start"
            >
              <BookCover book={book} sizeClass="w-[78px] shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#7c6216] mb-1">
                  Currently Reading
                </div>
                <h3 className="font-heading text-[15px] font-bold text-[#222222] leading-snug">
                  {book.title}
                </h3>
                <p className="text-[12px] text-[#5c5a52] mt-0.5">
                  by {book.author}
                </p>
                <p className="text-[11px] text-[#6d695b] mt-2">
                  {book.category} &middot; On going
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Finished Reading Grid (3x2) */}
      {finishedBooks.length > 0 && (
        <div>
          <h3 className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#5c5a52] border-b border-dotted border-[#d6d3c9] pb-1 mb-4">
            Finished Reading
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-6">
            {finishedBooks.map((book) => (
              <article key={book.title} className="flex flex-col items-start">
                <BookCover book={book} sizeClass="w-[106px] sm:w-[114px] mb-2.5" />
                <h4
                  title={book.title}
                  className="font-heading text-[13px] font-bold text-[#222222] leading-snug line-clamp-2"
                >
                  {book.title}
                </h4>
                <p className="text-[11px] text-[#5c5a52] mt-0.5">
                  {book.author}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <StarRating rating={book.rating} />
                  <span className="text-[10px] text-[#737066]">
                    {book.category}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
