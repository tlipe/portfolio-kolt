"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import styles from "@/styles/TechCarousel.module.css";
import { siteContent } from "@/scripts/content";
import { Icon } from "@/components/Icon";

export const TechCarousel = () => {
  const { scrollY } = useScroll();
  const rotation = useTransform(scrollY, [0, 1200], [0, 8]);
  const items = [...siteContent.technologies, ...siteContent.technologies];

  return (
    <section className={styles.section} id="tecnologias">
      <div className={styles.header}>
        <h2>Tecnologias em movimento</h2>
        <p>Stack modular com frameworks e ferramentas de alta performance.</p>
      </div>
      <motion.div className={styles.track} style={{ rotate: rotation }}>
        <div className={styles.scroller}>
          {items.map((tech, index) => (
            <div className={styles.item} key={`${tech.id}-${index}`}>
              <Icon name={tech.icon} className={styles.icon} />
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
        <div className={styles.scroller} aria-hidden="true">
          {items.map((tech, index) => (
            <div className={styles.item} key={`dup-${tech.id}-${index}`}>
              <Icon name={tech.icon} className={styles.icon} />
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
