import Link from "next/link";
import styles from "./page.module.css";

type Props = {
  params: Promise<{ slug: string }>;
};

const destinos = {
  paris: {
    nome: "Paris, França",
    descricao:
      "Conheça a Torre Eiffel, visite o Museu do Louvre e aproveite os charmosos cafés parisienses. Paris é perfeita para quem ama cultura, história e gastronomia.",
    imagem:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1600",
    destaque: "Romance, cultura e história",
  },
  "rio-de-janeiro": {
    nome: "Rio de Janeiro, Brasil",
    descricao:
      "Visite o Cristo Redentor, relaxe nas praias de Copacabana e admire a vista do Pão de Açúcar. O Rio combina natureza, música e paisagens inesquecíveis.",
    imagem:
      "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=1600",
    destaque: "Praias, natureza e alegria",
  },
  toquio: {
    nome: "Tóquio, Japão",
    descricao:
      "Explore templos tradicionais, descubra bairros cheios de tecnologia e experimente a incrível culinária japonesa. Tóquio mistura tradição e modernidade.",
    imagem:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1600",
    destaque: "Tradição e modernidade",
  },
  escocia: {
    nome: "Escócia",
    descricao:
      "Explore os castelos históricos de Edimburgo, conheça as paisagens das Terras Altas e descubra lagos e vilarejos cheios de história.",
    imagem:
      "https://images.unsplash.com/photo-1506377585622-bedcbb027afc?w=1600",
    destaque: "Castelos, montanhas e história",
  },
};

export default async function DestinoDetalhes({ params }: Props) {
  const { slug } = await params;
  const destino = destinos[slug as keyof typeof destinos];

  if (!destino) {
    return (
      <main className={styles.naoEncontrado}>
        <h1>Destino não encontrado</h1>
        <Link href="/destinos">Voltar aos destinos</Link>
      </main>
    );
  }

  return (
    <main className={styles.pagina}>
      <section className={styles.hero}>
        <img
          src={destino.imagem}
          alt={destino.nome}
          className={styles.imagem}
        />

        <div className={styles.sobreposicao} />

        <div className={styles.textoHero}>
          <p>Explore o Mundo</p>
          <h1>{destino.nome}</h1>
          <p>{destino.destaque}</p>
        </div>
      </section>

      <section className={styles.conteudo}>
        <h2>Descubra este destino</h2>

        <p>{destino.descricao}</p>

        <Link href="/destinos" className={styles.botao}>
          ← Voltar aos destinos
        </Link>
      </section>
    </main>
  );
}