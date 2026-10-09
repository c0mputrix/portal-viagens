import Link from "next/link";
import styles from "./CardDestino.module.css";

type Props = {
  slug: string;
  nome: string;
  descricao: string;
  imagem: string;
};

export default function CardDestino({
  slug,
  nome,
  descricao,
  imagem,
}: Props) {
  return (
    <article className={styles.card}>
      <img
        src={imagem}
        alt={nome}
        className={styles.imagem}
      />

      <div className={styles.conteudo}>
        <h2>{nome}</h2>
        <p>{descricao}</p>

        <Link
          href={`/destinos/${slug}`}
          className={styles.botao}
        >
          Conhecer destino →
        </Link>
      </div>
    </article>
  );
}
