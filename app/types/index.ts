export interface FireRiskData {
  id: string;
  lat: number;
  lon: number;
  riskLevel: number;
  /** Calibrated ML probability (0-1). Drives tier classification/coloring. */
  riskProbability: number;
  location: string;
  province: string;
  lastUpdated?: string;
  temperature?: number;
  humidity?: number;
  windSpeed?: number;
  pressure?: number;

  dangerClass?: string;
  colorCode?: string;
  historicalFireZone?: boolean;
  fireWeatherIndices?: {
    ffmc: number;
    dmc: number;
    dc: number;
    isi: number;
    bui: number;
    fwi: number;
    dsr: number;
  };
  weatherFeatures?: {
    temperature: number;
    humidity: number;
    windSpeed: number;
    pressure: number;
    precip24h: number;
    isHot: boolean;
    isDry: boolean;
    isWindy: boolean;
    hasRecentPrecip: boolean;
  };
}

// API Error interface
export interface ApiError {
  code: string;
  message: string;
  details?: unknown;
}
