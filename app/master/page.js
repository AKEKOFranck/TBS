'use client'
import styles from './page.module.css'
import Link from 'next/link'
import Image from 'next/image'
import { TbCircleNumber1 } from "react-icons/tb";
import { TbHexagonNumber2 } from "react-icons/tb";
import { TbCircleNumber3Filled } from "react-icons/tb";
import { RiUserSharedFill } from "react-icons/ri";
import { LuUserRoundSearch } from "react-icons/lu";

export default function Master() {

    const dataFirst = [
        {
            id:1,
            title: 'Choisissez le coach qui vous inspire',
            ico: <TbCircleNumber1 />
        },
        {
            id:2,
            title: 'Échangez et démarrez votre accompagnement',
            ico: <TbHexagonNumber2 />
        },
        {
            id:3,
            title: 'Construisez votre programme et transformez vos résultats',
            ico: <TbCircleNumber3Filled />
        },
    ]

   const dataSecond = [
  "Fitness",
  "Musculation",
  "Cardio Training",
  "Yoga",
  "Pilates",
  "Cross Training",
  "HIIT",
  "Stretching",
  "Danse Fitness",
  "Boxe Fitness",
  "Zumba",
  "Renforcement musculaire",
  "Coaching personnalisé",
  "Conseils nutritionnels",
  "Perte de poids",
  "Prise de masse",
  "Remise en forme",
  "Méditation",
  "Abdos & Gainage",
  "Cycling Indoor",
  "Entraînement à domicile"
]
    return(
        <main className={styles.main}>
            <section className={styles.section}>
                <h1 className={styles.title}>
                    Comprendre TBS
                </h1>

                <div className={styles.content}>
                    {dataFirst.map((item) => (
                        <div className={styles.container} key={item.id}>
                            <div className={styles.icon}>
                                {item.ico}
                            </div>
                            <p className={styles.text}>
                                {item.title}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

             <section className={styles.section}>
                  <h1 className={styles.title}>
                    Nos Formations
                  </h1>
                  <div className={styles.content2}>
                    {dataSecond.map((item, index) => (
                        <div className={styles.box} key={index}>
                            {item}
                        </div>
                    ))}
                  </div>
            </section>

            <section className={styles.section}>
    <h1 className={styles.title}>
        Maintenant
    </h1>

    <div className={styles.content3}>

        <Link href='/coach' className={styles.card}>
            <LuUserRoundSearch />
            <p className={styles.cardText}>
                Trouvez votre coach !
            </p>
        </Link>

        <a
  href={`mailto:contactthebeesport13@gmail.com
?subject=Rejoindre%20la%20team%20des%20coachs
&body=Nom%20:%20__________
%0APrénom%20:%20__________
%0ATéléphone%20:%20__________
%0A%0ABonjour%20TheBeeSport,
%0AJe%20souhaite%20rejoindre%20la%20team%20des%20coachs.`}
  className={styles.card}
>
  <RiUserSharedFill />

  <p className={styles.cardText}>
    Rejoignez la team !
  </p>
</a>

    </div>
</section>
        </main>
    )
}