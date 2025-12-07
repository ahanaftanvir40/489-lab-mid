export interface Landmark {
  id: string;
  title: string;
  latitude: number;
  longitude: number;
  image: string;
  description?: string;
  createdAt: string;
}

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
}

export interface LandmarkFormData {
  title: string;
  latitude: string;
  longitude: string;
  image: string;
  description?: string;
}
