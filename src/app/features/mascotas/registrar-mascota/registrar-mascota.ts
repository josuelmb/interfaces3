import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MascotaService } from '../services/mascota';

@Component({
  selector: 'app-registrar-mascota',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './registrar-mascota.html'
})
export class RegistrarMascotaComponent implements OnInit {

  formMascota!: FormGroup

  constructor(
    private fb: FormBuilder,
    private mascotaService: MascotaService
  ){}

  ngOnInit(){

    this.formMascota = this.fb.group({

      nombre:['',Validators.required],
      especie:['',Validators.required],
      raza:[''],
      edad:['',[Validators.required,Validators.min(0)]],
      propietario:['',Validators.required]

    })

  }

  registrarMascota(){

    if(this.formMascota.valid){

      this.mascotaService.agregarMascota(this.formMascota.value)

      console.log("Mascota registrada")

      this.formMascota.reset()

    }

  }

}