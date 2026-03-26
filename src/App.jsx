import { useEffect, useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import WeatherBox from "./components/WeatherBox";
import WeatherButton from "./components/WeatherButton";
import { ClipLoader } from "react-spinners";

function App() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const cities = [
    { name: "Paris", country: "fr" },
    { name: "New York", country: "us" },
    { name: "Seoul", country: "kr" },
    { name: "Tokyo", country: "jp" },
  ];

  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        getWeatherData(lat, lon);
      },
      (error) => {
        alert("위치 정보를 가져오는데 실패했습니다. 권한을 허용해주세요.");
      },
    );
  };

  const getWeatherData = async (lat, lon) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${import.meta.env.VITE_WEATHER_KEY}&units=metric&lang=kr`,
      );
      const data = await response.json();
      setWeather(data);
      console.log(data);
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
    setLoading(false);
  };

  const getWeatherByCity = async () => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_WEATHER_KEY}&units=metric&lang=kr`,
      );
      const data = await response.json();
      if (data.cod === "404") {
        alert("날씨 정보를 가져오는데 실패했습니다.");
        setLoading(false);
        return;
      }
      setWeather(data);
      setLoading(false);
    } catch (error) {
      alert("날씨 정보를 가져오는데 실패했습니다.");
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    if (city !== "") {
      getWeatherByCity();
    } else {
      getCurrentLocation();
    }
  }, [city]);

  return (
    <div>
      <div className="container">
        <WeatherBox weather={weather} loading={loading} />
        <WeatherButton
          selectCity={city}
          cities={cities}
          setCity={setCity}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default App;
