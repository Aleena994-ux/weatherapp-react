import React, { useState } from 'react';
import { FaSearch, FaSpinner } from "react-icons/fa";
import { WiDaySunny, WiStrongWind, WiHumidity } from "react-icons/wi";
import "./Weather.css"

const Weather = () => {
    const [weatherData, setWeatherData] = useState(null);
    const [city, setCity] = useState(""); 
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const search = async (city) => {
        if (!city) return;

        setLoading(true);
        setError("");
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
                setError(data.message || "Location not found");
                setWeatherData(null);
            }
        } catch (error) {
            console.error("Error fetching weather:", error);
            setError("Failed to fetch weather data. Please try again.");
        }
        setLoading(false);
    };

    const handleKeyPress = (enter) => {
        if (enter.key === "Enter") search(city);
    };

    return (
        <div className='weather-ui'>
            <div className='container-fluid d-flex flex-column align-items-center justify-content-center vh-100'>
                {/* Search */}
                <div className='search-container mb-4'>
                    <div className='input-group' style={{ maxWidth: "500px" }}>
                        <input 
                            type="text"
                            className="form-control form-control-lg"
                            placeholder='Enter Location'
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            onKeyPress={handleKeyPress}
                            aria-label="search input"
                        />
                        <button 
                            className='btn btn-primary search-btn' 
                            onClick={() => search(city)}
                            aria-label="Search weather"
                        >
                            <FaSearch />
                        </button>
                    </div>
                </div>

                {/* Error*/}
                {error && (
                    <div className="alert alert-danger fade-in" role="alert">
                        {error}
                    </div>
                )}

                {/* Card */}
                <div className="weather-card card text-center shadow">
                    <div className="card-body">
                        <h4 className="card-title">
                       {weatherData ? `Weather in ${weatherData.cityName}` : "Search a location to view weather"}
                       </h4>

                        {loading ? (
                            <div className="loading-spinner">
                                <FaSpinner className="spinning" size={60} />
                                <p>Loading...</p>
                            </div>
                        ) : weatherData ? (
                            <img 
                                src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`} 
                                alt={`${weatherData.condition} icon`} 
                                className="weather-icon fade-in"
                            />
                        ) : (
                            <WiDaySunny size={90} className="default-icon fade-in" />
                        )}

                        <p className="temperature">
                            {weatherData ? `${weatherData.temperature} °C` : " °C"}
                        </p>
                        <p className="condition">
                            {weatherData ? weatherData.condition : ""}
                        </p>

                        <div className="stats-container d-flex justify-content-around">
                            <div className="stat-item">
                                <WiStrongWind size={40} />
                                <p>Wind</p>
                                <div>{weatherData ? `${weatherData.windSpeed} km/h` : "km/h"}</div>
                            </div>
                            <div className="stat-item">
                                <WiHumidity size={40} />
                                <p>Humidity</p>
                                <div>{weatherData ? `${weatherData.humidity} %` : " %"}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Weather;