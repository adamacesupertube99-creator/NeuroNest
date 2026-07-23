"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Globe, MapPin, Shield } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/Hero.jpg')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Green Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#2F4F16]/40 via-[#2F4F16]/15 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 py-28 sm:px-8 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="max-w-3xl rounded-[34px] border border-white/20 bg-white/12 p-7 shadow-2xl backdrop-blur-xl sm:p-10 lg:p-14"
        >

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.15,
              duration: 0.7,
              ease: "easeOut",
            }}
            className="text-4xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-5xl lg:text-7xl"
          >
            Trusted Mental
            <br />
            Wellness Centre
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3,
              duration: 0.7,
              ease: "easeOut",
            }}
            className="mt-5 text-xl font-semibold text-[#DDECC2] sm:text-2xl lg:text-3xl"
          >
            Greater Noida • Online Consultations Worldwide
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.45,
              duration: 0.7,
              ease: "easeOut",
            }}
            className="mt-8 max-w-2xl text-base leading-8 text-white/90 sm:text-lg"
          >
            NeuroNest provides evidence-based psychological care for
            individuals, couples, children and families. Whether you're
            visiting us in Greater Noida or connecting online from anywhere
            in the world, compassionate professional support is always
            within reach.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.6,
              duration: 0.7,
              ease: "easeOut",
            }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >

            <Link
              href="/book-session"
              className="rounded-full bg-[#74A12E] px-8 py-4 text-center font-semibold text-white transition hover:bg-[#628B24]"
            >
              Book a Session
            </Link>

            <Link
              href="/specialists"
              className="rounded-full border border-white/30 bg-white/10 px-8 py-4 text-center font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              Meet Our Specialists
            </Link>

          </motion.div>
                    <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.75,
              duration: 0.7,
              ease: "easeOut",
            }}
            className="mt-12 flex flex-wrap gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl"
          >

            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-[#9ED84E]" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Greater Noida
                </p>
                <p className="text-xs text-white/70">
                  In-person consultations
                </p>
              </div>
            </div>

            <div className="hidden h-10 w-px bg-white/20 sm:block" />

            <div className="flex items-center gap-3">
              <Globe className="h-5 w-5 text-[#9ED84E]" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Worldwide
                </p>
                <p className="text-xs text-white/70">
                  Online therapy available
                </p>
              </div>
            </div>

            <div className="hidden h-10 w-px bg-white/20 sm:block" />

            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-[#9ED84E]" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Confidential
                </p>
                <p className="text-xs text-white/70">
                  Safe & client-centred care
                </p>
              </div>
            </div>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}
