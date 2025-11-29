import { WiHumidity, WiStrongWind } from "react-icons/wi";

export default function WeatherCard({ weather }) {
  return (
    <div className="weather-card">
      <h2 className="city-name">
        {weather.name}, {weather.sys.country}
      </h2>

      <img
        className="weather-icon"
        alt="icon"
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
      />

      <h1 className="temp">{weather.main.temp}°C</h1>

      <p className="condition">{weather.weather[0].description}</p>

      <div className="bottom-info">
        <div className="info-box">
          <WiHumidity size={35} />
          <p>{weather.main.humidity}%</p>
          <span>Humidity</span>
        </div>

        <div className="info-box">
          <WiStrongWind size={35} />
          <p>{weather.wind.speed} km/h</p>
          <span>Wind Speed</span>
        </div>
      </div>
    </div>
  );
}
