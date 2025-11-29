import { useState } from "react";
import axios from "axios";
import WeatherCard from "./Compnents/WeatherCard";
import "./App.css";

export default function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const fetchWeather = async () => {
    if (!city) return;

    const res = await axios.get(`http://localhost:3000/weather/${city}`);
    setData(res.data);
  };

  return (
    <div className="app-bg">
      <div className="card-container">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search city…"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={fetchWeather}>🔍</button>
        </div>

        {data && <WeatherCard weather={data} />}
      </div>
    </div>
  );
}
