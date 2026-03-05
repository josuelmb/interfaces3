import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'estadoCita',
})
export class EstadoCitaPipe implements PipeTransform {

  transform(value: string): string {
    if (value === 'pendiente') {
      return '🟡Pendiente';
    }
    if (value === 'atendida') {
      return '🟢Atendida';
    }
    if (value === 'cancelada') {
      return '🔴Cancelada';
    }
    return '🟠Desconocido';
  }
}
