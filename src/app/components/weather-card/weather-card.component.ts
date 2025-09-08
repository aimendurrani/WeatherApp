import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { WeatherService } from '../../services/weather.service';

@Component({
  selector: 'app-weather-card',
  standalone: true,
  imports: [CommonModule, CardModule],
  providers: [WeatherService],
  templateUrl: './weather-card.component.html',
  styleUrl: './weather-card.component.css'
})
export class WeatherCardComponent {
  @Input() weather: any

  constructor(private weatherService: WeatherService) { }

  getWeatherEmoji(code: number): string {
    return this.weatherService.getWeatherEmoji(code);
  }
}


