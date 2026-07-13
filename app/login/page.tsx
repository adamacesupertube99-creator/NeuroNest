"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#FAF9F5] dark:bg-[#111814] px-6">
      <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#1A221D] shadow-2xl p-10">

        <h1 className="text-4xl font-bold text-center text-[#2A3128] dark:text-white">
          Your NeuroNest
        </h1>

        <p className="text-center mt-4 text-[#5E6559] dark:text-gray-300">
          Welcome back.
        </p>

        <button
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
className="mt-8 w-full rounded-2xl bg-[#8B6B4A] hover:bg-[#76583D] py-4 font-semibold text-white transition-all"    >
          Continue with Google
        </button>

        <p className="mt-6 text-center text-sm text-gray-500">
          Secure • Confidential • Trusted
        </p>

      </div>
    </main>
  );
}