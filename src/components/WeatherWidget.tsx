"use client";

import { useState, useEffect } from "react";
import { Cloud, Sun, CloudRain, Wind, Droplets } from "lucide-react";

interface WeatherData {
  temp: number;
  condition: "sunny" | "cloudy" | "rainy";
  windSpeed: number;
  humidity: number;
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData>({
    temp: 14,
    condition: "cloudy",
    windSpeed: 12,
    humidity: 68,
  });

  useEffect(() => {
    // Fetch weather from Open-Meteo API for Walsall
    const fetchWeather = async () => {
      try {
        const response = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=52.5853&longitude=-1.9839&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Europe/London"
        );
        const data = await response.json();
        
        const code = data.current.weather_code;
        let condition: "sunny" | "cloudy" | "rainy" = "cloudy";
        
        // WMO Weather interpretation
        if (code <= 1) condition = "sunny";
        else if (code <= 48) condition = "cloudy";
        else condition = "rainy";
        
        setWeather({
          temp: Math.round(data.current.temperature_2m),
          condition,
          windSpeed: Math.round(data.current.wind_speed_10m),
          humidity: data.current.relative_humidity_2m,
        });
      } catch (error) {
        console.error("Failed to fetch weather:", error);
      }
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, 300000); // Update every 5 minutes
    return () => clearInterval(interval);
  }, []);

  const getWeatherIcon = () => {
    switch (weather.condition) {
      case "sunny":
        return <Sun className="w-8 h-8 text-[#c9a96e]" />;
      case "rainy":
        return <CloudRain className="w-8 h-8 text-[#3d5a80]" />;
      default:
        return <Cloud className="w-8 h-8 text-[#6b6b6b]" />;
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 text-white">
      <h3 className="font-serif text-lg mb-4">Current Conditions</h3>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          {getWeatherIcon()}
          <span className="text-4xl font-serif">{weather.temp}°C</span>
        </div>
        <div className="text-right">
          <p className="text-white/80 capitalize">{weather.condition}</p>
          <p className="text-white/60 text-sm">Walsall, UK</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
        <div className="flex items-center space-x-2">
          <Wind className="w-4 h-4 text-white/60" />
          <span className="text-sm text-white/80">{weather.windSpeed} km/h</span>
        </div>
        <div className="flex items-center space-x-2">
          <Droplets className="w-4 h-4 text-white/60" />
          <span className="text-sm text-white/80">{weather.humidity}%</span>
        </div>
      </div>
    </div>
  );
}
