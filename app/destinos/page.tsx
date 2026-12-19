import CardDestino from "../components/CardDestino";
import { destinos } from "../data/destinos";
import styles from "./page.module.css";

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