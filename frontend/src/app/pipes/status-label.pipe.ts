import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'statusLabel', standalone: true })
export class StatusLabelPipe implements PipeTransform {
  transform(value: string): string {
    const labels: Record<string, string> = {
      primerrecordatorio: 'Primer Recordatorio',
      segundorecordatorio: 'Segundo Recordatorio',
      desactivado: 'Desactivado',
      pagada: 'Pagada',
    };
    return labels[value] || value;
  }
}
