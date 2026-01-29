import { useState } from "react";
import "./App.css";
function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
// let weather_location="e7763120b7d152bf0e1946eb6db0854a";
  const getWeather = async () => {
    if (!city.trim()) {
      setError("Please enter city name");
      return;
    }

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=e7763120b7d152bf0e1946eb6db0854a`
      );

      const result = await res.json();

      if (result.error) {
        setError("City not found");
        setData(null);
        return;
      }

      setData(result);
      setError("");
    } catch (e) {
      setError("Network error");
      setData(null);
    }
  };

  return (
    <div className="app">
      <h1>Weather App</h1>

      <input
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Get Weather</button>

      {error && <p className="error">{error}</p>}

      {data && (
        <div className="card">
          <h2>{data.name}</h2>
          <p>Temperature: {data.main.temp} °C</p>
          {/* <p>Condition: {data.current.condition.text}</p>*/}
          <p>Humidity: {data.main.humidity}%</p>
          <p>Wind: {data.wind.speed} kph</p> 
        </div>
      )}
    </div>
  );
}

export default App;
