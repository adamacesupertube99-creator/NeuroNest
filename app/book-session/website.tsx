import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function BookSessionPage() {
  return (
    <>
      <Navbar />

      <main className="pt-32 min-h-screen bg-[#F7F8F5]">
        <div className="max-w-5xl mx-auto px-8 py-20">

          <h1 className="text-6xl font-bold">
            Book a Session
          </h1>

          <p className="mt-6 text-xl text-gray-600">
            Fill out the form below and we'll get in touch with you shortly.
          </p>

          <form className="mt-16 bg-white rounded-3xl shadow p-10 space-y-6">

            <input
              className="w-full border rounded-xl p-4"
              placeholder="Full Name"
            />

            <input
              className="w-full border rounded-xl p-4"
              placeholder="Email"
            />

            <input
              className="w-full border rounded-xl p-4"
              placeholder="Phone Number"
            />

            <select className="w-full border rounded-xl p-4">
              <option>Select Service</option>
              <option>Individual Therapy</option>
              <option>Couples Counselling</option>
              <option>Child Therapy</option>
              <option>Assessment</option>
            </select>

            <textarea
              rows={5}
              className="w-full border rounded-xl p-4"
              placeholder="Tell us a little about what brings you here..."
            />

            <button className="rounded-full bg-green-700 px-8 py-4 text-white font-semibold hover:bg-green-800 transition">
              Request Appointment
            </button>

          </form>

        </div>
      </main>

      <Footer />
    </>
  );
}
