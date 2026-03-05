import { Injectable } from '@angular/core';
import { Cita } from '../models/cita.model';

@Injectable({
  providedIn: 'root'
})
export class CitaService {
 citas:any[] = [];  // aquí se guardan las citas

  constructor() { }

  // obtener todas las citas
  getCitas(){
    return this.citas;
  }

  // agregar una nueva cita
  agregarCita(cita:any){
    this.citas.push(cita);
  }
}