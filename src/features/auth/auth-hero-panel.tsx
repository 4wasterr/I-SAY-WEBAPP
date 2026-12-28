import { IsayLogo } from "./isay-logo";

export function AuthHeroPanel() {
  return (
    <section
      aria-label="Isay brand showcase"
      className="relative flex min-h-[280px] w-full flex-col justify-between overflow-hidden bg-[#141942] px-8 py-9 text-white sm:px-12 sm:py-11 lg:min-h-screen lg:w-1/2 lg:px-14 lg:py-12"
    >
      {/* Minimalist frosted-sphere abstract background (no tiles) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Soft ambient radial depth */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 82% 28%, rgba(79, 107, 255, 0.22) 0%, transparent 52%), radial-gradient(circle at 18% 85%, rgba(92, 108, 255, 0.2) 0%, transparent 56%)",
          }}
        />

        {/* Soft-focus cobalt orb peeking behind top-right frosted sphere */}
        <div
          className="isay-sphere-extend absolute top-[20%] -right-10 h-40 w-40 rounded-full blur-[14px]"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, #7393ff 0%, #3d63f5 58%, rgba(45, 74, 214, 0.2) 100%)",
            opacity: 0.72,
          }}
        />

        {/* Large translucent frosted-glass sphere extending toward the center seam */}
        <div
          className="isay-sphere-slow absolute -top-28 -right-28 h-[420px] w-[420px] rounded-full border border-white/[0.08] backdrop-blur-[2px]"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(164, 183, 255, 0.16) 0%, rgba(86, 112, 240, 0.08) 54%, rgba(20, 25, 66, 0.02) 100%)",
          }}
        />

        {/* Vivid small blue orb near bottom-left horizon */}
        <div
          className="isay-sphere-reverse absolute bottom-[18%] left-[12%] h-24 w-24 rounded-full blur-[10px]"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, #6d92ff 0%, #3f62f2 62%, rgba(36, 56, 180, 0.15) 100%)",
            opacity: 0.78,
          }}
        />

        {/* Bottom-left frosted translucent glass sphere */}
        <div
          className="isay-sphere-reverse absolute -bottom-36 -left-24 h-[430px] w-[430px] rounded-full border border-white/[0.07]"
          style={{
            background:
              "radial-gradient(circle at 65% 25%, rgba(154, 174, 255, 0.15) 0%, rgba(65, 88, 212, 0.07) 58%, rgba(20, 25, 66, 0.02) 100%)",
          }}
        />

        {/* Lower-right extending frosted sphere bridging into the right panel */}
        <div
          className="isay-sphere-extend absolute -right-40 -bottom-24 h-[380px] w-[380px] rounded-full border border-white/[0.08]"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, rgba(145, 168, 255, 0.14) 0%, rgba(56, 78, 198, 0.06) 60%, transparent 100%)",
          }}
        />
      </div>

      {/* Top-left Brand Mark */}
      <div className="isay-enter-1 relative z-10">
        <IsayLogo />
      </div>

      {/* Lower-left Hero Headline & Project Introduction */}
      <div className="relative z-10 mt-auto pt-16 pb-2 lg:pt-24 lg:pb-4">
        <h2 className="text-[36px] font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-[42px] lg:text-[46px]">
          <span className="isay-enter-2 block">See. Sign.</span>
          <span className="isay-enter-3 block">Understand.</span>
        </h2>

        <p className="isay-enter-4 mt-5 max-w-[430px] text-[14.5px] leading-[1.7] text-[#c7d0f4]/90 sm:text-[15px]">
          I-SAY is an IoT-assisted inclusive classroom system built for Deaf and
          mute learners — translating spoken Basic English into real-time 3D ASL
          signing while helping schools manage classroom boxes, teachers, and
          validated sign libraries in one place.
        </p>

        <div className="isay-enter-5 mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-[12px] font-medium tracking-wide text-[#9aa6db]/85">
          <span>3D ASL Classroom Display</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#6d8cff]/70" />
          <span>Two-Way Communication</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#6d8cff]/70" />
          <span>Basic English (Ages 9–13)</span>
        </div>
      </div>
    </section>
  );
}
