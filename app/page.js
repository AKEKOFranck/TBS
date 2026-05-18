import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main className={styles.main}>
     <h1 className={styles.title}>
      TheBeeSport
     </h1>

     <p className={styles.description}>
      Faites du sport chez vous
     </p>
     <p className={styles.description}>
      comme à la salle
     </p>

     <Link href="/master" className={styles.link}>
      <h3>
      Commencer maintenant
     </h3>
    </Link>
    </main>
  );
}



