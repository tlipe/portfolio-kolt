"use client";

import { motion } from "framer-motion";
import styles from "@/styles/Hero.module.css";
import { useTypewriter } from "@/scripts/useTypewriter";
import { siteContent } from "@/scripts/content";

export const Hero = () => {
  const typed = useTypewriter(siteContent.hero.typingPhrases);

  return (
    <section className={styles.hero} id="inicio">
      <div className={styles.backdrop} />
      <div className={styles.content}>
        <motion.p
          className={styles.kicker}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Portfólio
        </motion.p>
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {siteContent.hero.headline}
        </motion.h1>
        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {siteContent.hero.subheadline}
        </motion.p>
        <motion.div
          className={styles.typewriter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <span>{typed}</span>
          <span className={styles.cursor} />
        </motion.div>
        <motion.div
          className={styles.actions}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <a className={styles.primaryButton} href="#projetos">
            Ver Projetos
          </a>
          <a className={styles.secondaryButton} href="#linguagens">
            Minhas Skills
          </a>
        </motion.div>
      </div>
    </section>
  );
};
