"use client";

import testimonials from "../data/testimonials";
import { Quote, Star } from "lucide-react";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-[#FAF9F5] dark:bg-[#111814] transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="text-[#7F9F65] font-semibold uppercase tracking-[0.25em]">
            Testimonials
          </p>

          <h2 className="mt-4 text-5xl font-bold text-[#2A3128] dark:text-white">
            Stories of Growth & Healing
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-[#5F6959] dark:text-gray-400 text-lg">
            Every journey is unique. Here are a few kind words shared by
            clients who trusted NeuroNet with their mental wellness journey.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {testimonials.map((testimonial, index) => (

            <div
              key={index}
              className="bg-white dark:bg-[#1A221D] rounded-[32px] p-8 shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >

              <Quote
                className="text-[#A8C686] mb-6"
                size={42}
              />

              <div className="flex gap-1 mb-5">

                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-[#C6A96B] text-[#C6A96B]"
                  />
                ))}

              </div>

              <p className="text-[#4E594B] dark:text-gray-300 leading-8 text-lg italic">
                "{testimonial.review}"
              </p>

              <div className="mt-8 flex items-center gap-4">

                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#A8C686] to-[#8B6B4A] flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>

                <div>

                  <h4 className="font-bold text-[#2A3128] dark:text-white">
                    {testimonial.name}
                  </h4>

                  <p className="text-[#7F9F65]">
                    {testimonial.role}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}