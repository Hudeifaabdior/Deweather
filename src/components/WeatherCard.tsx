"use client";

import { useState, useEffect } from "react";

interface WeatherData {
  location: {
    name: string;
    country: string;
    timezone: string;
  };
  weather: {
    temperature: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    precipitation: number;
    description: string;
    weatherCode: number;
  };
}

export default function WeatherCard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentTime, setCurrentTime] = useState<string>("");

  // Update time every second
  useEffect(() => {
    if (!weather?.location.timezone) return;

    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString("en-US", {
        timeZone: weather.location.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setCurrentTime(timeString);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [weather?.location.timezone]);

  const getWeatherEmoji = (code: number): string => {
    if (code === 0 || code === 1) return "☀️";
    if (code === 2 || code === 3) return "⛅";
    if (code === 45 || code === 48) return "🌫️";
    if (code >= 51 && code <= 55) return "🌦️";
    if (code >= 61 && code <= 65) return "🌧️";
    if (code >= 71 && code <= 77) return "❄️";
    if (code >= 80 && code <= 82) return "🌧️";
    if (code >= 85 && code <= 86) return "🌨️";
    if (code >= 95) return "⛈️";
    return "🌤️";
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `/api/weather?city=${encodeURIComponent(city)}`
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch weather");
      }

      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/50 text-white font-medium rounded-lg transition-colors"
          >
            {loading ? "..." : "Search"}
          </button>
        </div>
      </form>

      {error && (
        <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-center">
          {error}
        </div>
      )}

      {weather && (
        <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-white mb-1">
              {weather.location.name}
            </h2>
            <p className="text-white/70">{weather.location.country}</p>
            {currentTime && (
              <div className="mt-2 text-2xl font-semibold text-blue-200">
                🕐 {currentTime}
              </div>
            )}
          </div>

          <div className="text-center mb-8">
            <div className="text-7xl mb-4">
              {getWeatherEmoji(weather.weather.weatherCode)}
            </div>
            <div className="text-6xl font-bold text-white mb-2">
              {weather.weather.temperature}°C
            </div>
            <p className="text-xl text-white/80 capitalize">
              {weather.weather.description}
            </p>
            <p className="text-white/60 mt-1">
              Feels like {weather.weather.feelsLike}°C
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="text-2xl mb-1">💧</div>
              <div className="text-white/70 text-sm">Humidity</div>
              <div className="text-white font-semibold text-lg">
                {weather.weather.humidity}%
              </div>
            </div>

            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="text-2xl mb-1">💨</div>
              <div className="text-white/70 text-sm">Wind Speed</div>
              <div className="text-white font-semibold text-lg">
                {weather.weather.windSpeed} km/h
              </div>
            </div>

            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="text-2xl mb-1">🌧️</div>
              <div className="text-white/70 text-sm">Precipitation</div>
              <div className="text-white font-semibold text-lg">
                {weather.weather.precipitation} mm
              </div>
            </div>

            <div className="bg-white/10 rounded-lg p-4 text-center">
              <div className="text-2xl mb-1">🌡️</div>
              <div className="text-white/70 text-sm">Feels Like</div>
              <div className="text-white font-semibold text-lg">
                {weather.weather.feelsLike}°C
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
