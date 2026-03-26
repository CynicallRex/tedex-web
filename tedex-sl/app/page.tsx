// src/app/page.tsx
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <main className="bg-white">
      <Navbar />
      <Hero />
    </main>
  );
}