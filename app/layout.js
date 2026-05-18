
import "./globals.css";
import { Poppins } from "next/font/google";
import Navigation from "./components/Navigation/page";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title:
    "TheBeeSport | Coaching sportif en ligne à domicile, fitness & entraînement personnalisé",

   icons: {
  icon: [
    { url: "/sport-logo.ico" },
    { url: "/NewLogo.png", type: "image/png" },
  ],
  apple: "/NewLogo.png",
},

  description:
    "TheBeeSport est une plateforme de sport et coaching en ligne qui vous permet de vous entraîner à domicile avec des coachs professionnels. Accédez à des séances de fitness, musculation, cardio, yoga, remise en forme, perte de poids et préparation physique adaptées à votre niveau. Choisissez votre coach, suivez des programmes personnalisés et atteignez vos objectifs grâce à une expérience sportive moderne, motivante et accessible partout.",

  keywords: [
    "sport en ligne",
    "coaching sportif en ligne",
    "coach sportif à domicile",
    "fitness à la maison",
    "application fitness",
    "entraînement à domicile",
    "coaching fitness",
    "programme sportif personnalisé",
    "coach personnel en ligne",
    "musculation à domicile",
    "cardio training",
    "yoga en ligne",
    "perte de poids",
    "remise en forme",
    "sport maison",
    "plateforme de coaching sportif",
    "séances sportives en ligne",
    "coach fitness professionnel",
    "bien-être et santé",
    "application sport",
  ],

  authors: [{ name: "TheBeeSport" }],
  creator: "TheBeeSport",
  publisher: "TheBeeSport",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title:
      "TheBeeSport | Sport à domicile & coaching fitness en ligne",
    description:
      "Transformez votre entraînement avec des coachs sportifs professionnels, des programmes personnalisés et une expérience fitness moderne accessible depuis chez vous.",
    url: "https://www.thebeesport.com/",
    siteName: "TheBeeSport",
    locale: "fr_FR",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "TheBeeSport | Coaching sportif en ligne & fitness à domicile",
    description:
      "Fitness, musculation, cardio, yoga et coaching personnalisé avec des coachs professionnels en ligne.",
  },


};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={poppins.variable}>
      <body>

        <main>{children}</main>
        <Navigation />
      </body>
    </html>
  );
}
