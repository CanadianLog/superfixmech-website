import { homestars } from "@/lib/homestars";

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={16} height={16} viewBox="0 0 24 24" aria-hidden className={i <= Math.round(value) ? "text-[#f4b400]" : "text-[#e5dcc4]"} fill="currentColor">
          <path d="M12 17.3l-6.2 3.7 1.6-7-5.4-4.7 7.1-.6L12 2l2.8 6.7 7.1.6-5.4 4.7 1.6 7z" />
        </svg>
      ))}
    </span>
  );
}

const dateFormat = new Intl.DateTimeFormat("en-CA", { month: "short", year: "numeric", timeZone: "UTC" });

/** HomeStars score and hand-picked reviews, shown under the live Google reviews. */
export function HomestarsReviews() {
  return (
    <div className="mx-auto mt-12 max-w-5xl md:mt-16">
      <div className="mb-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
        <span className="rounded-full bg-[#261230] px-3 py-1 text-sm font-bold tracking-wide text-white">HomeStars</span>
        <span className="text-3xl font-extrabold text-[#3b2b0f]">{homestars.rating.toFixed(1)}</span>
        <Stars value={homestars.rating} />
        <a href={homestars.reviewsUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-[#7e6b45] underline-offset-2 hover:underline">
          {homestars.reviewCount} reviews on HomeStars
        </a>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {homestars.reviews.map((r, index) => (
          <article
            key={`${r.date}-${r.text.slice(0, 24)}`}
            // Phones show the first three; the rest appear from tablet width up.
            className={`${index >= 3 ? "hidden md:flex" : "flex"} h-full flex-col rounded-2xl border border-[#f1dfab] bg-white p-5 shadow-[0_10px_30px_-22px_rgba(74,52,12,0.5)]`}
          >
            <header className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f4c542] font-bold text-[#2f2512]">
                {r.author.slice(0, 1)}
              </span>
              <div className="min-w-0">
                <span className="block truncate font-bold text-[#2f2512]">
                  {r.author}
                  {r.location ? <span className="font-normal text-[#7e6b45]">, {r.location}</span> : null}
                </span>
                <span className="text-xs text-[#7a5d1f]">
                  {r.job} · {dateFormat.format(new Date(r.date))}
                </span>
              </div>
            </header>
            <div className="mt-3">
              <Stars value={r.rating} />
            </div>
            <p className="mt-2 text-sm leading-6 text-[#5f4714]">{r.text}</p>
          </article>
        ))}
      </div>
      <div className="mt-6 flex justify-center">
        <a
          href={homestars.reviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-full border border-[#e0c06a] bg-white px-6 py-3 text-sm font-bold text-[#2f2512] transition hover:bg-[#fff2c9]"
        >
          Read all reviews on HomeStars
        </a>
      </div>
    </div>
  );
}
