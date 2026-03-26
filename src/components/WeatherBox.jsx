import React from "react";
import { ClipLoader } from "react-spinners";
import {
  BsSun,
  BsCloud,
  BsCloudRain,
  BsCloudSnow,
  BsCloudFog,
  BsCloudHaze,
  BsCloudSun,
} from "react-icons/bs";

const WeatherBox = ({ weather, loading }) => {
  return (
    <div>
      {loading ? (
        <ClipLoader color="#ffffff" loading={loading} size={150} />
      ) : (
        <div className="weather-box">
          {weather?.weather[0]?.main === "Clear" && <BsSun size={100} />}
          {weather?.weather[0]?.main === "Clouds" &&
            (weather?.weather[0]?.description.includes("약간") ? (
              <BsCloudSun size={100} />
            ) : (
              <BsCloud size={100} />
            ))}
          {weather?.weather[0]?.main === "Haze" && <BsCloudHaze size={100} />}
          {weather?.weather[0]?.main === "Rain" && <BsCloudRain size={100} />}
          {weather?.weather[0]?.main === "Snow" && <BsCloudSnow size={100} />}
          {weather?.weather[0]?.main === "Fog" && <BsCloudFog size={100} />}

          <h4>{weather?.name}</h4>
          <div>
            <h5>현재기온</h5>
            <h2>
              {Math.round(weather?.main?.temp)}℃ /{" "}
              {Math.round((weather?.main?.temp * 9) / 5 + 32)}℉
            </h2>
          </div>

          <h3>{weather?.weather[0]?.description}</h3>
        </div>
      )}
    </div>
  );
};

export default WeatherBox;
