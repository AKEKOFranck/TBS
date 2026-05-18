'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

export default function ReservationForm({ coach }) {

  const router = useRouter();

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    age: "",
    telephone: "",
    objectif: "",
    localisation: ""
  });

  const phoneNumber = "2250789763083";

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
👋 THE BEESPORT

📌 Nouvelle réservation

👤 Coach : ${coach}

🧑 Nom : ${form.nom}
🧑 Prénom : ${form.prenom}
🎂 Âge : ${form.age}
📞 Téléphone : ${form.telephone}
🎯 Objectif : ${form.objectif}
📍 Localisation : ${form.localisation}
`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.location.href = url;

    setTimeout(() => {
      router.push("/coach");
    }, 2000);
  };

  return (
    <div className={styles.container}>

      <h1 className={styles.title}>
        Réserver avec {coach}
      </h1>

      <form className={styles.form} onSubmit={handleSubmit}>

        <input
          name="nom"
          placeholder="Nom"
          onChange={handleChange}
          required
        />

        <input
          name="prenom"
          placeholder="Prénom"
          onChange={handleChange}
          required
        />

        <input
          name="age"
          type="number"
          placeholder="Âge"
          onChange={handleChange}
          required
        />

        <input
          name="telephone"
          placeholder="Téléphone"
          onChange={handleChange}
          required
        />

        <input
          name="objectif"
          placeholder="Objectif"
          onChange={handleChange}
          required
        />

        <input
          name="localisation"
          placeholder="Localisation"
          onChange={handleChange}
          required
        />

        <button type="submit" className={styles.button}>
          Envoyer sur WhatsApp
        </button>

      </form>

    </div>
  );
}