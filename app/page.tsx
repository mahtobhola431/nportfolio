"use client";
import dynamic from "next/dynamic";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Experience from "./components/sections/Experience";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Achievements from "./components/sections/Achievements";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import './globals.css';

const PageLoader = dynamic(() => import("./components/ui/PageLoader"), { ssr: false });
const CustomCursor = dynamic(() => import("./components/ui/CustomCursor"), { ssr: false });
const ScrollProgress = dynamic(() => import("./components/ui/ScrollProgress"), { ssr: false });

export default function Home() {
  return (
    <>
      <PageLoader />
      <CustomCursor />
      <ScrollProgress />

      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99,102,241,0.08), transparent)"
        }} />
      </div>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
