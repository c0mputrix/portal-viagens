import Link from "next/link";
import styles from "./Layout.module.css";

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <>
      <header className={styles.cabecalho}>
        <Link href="/" className={styles.logo}>
          Explore o Mundo
        </Link>

        <nav className={styles.navegacao}>
          <Link href="/">Início</Link>
          <Link href="/destinos">Destinos</Link>
        </nav>
      </header>

      {children}

      <footer className={styles.rodape}>
        <p>Explore o Mundo © 2026 — Descubra seu próximo destino.</p>
      </footer>
    </>
  );
}