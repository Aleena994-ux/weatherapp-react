import React, { useEffect, useState } from 'react';
import { FaSearch } from "react-icons/fa";
import { WiDaySunny, WiStrongWind, WiHumidity } from "react-icons/wi";

const Weather = () => {
    const [weatherData, setWeatherData] = useState(null);
    const [city, setCity] = useState(""); 
    const [loading, setLoading] = useState(false);

    const search = async (city) => {
        if (!city) return;

        setLoading(true);
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_APP_ID}&units=metric`;
            console.log("Fetching:", url);

            const response = await fetch(url);
            const data = await response.json();
            console.log(data);

            if (data.cod === 200) {
                setWeatherData({
                    humidity: data.main.humidity,
                    windSpeed: data.wind.speed,
                    temperature: Math.floor(data.main.temp),
                    condition: data.weather[0].main,
                    icon: data.weather[0].icon,
                    cityName: data.name
                });
            } else {
                alert(data.message || "City not found");
                setWeatherData(null);
            }
        } catch (error) {
            console.error("Error fetching weather:", error);
        }
        setLoading(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") search(city);
    };

    return (
        <div className='d-flex flex-column align-items-center justify-content-center vh-100'>
          
          {/* Search */}
          <div className='input-group mb-4' style={{ maxWidth: "500px" }}>
            <input 
              type="text"
              className="form-control form-control-lg rounded-pill"
              placeholder='Enter City'
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyPress={handleKeyPress}
              style={{ fontSize: "1.2rem" }} 
            />
            <button 
              className='btn btn-primary' 
              onClick={() => search(city)}
              style={{ marginLeft: "8px" }} 
            >
              <FaSearch />
            </button>
          </div>

          {/* Weather */}
          <div 
            className="card text-center shadow" 
            style={{ 
              width: "300px", 
              borderRadius: "20px", 
              backgroundColor: "rgba(255, 255, 255, 0.7)", 
              border: "none",
              padding: "20px",
              fontSize: "1.4rem" 
            }}
          >
            <div className="card-body">
              <h4 className="card-title" style={{ fontSize: "1.6rem" }}>
                Weather in {weatherData ? weatherData.cityName : "City"}
              </h4>

             
              {loading ? (
                  <p style={{ fontSize: "1.4rem" }}>Loading...</p>
              ) : weatherData ? (
                  <img 
                      src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`} 
                      alt="Weather Icon" 
                      style={{ width: "90px" }}
                  />
              ) : (
                  <WiDaySunny size={90} color="#FFD700" />
              )}

              <p className="temperature" style={{ fontSize: "1.4rem" }}>
                Temperature: {weatherData ? `${weatherData.temperature} °C` : "-- °C"}
              </p>
              <p className="condition" style={{ fontSize: "1.4rem" }}>
                Condition: {weatherData ? weatherData.condition : "--"}
              </p>

              
              <div className="d-flex justify-content-around mt-3">
                <div style={{ fontSize: "1.4rem" }}>
                  <WiStrongWind size={40} color="#000dffff" />
                  <p className="mb-0">Wind</p>
                  <small>{weatherData ? `${weatherData.windSpeed} km/h` : "-- km/h"}</small>
                </div>
                <div style={{ fontSize: "1.4rem" }}>
                  <WiHumidity size={40} color="#000dffff" />
                  <p className="mb-0">Humidity</p>
                  <small>{weatherData ? `${weatherData.humidity} %` : "-- %"}</small>
                </div>
              </div>
            </div>
          </div>
        </div>
    );
};

export default Weather;
