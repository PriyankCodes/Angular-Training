import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'meterToKm'
})
export class MeterToKmPipe implements PipeTransform {
  transform(value: number): string {
 
    const kilometers = value / 1000;
    return `${kilometers} km`;
  }
}
