import DriverRating from "@/components/DriverRating";

export default function DriverProfile({ params }) {
  const driverId = params.id;

  return (
    <div className="container">
      <h1 className="text-2xl font-bold">Driver Profile</h1>
      {/* Driver info here */}
      
      {/* ⭐ Ratings */}
      <DriverRating driverId={driverId} />
    </div>
  );
}
