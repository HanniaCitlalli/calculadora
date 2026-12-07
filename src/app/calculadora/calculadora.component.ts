import { Component, inject } from '@angular/core';
import { CalculadoraService, Operador } from './calculadora.service';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  private readonly calculadora = inject(CalculadoraService);
  private valorGuardado: number | null = null;
  private operadorSeleccionado: Operador | null = null;
  private esperandoOperando = false;
  hayError = false;

  pantalla = '0';

  agregarDigito(digito: string): void {
    this.limpiarError();
    if (this.esperandoOperando) {
      this.pantalla = digito;
      this.esperandoOperando = false;
    } else {
      this.pantalla = this.pantalla === '0' ? digito : this.pantalla + digito;
    }
  }

  agregarDecimal(): void {
    this.limpiarError();
    if (this.esperandoOperando) {
      this.pantalla = '0.';
      this.esperandoOperando = false;
    } else if (!this.pantalla.includes('.')) {
      this.pantalla += '.';
    }
  }

  seleccionarOperador(operador: Operador): void {
    if (this.hayError) {
      return;
    }

    if (
      this.operadorSeleccionado !== null &&
      this.valorGuardado !== null &&
      !this.esperandoOperando
    ) {
      const resultado = this.calculadora.calcular(
        this.valorGuardado,
        Number(this.pantalla),
        this.operadorSeleccionado,
      );
      if (!resultado.ok) {
        this.mostrarError();
        return;
      }
      this.pantalla = String(resultado.valor);
    }

    this.valorGuardado = Number(this.pantalla);
    this.operadorSeleccionado = operador;
    this.esperandoOperando = true;
  }

  calcularResultado(): void {
    if (this.hayError || this.operadorSeleccionado === null || this.valorGuardado === null) {
      return;
    }

    const resultado = this.calculadora.calcular(
      this.valorGuardado,
      Number(this.pantalla),
      this.operadorSeleccionado,
    );
    if (!resultado.ok) {
      this.mostrarError();
      return;
    }

    this.pantalla = String(resultado.valor);
    this.valorGuardado = null;
    this.operadorSeleccionado = null;
    this.esperandoOperando = true;
  }

  borrar(): void {
    this.pantalla = '0';
    this.valorGuardado = null;
    this.operadorSeleccionado = null;
    this.esperandoOperando = false;
    this.hayError = false;
  }

  private limpiarError(): void {
    if (this.hayError) {
      this.borrar();
    }
  }

  private mostrarError(): void {
    this.pantalla = 'No se puede dividir entre cero';
    this.valorGuardado = null;
    this.operadorSeleccionado = null;
    this.esperandoOperando = true;
    this.hayError = true;
  }
}
