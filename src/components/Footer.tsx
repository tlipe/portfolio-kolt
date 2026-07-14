import styles from "@/styles/Layout.module.css";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <span>© 2026 Portfólio Industrial. Todos os direitos reservados.</span>
      <div className={styles.footerLinks}>
        <a href="#inicio">Topo</a>
        <a href="https://vercel.com" target="_blank" rel="noreferrer">
          Deploy Vercel
        </a>
      </div>
    </footer>
  );
};
