export default function Contact() {
  return (
    <section className="bg-white py-24 px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">

        <div>
          <p className="text-green-700 font-semibold uppercase tracking-widest">
            Contact
          </p>

          <h2 className="mt-4 text-5xl font-bold text-gray-900">
            Get in touch
          </h2>

          <p className="mt-6 text-gray-600 leading-8">
            Ready to begin your mental wellness journey? We'd love to hear from you.
          </p>

          <div className="mt-10 space-y-4 text-lg">
            <p>📍 Greater Noida, India</p>
            <p>📞 +91 8580524876</p>
            <p>✉️ help.yourneuronest@gmail.com</p>
          </div>
        </div>

        <form className="space-y-5 rounded-3xl bg-[#F7F8F5] p-8 shadow-lg">
          <input
            className="w-full rounded-xl border p-4"
            placeholder="Your Name"
          />

          <input
            className="w-full rounded-xl border p-4"
            placeholder="Email"
          />

          <textarea
            rows={5}
            className="w-full rounded-xl border p-4"
            placeholder="Message"
          />

          <button className="rounded-full bg-green-700 px-8 py-4 text-white font-semibold hover:bg-green-800 transition">
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
}
