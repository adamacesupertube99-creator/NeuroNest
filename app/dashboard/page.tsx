"use client";

import {
  Calendar,
  Clock,
  CreditCard,
  User,
  Bell,
  BookOpen,
  ArrowRight,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F5] dark:bg-[#111814] transition-colors duration-500">

      {/* ---------- Header ---------- */}

      <section className="border-b border-[#d8d8d8] dark:border-[#2B332E] bg-white/70 dark:bg-[#1A221D]/70 backdrop-blur-xl sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">

          <div>
            <p className="text-[#7F9F65] font-semibold tracking-wide">
              Welcome Back 👋
            </p>

            <h1 className="text-4xl font-bold text-[#2A3128] dark:text-white mt-1">
              Your Dashboard
            </h1>

            <p className="text-[#6A7567] dark:text-gray-400 mt-2">
              Manage appointments, payments and your wellbeing.
            </p>
          </div>

          <div className="flex gap-4">

            <button className="relative p-3 rounded-2xl bg-white dark:bg-[#222B24] shadow hover:scale-105 transition">

              <Bell className="text-[#8B6B4A]" />

              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500"/>

            </button>

            <img
              src="/team/sarah.jpg"
              className="w-14 h-14 rounded-full object-cover border-4 border-[#A8C686]"
            />

          </div>

        </div>
      </section>

      <div className="max-w-7xl mx-auto px-8 py-10">

        {/* ---------- Upcoming Appointment ---------- */}

        <div className="rounded-[36px] overflow-hidden bg-gradient-to-r from-[#A8C686] via-[#B7D49B] to-[#D8E6C4] shadow-2xl p-10">

          <span className="inline-block px-4 py-2 rounded-full bg-white text-[#7F9F65] font-semibold">
            NEXT APPOINTMENT
          </span>

          <h2 className="text-4xl font-bold mt-6 text-[#2A3128]">
            Dr. Sarah Williams
          </h2>

          <p className="text-[#425240] mt-3 text-lg">
            Relationship Counselling Session
          </p>

          <div className="flex flex-wrap gap-6 mt-8">

            <div className="flex items-center gap-2">

              <Calendar className="text-[#8B6B4A]" />

              <span className="font-medium">
                Friday, 18 July
              </span>

            </div>

            <div className="flex items-center gap-2">

              <Clock className="text-[#8B6B4A]" />

              <span className="font-medium">
                6:30 PM
              </span>

            </div>

          </div>

          <div className="mt-10 flex gap-4 flex-wrap">

            <button className="rounded-full bg-[#8B6B4A] text-white px-8 py-4 font-semibold hover:scale-105 transition">

              Join Session

            </button>

            <button className="rounded-full bg-white px-8 py-4 font-semibold hover:bg-[#F6F6F6] transition">

              Reschedule

            </button>

          </div>

        </div>

        {/* ---------- Quick Actions ---------- */}

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mt-12">

          <div className="bg-white dark:bg-[#1A221D] rounded-[30px] p-7 shadow hover:-translate-y-2 transition">

            <BookOpen className="text-[#7F9F65] w-10 h-10"/>

            <h3 className="font-bold text-xl mt-5 text-[#2A3128] dark:text-white">
              Book Session
            </h3>

            <p className="mt-3 text-[#667166] dark:text-gray-400">
              Find the right psychologist and book instantly.
            </p>

          </div>

          <div className="bg-white dark:bg-[#1A221D] rounded-[30px] p-7 shadow hover:-translate-y-2 transition">

            <CreditCard className="text-[#8B6B4A] w-10 h-10"/>

            <h3 className="font-bold text-xl mt-5 text-[#2A3128] dark:text-white">
              Payments
            </h3>

            <p className="mt-3 text-[#667166] dark:text-gray-400">
              View invoices and completed payments.
            </p>

          </div>

          <div className="bg-white dark:bg-[#1A221D] rounded-[30px] p-7 shadow hover:-translate-y-2 transition">

            <User className="text-[#7F9F65] w-10 h-10"/>

            <h3 className="font-bold text-xl mt-5 text-[#2A3128] dark:text-white">
              Specialists
            </h3>

            <p className="mt-3 text-[#667166] dark:text-gray-400">
              Browse experienced psychologists.
            </p>

          </div>

          <div className="bg-white dark:bg-[#1A221D] rounded-[30px] p-7 shadow hover:-translate-y-2 transition">

            <ArrowRight className="text-[#8B6B4A] w-10 h-10"/>

            <h3 className="font-bold text-xl mt-5 text-[#2A3128] dark:text-white">
              Resources
            </h3>

            <p className="mt-3 text-[#667166] dark:text-gray-400">
              Read articles and mental wellness guides.
            </p>

          </div>

        </div>

        {/* ---------- CONTINUE IN PART 2 ---------- */}

                {/* ---------- Recent Sessions ---------- */}

        <div className="grid lg:grid-cols-3 gap-8 mt-14">

          <div className="lg:col-span-2 bg-white dark:bg-[#1A221D] rounded-[34px] shadow-lg p-8">

            <h2 className="text-2xl font-bold text-[#2A3128] dark:text-white">
              Recent Sessions
            </h2>

            <div className="space-y-6 mt-8">

              {[
                {
                  doctor: "Dr. Sarah Williams",
                  type: "Relationship Counselling",
                  date: "12 July 2026",
                },
                {
                  doctor: "Dr. Emily Carter",
                  type: "ADHD Guidance",
                  date: "5 July 2026",
                },
                {
                  doctor: "Dr. Sophia Lee",
                  type: "Learning Assessment",
                  date: "28 June 2026",
                },
              ].map((session) => (

                <div
                  key={session.date}
                  className="flex justify-between items-center bg-[#F7F9F3] dark:bg-[#222B24] rounded-3xl p-5"
                >

                  <div>

                    <h3 className="font-semibold text-[#2A3128] dark:text-white">
                      {session.doctor}
                    </h3>

                    <p className="text-[#7F9F65] mt-1">
                      {session.type}
                    </p>

                  </div>

                  <span className="text-[#8B6B4A] font-medium">
                    {session.date}
                  </span>

                </div>

              ))}

            </div>

          </div>

          {/* ---------- Notifications ---------- */}

          <div className="bg-white dark:bg-[#1A221D] rounded-[34px] shadow-lg p-8">

            <h2 className="text-2xl font-bold text-[#2A3128] dark:text-white">
              Notifications
            </h2>

            <div className="space-y-5 mt-8">

              <div className="rounded-2xl bg-[#F8FAF5] dark:bg-[#222B24] p-5">
                <h3 className="font-semibold text-[#7F9F65]">
                  Appointment Confirmed
                </h3>
                <p className="text-sm text-[#666] dark:text-gray-400 mt-2">
                  Your session with Sarah has been confirmed.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAF5] dark:bg-[#222B24] p-5">
                <h3 className="font-semibold text-[#8B6B4A]">
                  Payment Successful
                </h3>
                <p className="text-sm text-[#666] dark:text-gray-400 mt-2">
                  ₹1200 payment received.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAF5] dark:bg-[#222B24] p-5">
                <h3 className="font-semibold text-[#7F9F65]">
                  New Resource Added
                </h3>
                <p className="text-sm text-[#666] dark:text-gray-400 mt-2">
                  Managing Anxiety in College Students.
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* ---------- Payment History ---------- */}

        <div className="mt-14 bg-white dark:bg-[#1A221D] rounded-[34px] shadow-lg p-8">

          <h2 className="text-2xl font-bold text-[#2A3128] dark:text-white">
            Payment History
          </h2>

          <div className="overflow-x-auto mt-8">

            <table className="w-full">

              <thead>

                <tr className="text-left border-b border-gray-200 dark:border-[#2C332E]">

                  <th className="pb-4 text-[#8B6B4A]">Date</th>
                  <th className="pb-4 text-[#8B6B4A]">Service</th>
                  <th className="pb-4 text-[#8B6B4A]">Amount</th>
                  <th className="pb-4 text-[#8B6B4A]">Status</th>

                </tr>

              </thead>

              <tbody>

                <tr className="border-b dark:border-[#2C332E]">

                  <td className="py-5">12 Jul</td>
                  <td>Relationship Therapy</td>
                  <td>₹1200</td>
                  <td>
                    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">
                      Paid
                    </span>
                  </td>

                </tr>

                <tr className="border-b dark:border-[#2C332E]">

                  <td className="py-5">05 Jul</td>
                  <td>ADHD Guidance</td>
                  <td>₹1500</td>
                  <td>
                    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">
                      Paid
                    </span>
                  </td>

                </tr>

                <tr>

                  <td className="py-5">28 Jun</td>
                  <td>Assessment</td>
                  <td>₹2200</td>
                  <td>
                    <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm">
                      Pending
                    </span>
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </main>
  );
}