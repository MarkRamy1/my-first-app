import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'roman',
  standalone: true
})
export class RomanPipe implements PipeTransform {
  transform(value: number|string|null|undefined): string {
    if (value === null || value === undefined) {
      return '';
    };
    let num = Number(value);
    if (isNaN(num) || num <= 0) {
      return 'Invalid';
    };
    const lookup: { [key: string]: number } = {
      M: 1000,
      CM: 900,
      D: 500,
      CD: 400,
      C: 100,
      XC: 90,
      L: 50,
      XL: 40,
      X: 10,
      IX: 9,
      V: 5,
      IV: 4,
      I: 1
    };
    let roman = '';
    for (const key in lookup) {
      while (num >= lookup[key]) {
        roman += key;
        num -= lookup[key];
      }
    }
    return roman;
  }
}
