import { Geolocation } from '@capacitor/geolocation';

export interface Coordenadas {
  latitud: number;
  longitud: number;
}

export class GPSService {
  async obtenerUbicacion(): Promise<Coordenadas> {
    try {
      const position = await Geolocation.getCurrentPosition();
      return {
        latitud: position.coords.latitude,
        longitud: position.coords.longitude,
      };
    } catch (e) {
      throw new Error('No se pudo obtener ubicación');
    }
  }
}