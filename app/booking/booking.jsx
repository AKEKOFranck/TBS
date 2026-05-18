import ReservationClient from "./ReservationClient";

export default function Page({ searchParams }) {

  const coach = searchParams?.coach || "Coach inconnu";

  return <ReservationClient coach={coach} />;
}