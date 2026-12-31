import { reviews } from "@/data/reviews";

export function Reviews() {
  return (
    <section id="reviews" className="bg-gum py-16 lg:py-24">
      <div className="container-page">
        <h2 className="text-4xl font-bold lg:text-5xl">What patients say</h2>
        <ul className="mt-8 grid gap-10 md:grid-cols-3 lg:mt-12">
          {reviews.map((review) => (
            <li key={review.id}>
              <figure>
                <blockquote className="font-display text-2xl leading-snug font-medium">
                  <p>“{review.quote}”</p>
                </blockquote>
                <figcaption className="mt-4">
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
