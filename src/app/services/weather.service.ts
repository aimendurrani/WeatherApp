import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private baseUrl = 'https://api.open-meteo.com/v1/forecast'

  constructor(private http: HttpClient) { }

  getCoordinates(city: string) {
    const geoUrl = 'https://geocoding-api.open-meteo.com/v1/search'

    const params = { name: city, count: 1 }
    return this.http.get<any>(geoUrl, { params })
  }

  getWeather(lat: number, lon: number): Observable<any> {
    const params = {
      latitude: lat,
      longitude: lon,
      current_weather: true,
      daily: [
        'temperature_2m_max',
        'temperature_2m_min',
        'precipitation_sum',
        'windspeed_10m_max',
        'weathercode',
        'sunrise',
        'sunset',
        'relative_humidity_2m_max'
      ],
      timezone: 'auto'
    };
    return this.http.get(this.baseUrl, { params });
  }

  // Map weather codes to emoji
  getWeatherEmoji(code: number): string {
    if ([0].includes(code)) return '☀️'; // clear
    if ([1, 2, 3].includes(code)) return '⛅'; // cloudy
    if ([45, 48].includes(code)) return '🌫️'; // fog
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return '🌧️'; // rain
    if ([71, 73, 75, 77, 85, 86].includes(code)) return '❄️'; // snow
    if ([95, 96, 99].includes(code)) return '⛈️'; // thunderstorm
    return '❓';
  }
}