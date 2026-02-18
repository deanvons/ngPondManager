export interface WeatherReport {
  location: string;
  timestamp: Date;

  temperature: {
    current: number;
    feelsLike: number;
    min: number;
    max: number;
    unit: 'C' | 'F';
  };

  conditions: {
    summary: string;      // e.g. "Cloudy"
    description: string;  // e.g. "Overcast clouds"
    icon: string;         // e.g. "cloudy"
  };

  wind: {
    speed: number;        // km/h
    direction: string;    // N, NE, etc.
  };

  humidity: number;       // %
  pressure: number;       // hPa
  touched:boolean;
}
