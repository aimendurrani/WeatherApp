import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { WeatherService } from '../../services/weather.service';

@Component({
  selector: 'app-highlights-card',
  standalone: true,
  imports: [CommonModule, CardModule],
  templateUrl: './highlights-card.component.html',
  styleUrls: ['./highlights-card.component.css']
})
export class HighlightsCardComponent {
  @Input() highlightsData: any;
  constructor(private weatherService: WeatherService) { }

  getWeatherEmoji(code: number): string {
    return this.weatherService.getWeatherEmoji(code);
  }
}
