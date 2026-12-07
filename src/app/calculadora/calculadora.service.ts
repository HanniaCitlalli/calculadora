import { Injectable } from '@angular/core';

export type Operador = '+' | '-' | '*' | '/';

export type ResultadoOperacion =
  | { ok: true; valor: number }
  | { ok: false; error: 'division-por-cero' };

@Injectable({ providedIn: 'root' })
export class CalculadoraService {
  calcular(izquierda: number, derecha: number, operador: Operador): ResultadoOperacion {
    if (operador === '/' && derecha === 0) {
      return { ok: false, error: 'division-por-cero' };
    }

    let valor: number;
    switch (operador) {
      case '+':
        valor = izquierda + derecha;
        break;
      case '-':
        valor = izquierda - derecha;
        break;
      case '*':
        valor = izquierda * derecha;
        break;
      case '/':
        valor = izquierda / derecha;
        break;
    }

    return { ok: true, valor };
  }
}
