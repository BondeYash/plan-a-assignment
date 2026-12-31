import { reviews } from "@/data/reviews";

/** Each speech bubble leans a little differently and straightens when pointed at. */
const LEANS = ["md:-rotate-3", "md:rotate-2 md:mt-16", "md:-rotate-1 md:mt-6"];

export function Reviews() {
  return (
    <section id="reviews" className="overflow-hidden bg-deep py-16 text-enamel lg:py-24">
      <div className="container-page">
        <h2 className="heading-section">Word of mouth</h2>
        <ul className="mt-10 grid items-start gap-10 md:grid-cols-3 md:gap-6">
          {reviews.map((review, index) => (
            <li key={review.id} className="reveal-rise">
              <figure
                className={`transition-transform duration-500 ease-spring hover:rotate-0 ${LEANS[index % LEANS.length]}`}
              >
                <blockquote className="relative rounded-[2rem] bg-bright p-6 text-xl leading-snug font-semibold text-deep after:absolute after:top-full after:left-10 after:border-x-[0.75rem] after:border-t-[1.5rem] after:border-x-transparent after:border-t-bright">
                  <p>“{review.quote}”</p>
                </blockquote>
                <figcaption className="mt-9 pl-4">
                  <span className="font-semibold">
                    {review.name}, {review.area}
                  </span>
                  <span className="block">{review.treatment}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
