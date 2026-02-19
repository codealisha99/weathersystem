import React from 'react';
import './CurrentWeather.css';

const CurrentWeather = ({ data }) => {
    if (!data) return null;

    const { current, location, request } = data;

    return (
        <div className="current-weather">
            <h2>{location.name}, {location.country}</h2>
            <div className="weather-info">
                <img src={current.weather_icons[0]} alt={current.weather_descriptions[0]} />
                <div className="temperature">
                    <h3>{current.temperature}°C</h3>
                    <p>{current.weather_descriptions[0]}</p>
                </div>
            </div>
            <div className="weather-details">
                <div className="detail-item">
                    <span>Wind:</span> {current.wind_speed} km/h {current.wind_dir}
                </div>
                <div className="detail-item">
                    <span>Humidity:</span> {current.humidity}%
                </div>
                <div className="detail-item">
                    <span>Pressure:</span> {current.pressure} mb
                </div>
                <div className="detail-item">
                    <span>UV Index:</span> {current.uv_index}
                </div>
            </div>
        </div>
    );
};

export default CurrentWeather;
