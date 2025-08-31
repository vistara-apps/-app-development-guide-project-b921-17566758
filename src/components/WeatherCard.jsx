import { Cloud, Sun, CloudRain } from 'lucide-react';

export default function WeatherCard({ weather }) {
  const getWeatherIcon = (condition) => {
    switch (condition?.toLowerCase()) {
      case 'sunny':
      case 'clear':
        return <Sun className="w-6 h-6 text-yellow-500" />;
      case 'rainy':
      case 'rain':
        return <CloudRain className="w-6 h-6 text-blue-500" />;
      default:
        return <Cloud className="w-6 h-6 text-gray-500" />;
    }
  };

  const defaultWeather = {
    temperature: 24,
    humidity: 65,
    condition: 'Partly Cloudy',
    location: 'San Francisco, CA'
  };

  const currentWeather = weather || defaultWeather;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-text-primary">Current Weather</h4>
        {getWeatherIcon(currentWeather.condition)}
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-text-secondary">Temperature</span>
          <span className="font-medium">{currentWeather.temperature}°C</span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-secondary">Humidity</span>
          <span className="font-medium">{currentWeather.humidity}%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-secondary">Condition</span>
          <span className="font-medium">{currentWeather.condition}</span>
        </div>
      </div>
      
      <div className="mt-4 p-3 bg-accent/10 rounded-md">
        <p className="text-sm text-accent">
          Warm weather detected. Goal increased by +300ml today.
        </p>
      </div>
    </div>
  );
}
