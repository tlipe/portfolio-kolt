"use client";

import { useState, useEffect } from "react";
import styles from "@/styles/Header.module.css";
import { Icon } from "@/components/Icon";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className="container">
        <nav className={styles.nav}>
          <a href="#" className={styles.logo}>
            O_<span>Kolt</span>
          </a>

          <button
            className={styles.mobileMenuBtn}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <Icon name={isMenuOpen ? "close" : "menu"} />
          </button>

          <ul className={`${styles.menu} ${isMenuOpen ? styles.open : ""}`}>
            <li className={styles.menuItem}>
              <a href="#inicio" onClick={() => setIsMenuOpen(false)}>Início</a>
            </li>
            <li className={styles.menuItem}>
              <a href="#tecnologias" onClick={() => setIsMenuOpen(false)}>Tecnologias</a>
            </li>
            <li className={styles.menuItem}>
              <a href="#projetos" onClick={() => setIsMenuOpen(false)}>Projetos</a>
            </li>
            <li className={styles.menuItem}>
              <a href="#ferramentas" onClick={() => setIsMenuOpen(false)}>Ferramentas</a>
            </li>
            <li className={styles.menuItem}>
              <a href="#linguagens" onClick={() => setIsMenuOpen(false)}>Linguagens</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
