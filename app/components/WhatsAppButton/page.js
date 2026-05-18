'use client'

import styles from "./page.module.css";

import { useRouter } from "next/navigation";

export default function WhatsAppButton({ coachName }) {

  const router = useRouter();

  const handleClick = () => {
    router.push(`/booking?coach=${encodeURIComponent(coachName)}`);
  };

  return (
    <button className={styles.button} onClick={handleClick}>
      Contacter
    </button>
  );
}