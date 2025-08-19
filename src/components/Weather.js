import React, { useState } from "react";
import API_KEY from "../config";
import '../components/weather.css'
const Weather = () => {
  const [city, setCity] = useState("");       // user input
  const [weather, setWeather] = useState(null); // fetched weather
  const [error, setError] = useState("");
  // Fetch weather data
  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name!");
      return;
    }
    try {
      setError("");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();
      if (data.cod !== 200) {
        setError(data.message);
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Failed to fetch weather. Try again!");
    }
  };
  return (
    <div className="weather-container">
      <h2>Simple Weather App</h2>
      <div className="input-container">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Get Weather</button>
      </div>
      {error && <p className="error">{error}</p>}
      {weather && (
        <div className="weather-info">
          <h3>{weather.name}, {weather.sys.country}</h3>
          <p>:thermometer: Temp: {weather.main.temp}°C</p>
          <p>:wind_blowing_face: Wind: {weather.wind.speed} m/s</p>
          <p>:cloud: Condition: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
};
export default Weather;






