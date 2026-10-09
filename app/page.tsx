import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.hero}>
      <h1>Explore o Mundo</h1>

      <p>
        Descubra destinos incríveis e planeje sua próxima viagem.
      </p>

      <Link href="/destinos" className={styles.botao}>
        Conheça nossos destinos
      </Link>
    </main>
  );
}