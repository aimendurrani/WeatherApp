import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { WeatherService } from '../../services/weather.service';

@Component({
  selector: 'app-forecast-card',
  standalone: true,
  imports: [CommonModule, CardModule],
  // providers: [WeatherService],
  templateUrl: './forecast-card.component.html',
  styleUrls: ['./forecast-card.component.css']
})
export class ForecastCardComponent {
  @Input() forecast: any;

  constructor(private weatherService: WeatherService) { }

  //daily forecast array
  get dailyForecast() {
    if (!this.forecast?.daily) return []
    return this.forecast.daily.time
      .map((date: string, i: number) => ({
        date: new Date(date),
        max: this.forecast.daily.temperature_2m_max[i],
        min: this.forecast.daily.temperature_2m_min[i],
        code: this.forecast.daily.weathercode[i]
      }))
      .slice(0, 5); //first 5 days
  }

  getWeatherEmoji(code: number): string {
    return this.weatherService.getWeatherEmoji(code);
  }

  getDayName(date: Date, index: number): string {
    if (index === 0) return 'Today';
    return date.toLocaleDateString('en-PK', {
      weekday: 'short',
      timeZone: 'Asia/Karachi'
    });
  }

  getFullDate(date: Date): string {
    return date.toLocaleDateString('en-PK', {
      day: 'numeric',
      month: 'short',
      timeZone: 'Asia/Karachi'
    });
  }
}
