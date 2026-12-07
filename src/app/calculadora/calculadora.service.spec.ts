import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  const service = new CalculadoraService();

  it('should calculate the four basic operations', () => {
    expect(service.calcular(8, 3, '+')).toEqual({ ok: true, valor: 11 });
    expect(service.calcular(8, 3, '-')).toEqual({ ok: true, valor: 5 });
    expect(service.calcular(8, 3, '*')).toEqual({ ok: true, valor: 24 });
    expect(service.calcular(8, 2, '/')).toEqual({ ok: true, valor: 4 });
  });

  it('should return an explicit error when dividing by zero', () => {
    expect(service.calcular(8, 0, '/')).toEqual({
      ok: false,
      error: 'division-por-cero',
    });
  });
});
