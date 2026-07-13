export default function Articles() {
  return (
    <section className="bg-white py-24 px-8">
      <div className="max-w-7xl mx-auto">

        <div className="text-center">
          <span className="text-green-700 font-semibold uppercase tracking-widest">
            Insights
          </span>

          <h2 className="mt-4 text-5xl font-bold text-gray-900">
            Latest Articles
          </h2>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto">
            Thoughtful articles and practical mental health guidance written by our psychologists.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {[1,2,3].map((item) => (
            <div
              key={item}
              className="overflow-hidden rounded-3xl border border-gray-200 bg-[#F7F8F5] hover:shadow-xl transition"
            >
              <div className="h-56 bg-gradient-to-br from-green-200 to-green-50 flex items-center justify-center text-6xl">
                📖
              </div>

              <div className="p-8">

                <p className="text-sm text-green-700 font-semibold">
                  Mental Wellness
                </p>

                <h3 className="mt-3 text-2xl font-semibold">
                  Article Title
                </h3>

                <p className="mt-4 text-gray-600">
                  Replace this with one of your mom's articles later.
                </p>

                <button className="mt-8 font-semibold text-green-700 hover:underline">
                  Read More →
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
