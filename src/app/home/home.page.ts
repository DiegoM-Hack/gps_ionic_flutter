import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { IonButton, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { Coordenadas, GPSService } from '../service/gps';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButton],
})
export class HomePage {
  gpsService: GPSService;
  coordenadas: Coordenadas | null = null;
  cargando = false;
  errorMensaje = '';

  constructor() {
    this.gpsService = new GPSService();
  }

  async obtenerCoordenadas() {
    this.cargando = true;
    this.errorMensaje = '';
    this.coordenadas = null;

    try {
      this.coordenadas = await this.gpsService.obtenerUbicacion();
    } catch (error) {
      this.errorMensaje = error instanceof Error ? error.message : 'Error desconocido';
    } finally {
      this.cargando = false;
    }
  }
}
