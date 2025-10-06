import React, { useState, useCallback, FormEvent } from 'react';
import axios from 'axios';

interface WeatherDesc {
  value: string; 
}
interface CurrentCondition {
  temp_C: string; 
  weatherDesc: WeatherDesc[]; 
}
interface WeatherData {
  current_condition: CurrentCondition[];
}

const Bai1: React.FC = () => {
  const [cityNameInput, setCityNameInput] = useState<string>(''); 
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchWeather = useCallback(async (city: string) => {
    if (!city) return;

    setLoading(true);
    setWeather(null);
    
    const encodedCity = encodeURIComponent(city);
    const apiUrl = `https://wttr.in/${encodedCity}?format=j1`;

    try {
        const response = await axios.get<WeatherData>(apiUrl);
        setWeather(response.data);
    } catch (error) {
        console.error("Lỗi khi fetch thời tiết:", error);
    } finally {
        setLoading(false);
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault(); 
    fetchWeather(cityNameInput);
  };
  
  const currentTemp = weather?.current_condition[0]?.temp_C;
  const weatherDescription = weather?.current_condition[0]?.weatherDesc[0]?.value;

  return (
    <div style={{ padding: '20px', border: '2px solid #ddd', borderRadius: '10px', maxWidth: '800px', margin: '0 auto'}}>
      <h1>Thời tiết</h1>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          value={cityNameInput}
          onChange={(e) => setCityNameInput(e.target.value)}
          placeholder="Nhập tên thành phố..." 
          style={{ flexGrow: 1, padding: '8px', fontSize: '16px' }}
        />
        <button 
          type="submit" 
          disabled={loading || !cityNameInput}
          style={{ padding: '8px 15px', fontSize: '16px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >Xem
        </button>
      </form>
      
      {loading && (
        <p style={{ fontWeight: 'bold'}}>Đang tải...</p>
      )}

      {!loading && weather && currentTemp && weatherDescription && (
        <div style={{ marginTop: '20px' }}>
          <h2 style={{ fontSize: '28px', margin: '10px 0' }}>
            Nhiệt độ: {currentTemp}°C
          </h2>
          <p style={{ fontSize: '18px' }}>
            {weatherDescription}
          </p>
        </div>
      )}
    </div>
  );
};

export default Bai1;