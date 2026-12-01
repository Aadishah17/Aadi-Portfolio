import { useEffect } from "react";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Experiences from "./sections/Experiences";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

const App = () => {
  useEffect(() => {
    // The browser can process a direct section link before React mounts it.
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <a href="#home" className="sr-only rounded-md bg-white px-4 py-2 font-semibold text-midnight focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <div className="mx-auto max-w-7xl">
          <About />
          <Projects />
          <Experiences />
          <Achievements />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default App;
