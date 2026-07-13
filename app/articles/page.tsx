import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const articles = [
  {
    slug: "understanding-your-emotions",
    title: "Understanding Your Emotions: A Guide to Emotional Regulation",
    category: "Mental Health",
    readTime: "5 min read",
    desc: "Emotions are not problems to eliminate—they are messages to understand. Learn how recognizing and regulating emotions can improve your emotional well-being.",
  },
  {
    slug: "healthy-boundaries",
    title: "Why Healthy Boundaries Strengthen Relationships",
    category: "Relationships",
    readTime: "8 min read",
    desc: "Healthy boundaries are not about pushing people away. They help build stronger, more respectful relationships while preventing burnout and resentment.",
  },
];

export default function ArticlesPage() {
  return (
    <>
      <Navbar />

      <main className="pt-32 min-h-screen bg-[#F7F8F5]">
        <div className="max-w-7xl mx-auto px-8 py-20">

          <h1 className="text-6xl font-bold text-[#1F2937]">
            Articles & Resources
          </h1>

          <p className="mt-6 text-xl text-gray-600">
            Insights, guides and practical advice from NeuroNest.
          </p>

          <div className="mt-16 grid md:grid-cols-2 gap-8">

            {articles.map((article) => (
              <div
                key={article.slug}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition duration-300 border border-green-100"
              >
                <span className="inline-block rounded-full bg-green-100 text-green-700 px-4 py-1 text-sm font-semibold">
                  {article.category}
                </span>

                <p className="mt-3 text-sm uppercase tracking-wider text-gray-500">
                  {article.readTime}
                </p>

                <h2 className="mt-5 text-3xl font-bold font-serif text-[#1F2937] leading-tight">
                  {article.title}
                </h2>

                <p className="mt-5 text-[17px] leading-8 text-gray-600">
                  {article.desc}
                </p>

                <Link
                  href={`/articles/${article.slug}`}
                  className="mt-8 inline-block rounded-full border border-[#74A12E] px-6 py-3 text-[#74A12E] font-semibold transition hover:bg-[#74A12E] hover:text-white"
                >
                  Read Article →
                </Link>
              </div>
            ))}

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}