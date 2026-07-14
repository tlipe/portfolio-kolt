'use client';

import { useEffect } from 'react';
import { Hero } from "@/components/Hero";
import { TechCarousel } from "@/components/TechCarousel";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ToolsSection } from "@/components/ToolsSection";
import { LanguagesSection } from "@/components/LanguagesSection";

export default function Home() {
  // Smooth scroll fix for anchor links
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <>
      <Hero />
      <TechCarousel />
      <ProjectsSection />
      <ToolsSection />
      <LanguagesSection />
    </>
  );
}
