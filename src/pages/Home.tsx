import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Hero } from "../sections/Hero";
import { About } from "../sections/About";
import { Experience } from "../sections/Experience";
import { Projects } from "../sections/Projects";
import { Skills } from "../sections/Skills";
import { Education } from "../sections/Education";
import { Contact, Interests } from "../sections/Contact";

export function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    // wait a frame so sections are mounted when arriving from another route
    const id = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    });
    return () => cancelAnimationFrame(id);
  }, [hash]);

  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Interests />
      <Contact />
    </>
  );
}
