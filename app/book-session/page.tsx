"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function BookSessionPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          service,
          message,
        }),
      });

      if (res.ok) {
        setName("");
        setEmail("");
        setPhone("");
        setService("");
        setMessage("");

        setShowSuccess(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to send request.");
    }

    setLoading(false);
  }

  return (
    <>
      <Navbar />

      <main className="pt-32 min-h-screen bg-[#DCECC5]">
        <div className="max-w-5xl mx-auto px-8 py-20">
          <h1 className="text-6xl font-bold text-[#1F2937]">
            Book a Session
          </h1>

          <p className="mt-6 text-xl text-[#4B5563] leading-relaxed">
            Fill out the form below and we'll get in touch with you shortly.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-16 bg-white rounded-3xl shadow-2xl border border-green-100 p-10 space-y-6"
          >
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-xl p-4 text-black placeholder:text-gray-500"
              placeholder="Full Name"
              required
            />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-xl p-4 text-black placeholder:text-gray-500"
              placeholder="Email"
              required
            />

            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border rounded-xl p-4 text-black placeholder:text-gray-500"
              placeholder="Phone Number"
              required
            />

            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full border rounded-xl p-4 text-black"
              required
            >
              <option value="">Select Service</option>
              <option>Individual Therapy</option>
              <option>Couples Counselling</option>
              <option>Child Therapy</option>
              <option>Assessment</option>
            </select>

            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border rounded-xl p-4 text-black placeholder:text-gray-500"
              placeholder="Tell us a little about what brings you here..."
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-green-700 px-8 py-4 text-white font-semibold hover:bg-green-800 transition disabled:opacity-50"
            >
              {loading ? "Sending..." : "Request Appointment"}
            </button>
          </form>
        </div>
      </main>

      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-[90%] max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">

            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#74A12E]/15">
              <span className="text-5xl text-[#74A12E]">✓</span>
            </div>

            <h2 className="text-3xl font-bold text-gray-900">
              Appointment Request Received!
            </h2>

            <p className="mt-5 text-gray-600 leading-relaxed">
              Thank you for choosing <span className="font-semibold">NeuroNest</span>.
              <br /><br />
              Your appointment request has been received successfully.
              Our team will contact you within <span className="font-semibold">24 hours</span> via phone or email.
            </p>

            <button
              onClick={() => {
  setShowSuccess(false);
  router.push("/");
}}

              className="mt-8 w-full rounded-full bg-[#74A12E] py-4 text-lg font-semibold text-white transition hover:brightness-110"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}