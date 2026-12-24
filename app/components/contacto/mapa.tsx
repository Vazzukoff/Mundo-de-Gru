import GoogleMapsComponent from "@/utils/google-maps";

export default function MapSection () {
  return (
    <div className="rounded-3xl bg-white p-6 sm:p-8">
      <h2 className="text-2xl font-bold tracking-[-0.01em] text-ink">
        Encuéntranos
      </h2>
      <div className="mt-6">
        <GoogleMapsComponent />
      </div>
    </div>
  );
}