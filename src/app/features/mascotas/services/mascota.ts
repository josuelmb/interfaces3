import { Injectable } from '@angular/core';
import { Mascota } from '../models/mascota.model';
//servicios maneja datos,conecta APIS,comparte info con componentes,logica
@Injectable({
  providedIn: 'root'
})
export class MascotaService {

  mascotas:Mascota[]=[]

  getMascotas(){
    return this.mascotas
  }

  agregarMascota(mascota:Mascota){
    this.mascotas.push(mascota)
  }

}