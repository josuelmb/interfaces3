import { Routes } from '@angular/router';

import { ListaMascotas } from './features/mascotas/lista-mascotas/lista-mascotas';
import { RegistrarMascotaComponent } from './features/mascotas/registrar-mascota/registrar-mascota';

import { ListaCitas } from './features/citas/lista-citas/lista-citas';
import { AgendarCita } from './features/citas/agendar-cita/agendar-cita';

export const routes: Routes = [

{
path: '',
redirectTo: 'mascotas',
pathMatch: 'full'
},

{
path: 'mascotas',
component: ListaMascotas
},

{
path: 'mascotas/nueva',
component: RegistrarMascotaComponent
},

{
path: 'citas',
component: ListaCitas
},

{
path: 'citas/nueva',
component: AgendarCita
}

];