import Link from "next/link";

const articles = [
  {
    category: "Emotional Well-being",
    title: "Understanding Your Emotions",
    description:
      "Learn how emotions influence our thoughts, behaviour, and relationships, and discover healthy ways to understand and regulate them.",
    href: "/articles/understanding-your-emotions",
  },
  {
    category: "Relationships",
    title: "Healthy Boundaries",
    description:
      "Explore why healthy boundaries are essential for strong relationships, self-respect, and emotional well-being.",
    href: "/articles/healthy-boundaries",
  },
  {
    category: "Coming Soon",
    title: "More Expert Articles",
    description:
      "Our specialists are preparing more evidence-based articles on mental health, parenting, relationships, and personal growth.",
    href: "/articles",
  },
];

export default function Articles() {
  return (
    <section className="bg-white py-24 px-8">
      <div className="max-w-7xl mx-auto">

        <div className="text-center">

          <span className="text-[#5E8126] font-semibold uppercase tracking-widest">
            Insights
          </span>

          <h2 className="mt-4 text-5xl font-black text-[#1F2937]">
            Latest Articles
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-lg leading-8 text-[#4B5563]">
            Thoughtful articles and practical mental health guidance written by our psychologists.
          </p>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {articles.map((article) => (

            <div
              key={article.title}
              className="overflow-hidden rounded-3xl border border-[#D7E7B6] bg-[#F7F8F5] transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="flex h-56 items-center justify-center bg-gradient-to-br from-[#CFE8A9] to-[#EEF7E3] text-6xl">
                📖
              </div>

              <div className="p-8">

                <p className="text-sm font-semibold uppercase tracking-wide text-[#5E8126]">
                  {article.category}
                </p>

                <h3 className="mt-3 text-2xl font-bold text-[#1F2937]">
                  {article.title}
                </h3>

                <p className="mt-4 leading-7 text-[#4B5563]">
                  {article.description}
                </p>

                <Link
                  href={article.href}
                  className="mt-8 inline-block font-semibold text-[#74A12E] transition hover:underline"
                >
                  Read More →
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}