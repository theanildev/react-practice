import React, { useState } from 'react';

const WEATHER_DATA = [
  {
    city: 'San Francisco',
    country: 'USA',
    condition: 'Partly Cloudy',
    icon: '⛅',
    tempC: 17,
    feelsLikeC: 16,
    humidity: 68,
    windKph: 21,
    uv: 5,
    accent: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
    forecast: [
      { day: 'Mon', icon: '⛅', highC: 18, lowC: 12, label: 'Breezy' },
      { day: 'Tue', icon: '☀️', highC: 20, lowC: 13, label: 'Sunny' },
      { day: 'Wed', icon: '🌫️', highC: 16, lowC: 11, label: 'Foggy' },
      { day: 'Thu', icon: '⛅', highC: 17, lowC: 12, label: 'Cloudy' },
      { day: 'Fri', icon: '☀️', highC: 21, lowC: 13, label: 'Clear' },
    ],
  },
  {
    city: 'Tokyo',
    country: 'Japan',
    condition: 'Sunny',
    icon: '☀️',
    tempC: 22,
    feelsLikeC: 22,
    humidity: 48,
    windKph: 14,
    uv: 7,
    accent: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    forecast: [
      { day: 'Mon', icon: '☀️', highC: 23, lowC: 14, label: 'Clear' },
      { day: 'Tue', icon: '⛅', highC: 21, lowC: 15, label: 'Mild' },
      { day: 'Wed', icon: '🌧️', highC: 18, lowC: 13, label: 'Showers' },
      { day: 'Thu', icon: '⛅', highC: 20, lowC: 14, label: 'Partly Cloudy' },
      { day: 'Fri', icon: '☀️', highC: 24, lowC: 16, label: 'Warm' },
    ],
  },
  {
    city: 'London',
    country: 'UK',
    condition: 'Light Rain',
    icon: '🌧️',
    tempC: 14,
    feelsLikeC: 12,
    humidity: 82,
    windKph: 24,
    uv: 2,
    accent: 'linear-gradient(135deg, #475569, #334155)',
    forecast: [
      { day: 'Mon', icon: '🌧️', highC: 14, lowC: 9, label: 'Rain' },
      { day: 'Tue', icon: '☁️', highC: 15, lowC: 10, label: 'Overcast' },
      { day: 'Wed', icon: '⛅', highC: 16, lowC: 10, label: 'Breaks' },
      { day: 'Thu', icon: '🌦️', highC: 13, lowC: 8, label: 'Drizzle' },
      { day: 'Fri', icon: '⛅', highC: 15, lowC: 9, label: 'Cool' },
    ],
  },
  {
    city: 'New York',
    country: 'USA',
    condition: 'Clear & Crisp',
    icon: '🌤️',
    tempC: 19,
    feelsLikeC: 18,
    humidity: 52,
    windKph: 16,
    uv: 6,
    accent: 'linear-gradient(135deg, #4f46e5, #0ea5e9)',
    forecast: [
      { day: 'Mon', icon: '🌤️', highC: 20, lowC: 11, label: 'Crisp' },
      { day: 'Tue', icon: '☀️', highC: 22, lowC: 13, label: 'Sunny' },
      { day: 'Wed', icon: '☀️', highC: 23, lowC: 14, label: 'Clear' },
      { day: 'Thu', icon: '🌧️', highC: 17, lowC: 10, label: 'Rain' },
      { day: 'Fri', icon: '⛅', highC: 18, lowC: 11, label: 'Windy' },
    ],
  },
  {
    city: 'Bengaluru',
    country: 'India',
    condition: 'Warm Breeze',
    icon: '⛅',
    tempC: 28,
    feelsLikeC: 29,
    humidity: 58,
    windKph: 12,
    uv: 8,
    accent: 'linear-gradient(135deg, #059669, #0284c7)',
    forecast: [
      { day: 'Mon', icon: '⛅', highC: 29, lowC: 19, label: 'Pleasant' },
      { day: 'Tue', icon: '🌦️', highC: 27, lowC: 18, label: 'Evening Rain' },
      { day: 'Wed', icon: '☀️', highC: 30, lowC: 19, label: 'Sunny' },
      { day: 'Thu', icon: '⛅', highC: 28, lowC: 18, label: 'Breezy' },
      { day: 'Fri', icon: '⛈️', highC: 26, lowC: 18, label: 'Storms' },
    ],
  },
  {
    city: 'Sydney',
    country: 'Australia',
    condition: 'Sunny & Bright',
    icon: '☀️',
    tempC: 24,
    feelsLikeC: 24,
    humidity: 55,
    windKph: 19,
    uv: 8,
    accent: 'linear-gradient(135deg, #0284c7, #10b981)',
    forecast: [
      { day: 'Mon', icon: '☀️', highC: 25, lowC: 17, label: 'Sunny' },
      { day: 'Tue', icon: '☀️', highC: 26, lowC: 18, label: 'Clear' },
      { day: 'Wed', icon: '⛅', highC: 23, lowC: 16, label: 'Partly Cloudy' },
      { day: 'Thu', icon: '🌦️', highC: 21, lowC: 15, label: 'Showers' },
      { day: 'Fri', icon: '🌤️', highC: 24, lowC: 17, label: 'Mild' },
    ],
  },
];

function formatTemp(tempC, unit) {
  if (unit === 'F') return `${Math.round((tempC * 9) / 5 + 32)}°F`;
  return `${tempC}°C`;
}

export default function Solution() {
  const [selectedCity, setSelectedCity] = useState(WEATHER_DATA[0]);
  const [searchText, setSearchText] = useState('');
  const [unit, setUnit] = useState('C');
  const [notFound, setNotFound] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchText.trim().toLowerCase();
    if (!q) return;
    const match = WEATHER_DATA.find(
      (item) => item.city.toLowerCase().includes(q) || item.country.toLowerCase().includes(q)
    );
    if (match) {
      setSelectedCity(match);
      setNotFound('');
    } else {
      setNotFound(`No mock forecast found for "${searchText}". Pick one of the quick cities below.`);
    }
  };

  return (
    <div className="demo-stack">
      <div className="demo-card">
        <div className="demo-between">
          <div>
            <h3 className="demo-title">Weather Dashboard (Mock Dataset)</h3>
            <p className="demo-subtitle" style={{ marginBottom: 0 }}>
              Search a city or tap a quick pill to switch locations and convert temperatures between °C and °F.
            </p>
          </div>
          <div className="demo-row">
            <button
              className={`demo-pill-btn ${unit === 'C' ? 'active' : ''}`}
              onClick={() => setUnit('C')}
            >
              °C
            </button>
            <button
              className={`demo-pill-btn ${unit === 'F' ? 'active' : ''}`}
              onClick={() => setUnit('F')}
            >
              °F
            </button>
          </div>
        </div>

        <form onSubmit={handleSearch} className="demo-row" style={{ marginTop: 14 }}>
          <input
            className="demo-input"
            style={{ flex: 1, minWidth: 200 }}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search city or country (e.g. Tokyo, UK, India)..."
          />
          <button type="submit" className="demo-btn demo-btn-primary demo-btn-sm">
            Search
          </button>
        </form>

        <div className="demo-row" style={{ marginTop: 10 }}>
          {WEATHER_DATA.map((item) => (
            <button
              key={item.city}
              type="button"
              className={`demo-pill-btn ${selectedCity.city === item.city ? 'active' : ''}`}
              onClick={() => {
                setSelectedCity(item);
                setNotFound('');
                setSearchText('');
              }}
            >
              {item.icon} {item.city}
            </button>
          ))}
        </div>

        {notFound && (
          <div className="demo-alert demo-alert-warning" style={{ marginTop: 12 }}>
            {notFound}
          </div>
        )}
      </div>

      {/* Hero current conditions card */}
      <div
        className="demo-card"
        style={{
          background: selectedCity.accent,
          color: '#fff',
          border: 'none',
          padding: 24,
        }}
      >
        <div className="demo-between">
          <div>
            <div style={{ fontSize: 13, opacity: 0.9 }}>{selectedCity.country}</div>
            <h2 style={{ margin: '2px 0 6px', fontSize: 28 }}>{selectedCity.city}</h2>
            <div style={{ fontSize: 15, opacity: 0.95 }}>
              {selectedCity.icon} {selectedCity.condition}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 48, fontWeight: 700, lineHeight: 1 }}>
              {formatTemp(selectedCity.tempC, unit)}
            </div>
            <div style={{ fontSize: 13, opacity: 0.9, marginTop: 6 }}>
              Feels like {formatTemp(selectedCity.feelsLikeC, unit)}
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: 12,
            marginTop: 20,
            paddingTop: 16,
            borderTop: '1px solid rgba(255,255,255,0.25)',
            fontSize: 13,
          }}
        >
          <div>
            <div style={{ opacity: 0.8 }}>Humidity</div>
            <strong style={{ fontSize: 16 }}>{selectedCity.humidity}%</strong>
          </div>
          <div>
            <div style={{ opacity: 0.8 }}>Wind Speed</div>
            <strong style={{ fontSize: 16 }}>{selectedCity.windKph} km/h</strong>
          </div>
          <div>
            <div style={{ opacity: 0.8 }}>UV Index</div>
            <strong style={{ fontSize: 16 }}>{selectedCity.uv} / 10</strong>
          </div>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div className="demo-card">
        <strong style={{ display: 'block', marginBottom: 12 }}>5-Day Forecast</strong>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: 10,
          }}
        >
          {selectedCity.forecast.map((day) => (
            <div key={day.day} className="demo-card-muted" style={{ textAlign: 'center' }}>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{day.day}</div>
              <div style={{ fontSize: 28, margin: '6px 0' }}>{day.icon}</div>
              <div className="demo-muted" style={{ fontSize: 12, marginBottom: 6 }}>{day.label}</div>
              <div style={{ fontSize: 13 }}>
                <strong>{formatTemp(day.highC, unit)}</strong>{' '}
                <span className="demo-muted">/ {formatTemp(day.lowC, unit)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
