import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import weatherService from './services/weatherService';
import './App.css';

function App() {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const data = await weatherService.getCurrentWeather(query);
      if (data.error) {
        setError(data.error.info);
        setCurrentWeather(null);
      } else {
        setCurrentWeather(data);
      }
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>WeatherStack App</h1>
      </header>
      <main>
        <SearchBar onSearch={handleSearch} />

        {error && <div className="error-message">{error}</div>}
        {loading && <div className="loading">Loading...</div>}

        <div className="weather-content">
          {currentWeather && <CurrentWeather data={currentWeather} />}
        </div>
      </main>
    </div>
  );
}

export default App;
