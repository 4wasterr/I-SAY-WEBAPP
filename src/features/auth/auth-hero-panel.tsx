import { BookOpen, Monitor, ShieldCheck } from "lucide-react";
import { IsayLogo } from "./isay-logo";

const HERO_FEATURES = [
  {
    icon: Monitor,
    title: "Monitor Classroom Boxes",
    description:
      "Track connected I-SAY devices across rooms and check live box status in real time.",
  },
  {
    icon: BookOpen,
    title: "Manage Sign Library",
    description:
      "Organize Basic English signs, custom aliases, and Deaf signer clip reviews.",
  },
  {
    icon: ShieldCheck,
    title: "Coordinate Teachers & Logs",
    description:
      "Manage instructor access, classroom tracking, and school-wide audit trails.",
  },
] as const;

export function AuthHeroPanel() {
  return (
    <section
      aria-label="Isay brand showcase"
      className="relative flex min-h-[340px] w-full flex-col justify-between overflow-hidden bg-[#141942] px-8 py-9 text-white sm:px-12 sm:py-11 lg:min-h-screen lg:w-1/2 lg:px-14 lg:py-12"
    >
      {/* Minimalist frosted-sphere abstract background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Soft ambient radial depth */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 82% 24%, rgba(79, 107, 255, 0.22) 0%, transparent 52%), radial-gradient(circle at 18% 85%, rgba(92, 108, 255, 0.18) 0%, transparent 56%)",
          }}
        />

        {/* Soft-focus cobalt orb peeking behind top-right frosted sphere */}
        <div
          className="isay-sphere-extend absolute top-[20%] -right-10 h-40 w-40 rounded-full blur-[14px]"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, #7393ff 0%, #3d63f5 58%, rgba(45, 74, 214, 0.2) 100%)",
            opacity: 0.68,
          }}
        />

        {/* Large translucent frosted-glass sphere extending toward the center seam */}
        <div
          className="isay-sphere-slow absolute -top-28 -right-28 h-[420px] w-[420px] rounded-full border border-white/[0.08] backdrop-blur-[2px]"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(164, 183, 255, 0.14) 0%, rgba(86, 112, 240, 0.07) 54%, rgba(20, 25, 66, 0.02) 100%)",
          }}
        />

        {/* Subtle blue orb tucked near bottom-left corner */}
        <div
          className="isay-sphere-reverse absolute bottom-[4%] -left-8 h-28 w-28 rounded-full blur-[14px]"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, #6d92ff 0%, #3f62f2 62%, rgba(36, 56, 180, 0.15) 100%)",
            opacity: 0.52,
          }}
        />

        {/* Bottom-left frosted translucent glass sphere */}
        <div
          className="isay-sphere-reverse absolute -bottom-36 -left-24 h-[430px] w-[430px] rounded-full border border-white/[0.07]"
          style={{
            background:
              "radial-gradient(circle at 65% 25%, rgba(154, 174, 255, 0.13) 0%, rgba(65, 88, 212, 0.06) 58%, rgba(20, 25, 66, 0.02) 100%)",
          }}
        />

        {/* Lower-right extending frosted sphere bridging into the right panel */}
        <div
          className="isay-sphere-extend absolute -right-40 -bottom-24 h-[380px] w-[380px] rounded-full border border-white/[0.08]"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, rgba(145, 168, 255, 0.13) 0%, rgba(56, 78, 198, 0.05) 60%, transparent 100%)",
          }}
        />
      </div>

      {/* Top-left Brand Header */}
      <div className="isay-enter-1 relative z-10">
        <IsayLogo size="lg" />
        <p className="mt-1.5 pl-[54px] text-[14px] font-medium text-[#a3b0e0]/85">
          Inclusive Classroom Administration
        </p>
      </div>

      {/* Center Hero Headline, Intro & Feature List */}
      <div className="relative z-10 my-auto py-12 lg:py-8">
        <h2 className="text-[52px] font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-[62px] lg:text-[72px] xl:text-[80px]">
          <span className="isay-enter-2 block">See. Sign.</span>
          <span className="isay-enter-3 block">Understand.</span>
        </h2>

        <p className="isay-enter-3 mt-6 max-w-[560px] text-[16.5px] leading-[1.65] text-[#cdd6f7]/95 sm:text-[18px] lg:text-[19px]">
          The centralized admin platform for I-SAY classrooms — bridging spoken
          Basic English and real-time 3D ASL signing for Deaf and mute learners.
        </p>

        <ul className="isay-enter-4 mt-10 space-y-6">
          {HERO_FEATURES.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex items-start gap-4">
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#7c8cff]/25 bg-[#5a66f0]/15 text-[#93a4ff]">
                <Icon className="size-[22px]" strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[17px] font-semibold leading-snug text-white">
                  {title}
                </h3>
                <p className="mt-1 max-w-[460px] text-[14.5px] leading-relaxed text-[#b2bde8]/90">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Quiet Bottom Footer Strip */}
      <div className="isay-enter-5 relative z-10 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[13.5px] text-[#9aa6db]/80">
        <span>I-SAY Platform</span>
        <span aria-hidden="true" className="text-white/25">|</span>
        <span>Basic English (Ages 9–13)</span>
        <span aria-hidden="true" className="text-white/25">|</span>
        <span>School Administration</span>
      </div>
    </section>
  );
}
