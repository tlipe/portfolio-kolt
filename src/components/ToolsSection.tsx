"use client";

import { motion } from "framer-motion";
import styles from "@/styles/ToolsSection.module.css";
import { siteContent } from "@/scripts/content";
import { Icon } from "@/components/Icon";

export const ToolsSection = () => {
  return (
    <section className={styles.section} id="ferramentas">
      <header className={styles.header}>
        <h2>Ferramentas externas</h2>
        <p>Integrações e referências rápidas para acelerar o desenvolvimento.</p>
      </header>
      <div className={styles.grid}>
        {siteContent.tools.map((tool, index) => (
          <motion.a
            key={tool.id}
            href={tool.href}
            target="_blank"
            rel="noreferrer"
            className={styles.card}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <Icon name={tool.icon} className={styles.icon} />
            <div>
              <h3>{tool.name}</h3>
              <span>Documentação</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};
