"use client";

import { motion } from "framer-motion";
import styles from "@/styles/LanguagesSection.module.css";
import { siteContent } from "@/scripts/content";
import { Icon } from "@/components/Icon";

export const LanguagesSection = () => {
  return (
    <section className={styles.section} id="linguagens">
      <header className={styles.header}>
        <h2>Linguagens e domínio</h2>
        <p>Evolução contínua com foco em stacks modernas e eficientes.</p>
      </header>
      <div className={styles.list}>
        {siteContent.languages.map((language, index) => (
          <motion.div
            key={language.id}
            className={styles.item}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <div className={styles.label}>
              <Icon name={language.icon} className={styles.icon} />
              <span>{language.name}</span>
              <strong>{language.level}%</strong>
            </div>
            <div className={styles.progress}>
              <motion.div
                className={styles.bar}
                initial={{ width: 0 }}
                whileInView={{ width: `${language.level}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
