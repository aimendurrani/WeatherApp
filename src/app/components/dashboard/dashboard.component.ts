import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../../services/weather.service';
import { FormsModule } from '@angular/forms';

//primeng
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

//components
import { WeatherCardComponent } from '../weather-card/weather-card.component';
import { ForecastCardComponent } from '../forecast-card/forecast-card.component';
import { HighlightsCardComponent } from '../highlights-card/highlights-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    InputTextModule,
    FormsModule,
    FloatLabelModule,
    ButtonModule,
    CardModule,
    WeatherCardComponent,
    HighlightsCardComponent,
    ForecastCardComponent
  ],
  providers: [WeatherService],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  city: string = "";
  savedCities: string[] = [];
  weatherData: any = null;

  constructor(private weatherService: WeatherService) { }

  searchCity() {
    if (!this.city) {
      return
    }

    //get coordinates
    this.weatherService.getCoordinates(this.city).subscribe((geoData) => {
      if (geoData && geoData.results && geoData.results.length > 0) {
        const lat = geoData.results[0].latitude
        const lon = geoData.results[0].longitude

        this.weatherService.getWeather(lat, lon).subscribe(
          (data) => {
            this.weatherData = data;
            console.log('Search weather data:', data);
          },
          (error) => {
            console.error('Error fetching weather data:', error);
          }
        )
      }

      else {
        console.warn('City not found!')
      }

      (error: any) => {
        console.error('Error fetching coordinates:', error);
      }
    })
  }

  saveCity() {
    if (this.city && this.weatherData?.current_weather) {
      const temp = this.weatherData.current_weather.temperature;
      const code = this.weatherData.current_weather.weathercode;
      const emoji = this.weatherService.getWeatherEmoji(code);

      const pushCity = `${this.city} ${emoji} ${temp}°C`;
      if (!this.savedCities.includes(pushCity)) {
        this.savedCities.push(pushCity);
      }
    }
  }
}