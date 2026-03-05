import { Component, OnInit } from '@angular/core';
import { EstadoCitaPipe } from '../../../shared/pipes/estado-cita-pipe';
import { CommonModule } from '@angular/common';
import { CitaService } from '../services/cita';

@Component({
  selector: 'app-lista-citas',
  standalone: true,
  imports: [CommonModule, EstadoCitaPipe],
  templateUrl: './lista-citas.html',
  styleUrl: './lista-citas.css',
})
export class ListaCitas implements OnInit {

  citas: any[] = [];   // 👈 AQUÍ se declara la variable

  constructor(private citaService: CitaService){}

  ngOnInit(){
    this.citas = this.citaService.getCitas();
  }

}