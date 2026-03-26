import React from "react";
import { Button } from "react-bootstrap";
import "flag-icons/css/flag-icons.min.css";
import { CiLocationOn } from "react-icons/ci";

const WeatherButton = ({ selectCity, cities, setCity, loading }) => {
  const handleOnClick = (city) => {
    if (loading) {
      alert("날씨 정보를 가져오는 중입니다. 잠시만 기다려주세요.");
      return;
    } else {
      setCity(city);
    }
  };

  const handleCustomCity = () => {
    if (loading) {
      alert("날씨 정보를 가져오는 중입니다. 잠시만 기다려주세요.");
      return;
    } else {
      const customCity = prompt("도시 이름을 영문으로 입력해주세요:");
      if (customCity) {
        setCity(customCity);
      }
    }
  };

  return (
    <div className="button-box">
      <Button
        key="current"
        variant={selectCity === "" ? "primary" : "secondary"}
        onClick={() => handleOnClick("")}
      >
        <CiLocationOn /> Current Location
      </Button>
      {cities.map((city, index) => (
        <Button
          key={index}
          variant={city.name === selectCity ? "primary" : "secondary"}
          onClick={() => handleOnClick(city.name)}
        >
          <span className={`fi fi-${city.country}`}></span> {city.name}
        </Button>
      ))}
      <Button
        variant={selectCity === "custom" ? "primary" : "secondary"}
        onClick={handleCustomCity}
      >
        직접입력하기
      </Button>
    </div>
  );
};

export default WeatherButton;
