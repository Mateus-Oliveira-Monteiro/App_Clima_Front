import { useState } from 'react';
import './App.css';

const weatherMap = {
  cl: { icon: '☀️', desc: 'Céu Claro' },
  ps: { icon: '🌤️', desc: 'Predomínio de Sol' },
  pn: { icon: '⛅', desc: 'Parcialmente Nublado' },
  n: { icon: '☁️', desc: 'Nublado' },
  e: { icon: '☁️', desc: 'Encoberto' },
  nv: { icon: '🌫️', desc: 'Nevoeiro' },
  c: { icon: '🌧️', desc: 'Chuva' },
  ch: { icon: '🌧️', desc: 'Chuvoso' },
  cv: { icon: '🌦️', desc: 'Chuvisco' },
  ci: { icon: '🌦️', desc: 'Chuvas Isoladas' },
  ec: { icon: '🌦️', desc: 'Encoberto com Chuvas' },
  in: { icon: '🌦️', desc: 'Instável' },
  pp: { icon: '🌦️', desc: 'Poss. Pancadas de Chuva' },
  cm: { icon: '🌦️', desc: 'Chuva pela Manhã' },
  cn: { icon: '🌧️', desc: 'Chuva a Noite' },
  pt: { icon: '⛈️', desc: 'Pancadas de Chuva a Tarde' },
  pm: { icon: '⛈️', desc: 'Pancadas de Chuva pela Manhã' },
  np: { icon: '⛈️', desc: 'Nublado e Pancadas' },
  pc: { icon: '⛈️', desc: 'Pancadas de Chuva' },
  t: { icon: '🌩️', desc: 'Tempestade' },
  g: { icon: '❄️', desc: 'Geada' },
  ne: { icon: '🌨️', desc: 'Neve' },
  nd: { icon: '❓', desc: 'Não Definido' },
};

const getWeatherInfo = (sigla) => {
  return weatherMap[sigla] || { icon: '⛅', desc: 'Desconhecido' };
};

const API_URL = 'http://localhost:8080/api';

function App() {
  const [query, setQuery] = useState('');
  const [cities, setCities] = useState([]);
  const [selectedCityId, setSelectedCityId] = useState('');
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchCities = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_URL}/cidades?query=${encodeURIComponent(query)}`);
      if (!response.ok) throw new Error('Erro ao buscar cidades');
      const data = await response.json();
      setCities(data);
      if (data.length === 0) setError('Nenhuma cidade encontrada.');
      if (data.length === 1) {
        setSelectedCityId(data[0].id.toString());
        fetchForecast(data[0].id);
      }
    } catch (err) {
      setError('Falha de conexão com o servidor. Verifique se o backend está rodando.');
    } finally {
      setLoading(false);
    }
  };

  const handleCitySelect = (e) => {
    const id = e.target.value;
    setSelectedCityId(id);
    if (id) {
      fetchForecast(id);
    } else {
      setForecast(null);
    }
  };

  const fetchForecast = async (id) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_URL}/previsao?cidadeId=${id}`);
      if (!response.ok) throw new Error('Erro ao buscar previsão');
      const data = await response.json();
      setForecast(data);
    } catch (err) {
      setError('Falha ao obter dados da previsão.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Clima App</h1>
        <p>Previsão para 7 dias do INPE</p>
      </header>

      <div className="search-section">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Digite o nome da cidade..." 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && searchCities()}
        />
        <button className="search-button" onClick={searchCities}>Buscar</button>
      </div>

      {cities.length > 1 && (
        <select className="city-select" value={selectedCityId} onChange={handleCitySelect}>
          <option value="">Selecione a cidade correta...</option>
          {cities.map(city => (
            <option key={city.id} value={city.id}>{city.nome} - {city.uf}</option>
          ))}
        </select>
      )}

      {loading && <div className="loading">Carregando...</div>}
      {error && <div className="loading" style={{color: '#f87171'}}>{error}</div>}

      {forecast && !loading && (
        <div className="weather-container">
          {/* Hoje */}
          <div className="glass-panel current-weather">
            <h2>{forecast.nome} - {forecast.uf}</h2>
            <p>Previsão para Hoje ({new Date(forecast.previsoes[0].dia + 'T12:00:00').toLocaleDateString('pt-BR')})</p>
            
            <div className="current-icon">
              {getWeatherInfo(forecast.previsoes[0].tempo).icon}
            </div>
            <h3>{getWeatherInfo(forecast.previsoes[0].tempo).desc}</h3>
            
            <div className="current-temp-container">
              <div className="temp-item">
                <span className="temp-label">Mínima</span>
                <span className="temp-value min">{forecast.previsoes[0].minima}°</span>
              </div>
              <div className="temp-item">
                <span className="temp-label">Máxima</span>
                <span className="temp-value max">{forecast.previsoes[0].maxima}°</span>
              </div>
            </div>
            {forecast.previsoes[0].iuv && <p style={{marginTop: '1rem'}}>Índice UV: {forecast.previsoes[0].iuv}</p>}
          </div>

          {/* Proximos 6 dias */}
          <div className="forecast-grid">
            {forecast.previsoes.slice(1).map((prev, index) => (
              <div key={index} className="glass-panel forecast-card">
                <div className="forecast-day">{new Date(prev.dia + 'T12:00:00').toLocaleDateString('pt-BR', {weekday: 'short', day: '2-digit', month: '2-digit'})}</div>
                <div className="forecast-icon" title={getWeatherInfo(prev.tempo).desc}>
                  {getWeatherInfo(prev.tempo).icon}
                </div>
                <div className="forecast-temps">
                  <span className="min">{prev.minima}°</span>
                  <span className="max">{prev.maxima}°</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
