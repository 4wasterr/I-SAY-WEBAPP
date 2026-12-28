"use client";

import { type FormEvent, useState } from "react";

export function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section
      aria-labelledby="sign-in-heading"
      className="relative flex flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-[#ffffff] via-[#f7f9ff] to-[#eef3ff] px-6 py-12 sm:px-12 lg:w-1/2"
    >
      {/* Extending minimalist frosted-sphere abstract animation on the right section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Extending sphere continuing seamlessly from the left panel seam */}
        <div
          className="isay-sphere-extend absolute top-[22%] -left-16 h-36 w-36 rounded-full blur-[8px]"
          style={{
            background:
              "radial-gradient(circle at 38% 35%, #6f96ff 0%, #3d68f7 58%, rgba(61, 104, 247, 0.12) 100%)",
            opacity: 0.72,
          }}
        />
        <div
          className="isay-sphere-slow absolute -top-28 -left-32 h-[420px] w-[420px] rounded-full border border-white/80"
          style={{
            background:
              "radial-gradient(circle at 60% 55%, rgba(255, 255, 255, 0.76) 0%, rgba(215, 227, 255, 0.45) 62%, rgba(190, 208, 255, 0.18) 100%)",
            boxShadow: "inset 0 0 40px rgba(255, 255, 255, 0.75)",
          }}
        />

        {/* Top-right vivid floating cobalt orb + overlapping translucent glass disc */}
        <div
          className="isay-sphere-reverse absolute top-[18%] right-[8%] h-28 w-28 rounded-full blur-[6px]"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, #7298ff 0%, #3b67f6 62%, rgba(59, 103, 246, 0.18) 100%)",
            opacity: 0.76,
          }}
        />
        <div
          className="isay-sphere-slow absolute -top-24 -right-20 h-[340px] w-[340px] rounded-full border border-white/85"
          style={{
            background:
              "radial-gradient(circle at 35% 65%, rgba(255, 255, 255, 0.78) 0%, rgba(214, 227, 255, 0.44) 64%, rgba(185, 206, 255, 0.16) 100%)",
            boxShadow: "inset 0 0 36px rgba(255, 255, 255, 0.8)",
          }}
        />

        {/* Small accent cobalt orb drifting softly in lower-left/mid */}
        <div
          className="isay-sphere-extend absolute bottom-[22%] left-[9%] h-14 w-14 rounded-full blur-[3px]"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, #789eff 0%, #446ef7 65%, rgba(68, 110, 247, 0.25) 100%)",
            opacity: 0.82,
          }}
        />

        {/* Large airy bottom-right frosted sphere */}
        <div
          className="isay-sphere-reverse absolute -right-24 -bottom-32 h-[420px] w-[420px] rounded-full border border-white/85"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.8) 0%, rgba(212, 226, 255, 0.46) 62%, rgba(180, 203, 255, 0.18) 100%)",
            boxShadow: "inset 0 0 42px rgba(255, 255, 255, 0.8)",
          }}
        />
      </div>

      {/* Minimalist elevated frosted card under the Sign In credentials */}
      <div className="relative z-10 w-full max-w-[396px] rounded-2xl border border-[#e3e8f6]/90 bg-white/88 p-8 shadow-[0_20px_50px_-24px_rgba(20,25,66,0.16)] backdrop-blur-xl sm:p-9">
        <header>
          <h1
            id="sign-in-heading"
            className="text-[26px] font-bold tracking-[-0.02em] text-[#141942]"
          >
            Sign in
          </h1>
          <p className="mt-1.5 text-[13px] text-[#6b7280]">
            Administrator access for your school
          </p>
        </header>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-[12px] font-medium text-[#6b7280]"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              spellCheck={false}
              enterKeyHint="next"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@school.edu.ph"
              className="h-11 w-full rounded-md border border-[#d1d5db] bg-white px-3.5 text-[13.5px] text-[#111827] placeholder:text-[#6b7280] outline-none transition-colors focus:border-[#4c53e0] focus:ring-2 focus:ring-[#4c53e0]/20"
            />
          </div>

          <div>
            <label
              htmlFor="current-password"
              className="mb-1.5 block text-[12px] font-medium text-[#6b7280]"
            >
              Password
            </label>
            <input
              id="current-password"
              name="password"
              type="password"
              autoComplete="current-password"
              enterKeyHint="done"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="h-11 w-full rounded-md border border-[#d1d5db] bg-white px-3.5 text-[13.5px] text-[#111827] placeholder:text-[#6b7280] outline-none transition-colors focus:border-[#4c53e0] focus:ring-2 focus:ring-[#4c53e0]/20"
            />
          </div>

          <div className="space-y-3 pt-1">
            <button
              type="submit"
              className="h-11 w-full cursor-pointer rounded-md bg-gradient-to-b from-[#5c63ee] to-[#464dd6] text-[13.5px] font-semibold text-white shadow-[0_2px_6px_rgba(70,77,214,0.35)] transition-[filter,transform] hover:brightness-105 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c53e0]"
            >
              Sign in
            </button>

            <button
              type="button"
              className="flex h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-md border border-[#d1d5db] bg-white px-4 text-[13.5px] font-medium text-[#1f2937] transition-colors hover:bg-[#f9fafb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c53e0]"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.46a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.55-5.15 3.55-8.65Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.87-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.28v3.1A12 12 0 0 0 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.29A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.37-2.29v-3.1H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l3.99-3.1Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l3.99 3.1C6.22 6.86 8.87 4.75 12 4.75Z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>
          </div>
        </form>

        <div className="mt-4">
          <a
            href="#forgot-password"
            className="text-[12.5px] font-semibold text-[#464dd6] transition-colors hover:text-[#373ec0] hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c53e0]"
          >
            Forgot password?
          </a>
        </div>
      </div>
    </section>
  );
}
