import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Introduction } from "./components/Introduction";
import { WhatIsPico } from "./components/WhatIsPico";
import { Projects } from "./components/Projects";
import { Conclusion } from "./components/Conclusion";
import { Footer } from "./components/Footer";

export function App() {
  return (
    <div className="min-h-screen bg-pico-dark text-pico-text font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <Introduction />
        <WhatIsPico />
        <Projects />
        <Conclusion />
      </main>
      <Footer />
    </div>
  );
}
