"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import styles from "@/styles/ProjectsSection.module.css";
import { siteContent } from "@/scripts/content";
// import { useProjectVisits } from "@/scripts/useProjectVisits"; // Removido pois o usuário quer controlar os valores manualmente

const ProjectCard = ({ project }: { project: (typeof siteContent.projects)[number] }) => {
  const ref = useRef<HTMLAnchorElement | null>(null);
  
  // Imagem placeholder caso a imagem configurada não exista
  const imageSrc = project.image || "https://placehold.co/600x400/1a1a1a/FFF?text=Projeto";

  return (
    <motion.a
      ref={ref}
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className={styles.card}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.imageWrapper}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageSrc} alt={project.name} className={styles.image} />
        <div className={styles.overlay} />
      </div>
      <div className={styles.content}>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
      </div>
      {project.stats && (
        <div className={styles.visits}>
          <span>{project.stats}</span>
        </div>
      )}
    </motion.a>
  );
};

export const ProjectsSection = () => {
  return (
    <section className={styles.section} id="projetos">
      <header className={styles.header}>
        <h2>Mundos e Experiências</h2>
        <p>Projetos desenvolvidos na plataforma Roblox e sistemas externos.</p>
      </header>
      <div className={styles.grid}>
        {siteContent.projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};
