import WeatherCard from "@/components/WeatherCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-12">
        <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">
          Deweather
        </h1>
        <p className="text-xl text-white/80">
          Your personal weather companion
        </p>
      </div>

      <WeatherCard />

      <footer className="mt-12 text-white/50 text-sm">
        Powered by Open-Meteo API
      </footer>
    </main>
  );
}
