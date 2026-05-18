import ReservationForm from "./ReservationForm";

export default async function Page({ searchParams }) {

  const params = await searchParams;

  const coach = params?.coach || "Coach inconnu";

  return (
    <ReservationForm coach={coach} />
  );
}