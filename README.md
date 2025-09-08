# WeatherApp

WeatherApp is a responsive Angular-based application that provides real-time weather information for any city. It allows users to search for locations, view current weather details, track highlights such as wind speed, humidity, sunrise, and sunset, and explore daily forecasts. The app is designed with a clean, modern dark theme and optimized for both desktop and mobile use.

## Live Demo

Access the live application here:
[WeatherApp on Vercel](https://weather-app-inky-six-15.vercel.app/)

## Features

* Search weather by city name
* Get current weather conditions with temperature and icons
* View key weather highlights: wind, humidity, sunrise, and sunset
* Explore 7-day forecast trends
* Keep a history of recently searched cities
* Fully responsive layout for desktop and mobile devices
* Simple and clean dark theme for better readability

## Tech Stack

* **Framework**: Angular
* **Language**: TypeScript
* **Styling**: CSS
* **UI Library**: PrimeNG

## APIs Used

This app uses **Open-Meteo APIs** for fetching weather and location data:

* **Forecast API** – for current conditions and 7-day weather forecast

  * `https://api.open-meteo.com/v1/forecast`
* **Geocoding API** – to get city coordinates (latitude and longitude) by name

  * `https://geocoding-api.open-meteo.com/v1/search`

## Installation and Setup

To run this project locally:

1. Clone the repository:

   ```bash
   git clone https://github.com/aimendurrani/WeatherApp
   ```

2. Navigate into the project directory:

   ```bash
   cd WeatherApp
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Run the development server:

   ```bash
   ng serve
   ```

5. Open your browser and go to:

   ```
   http://localhost:4200/
   ```

## Deployment

The app is deployed on **Vercel**, allowing quick access and testing without setup.

## License

This project is licensed under the **MIT License**.
You are free to use, modify, and distribute this software with attribution.
