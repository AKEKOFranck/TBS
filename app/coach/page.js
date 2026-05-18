'use client'

import Image from "next/image";
import styles from "./page.module.css";
import WhatsAppButton from "@/app/components/WhatsAppButton/page";
export default function Coach() {

 
    const CoachData1 = [
  {
    id: 1,
    pic: "/fondMaster3.png",
    name: "Coach Samuel",
    price: "Fitness Premium",
    desc: "Coaching intensif, transformation physique et suivi personnalisé pour atteindre vos objectifs rapidement.",
    qt: "3 places",
  },

  {
    id: 2,
    pic: "/fondMain.png",
    name: "Coach Nadia",
    price: "Yoga & Wellness",
    desc: "Un accompagnement bien-être centré sur le corps, l’équilibre mental et la motivation durable.",
    qt: "5 places",
  },

  {
    id: 3,
    pic: "/fondMain.png",
    name: "Coach Jean",
    price: "CrossFit",
    desc: "Entraînement de haute intensité pour améliorer votre condition physique et votre endurance.",
    qt: "4 places",
  },
];


 const CoachData2 = [
  {
    id: 1,
    pic: "/fondMaster3.png",
    name: "Coach Samuel",
    price: "Fitness Premium",
    desc: "Coaching intensif, transformation physique et suivi personnalisé pour atteindre vos objectifs rapidement.",
    qt: "3 places",
  },

  {
    id: 2,
    pic: "/fondMain.png",
    name: "Coach Nadia",
    price: "Yoga & Wellness",
    desc: "Un accompagnement bien-être centré sur le corps, l’équilibre mental et la motivation durable.",
    qt: "5 places",
  },

  {
    id: 3,
    pic: "/fondMain.png",
    name: "Coach Jean",
    price: "CrossFit",
    desc: "Entraînement de haute intensité pour améliorer votre condition physique et votre endurance.",
    qt: "4 places",
  },
];


    return (
        <main className={styles.main}>
            <section className={styles.container_title}>
                <h2 className={styles.big_title}>
                    Choisissez le coach qui vous inspire
                </h2>
            </section>

             <section className={styles.container}>
  {CoachData1.map((coach) => (
    <div className={styles.box} key={coach.id}>

      <Image
        src={coach.pic}
        alt={coach.name}
        width={400}
        height={400}
        className={styles.img}
      />

      <div className={styles.list}>

        <p className={styles.name}>
          {coach.name}
        </p>

        <p className={styles.price}>
          {coach.price}
        </p>

        <p className={styles.desc}>
          {coach.desc}
        </p>

        <p className={styles.qt}>
          {coach.qt} restantes
        </p>

      </div>

                  <WhatsAppButton coachName={coach.name} />

 

    </div>
  ))}
            </section>

             <section className={styles.container}>
                {CoachData2.map((coach) => (
    <div className={styles.box} key={coach.id}>

      <Image
        src={coach.pic}
        alt={coach.name}
        width={400}
        height={400}
        className={styles.img}
      />

      <div className={styles.list}>

        <p className={styles.name}>
          {coach.name}
        </p>

        <p className={styles.price}>
          {coach.price}
        </p>

        <p className={styles.desc}>
          {coach.desc}
        </p>

        <p className={styles.qt}>
          {coach.qt} restantes
        </p>

      </div>
  <WhatsAppButton coachName={coach.name} />
 
 
    </div>
  ))}
            </section>



            <section className={styles.container}></section>
        </main>
    )
}