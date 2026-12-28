import type { Metadata } from "next";
import { AuthHeroPanel } from "@/features/auth/auth-hero-panel";
import { SignInForm } from "@/features/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Sign in — I-SAY Admin",
  description: "Administrator sign in for your school on I-SAY.",
};

export default function SignInPage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-white lg:flex-row">
      <AuthHeroPanel />
      <SignInForm />
    </main>
  );
}
