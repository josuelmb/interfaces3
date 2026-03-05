export interface Cita {
  id: number
  mascotaId: number
  fecha: Date
  motivo: string
  estado: 'pendiente' | 'atendida' | 'cancelada'
}