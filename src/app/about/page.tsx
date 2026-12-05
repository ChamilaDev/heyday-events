import type { Metadata } from "next";

export const metadata: Metadata = { title: "About — Heyday" };

export default function AboutPage() {
  return (
    <main id="main" className="wrap py-14">
      <h1 className="text-xl-display">About</h1>
    </main>
  );
}
