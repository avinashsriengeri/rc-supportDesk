"use client";

import { Hero, Features, Benefits, CTA } from "@/components/home";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-page">
      <Hero />
      <Features />
      <Benefits />
      <CTA />
    </main>
  );
}
