import CardDestino from "../components/CardDestino";
import styles from "./page.module.css";

const destinos = [
  {
    slug: "paris",
    nome: "Paris, França",
    descricao: "Descubra a cidade da Torre Eiffel.",
    imagem:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
  },
  {
    slug: "rio-de-janeiro",
    nome: "Rio de Janeiro, Brasil",
    descricao: "Conheça praias e paisagens incríveis.",
    imagem:
      "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800",
  },
  {
    slug: "toquio",
    nome: "Tóquio, Japão",
    descricao: "Explore a mistura de tradição e modernidade.",
    imagem:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
  },
  {
    slug: "escocia",
    nome: "Escócia",
    descricao:
      "Descubra castelos históricos e as paisagens das Terras Altas.",
    imagem:
      "https://images.unsplash.com/photo-1506377585622-bedcbb027afc?w=800",
  },
];

export default function Destinos() {
  return (
    <main className={styles.pagina}>
      <div className={styles.container}>
        <h1 className={styles.titulo}>Nossos Destinos</h1>

        <p className={styles.subtitulo}>
          Escolha seu próximo destino e comece a explorar!
        </p>

        <div className={styles.grade}>
          {destinos.map((destino) => (
            <CardDestino key={destino.slug} {...destino} />
          ))}
        </div>
      </div>
    </main>
  );
}