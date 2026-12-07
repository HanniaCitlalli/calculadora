import { TestBed } from '@angular/core/testing';
import { CalculadoraComponent } from './calculadora.component';

describe('CalculadoraComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculadoraComponent],
    }).compileComponents();
  });

  it('should calculate an operation using the keypad', async () => {
    const fixture = TestBed.createComponent(CalculadoraComponent);
    await fixture.whenStable();
    const buttons = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('button'),
    );
    const press = (label: string): void => {
      const button = buttons.find((item) => item.textContent?.trim() === label);
      if (!button) {
        throw new Error(`Button "${label}" was not found`);
      }
      button.click();
      fixture.detectChanges();
    };

    press('2');
    press('+');
    press('3');
    press('=');

    expect(fixture.nativeElement.querySelector('output')?.textContent.trim()).toBe('5');
  });

  it('should show a division-by-zero error and allow clearing it', async () => {
    const fixture = TestBed.createComponent(CalculadoraComponent);
    await fixture.whenStable();
    const component = fixture.componentInstance;
    const buttons = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('button'),
    );
    const press = (label: string): void => {
      const button = buttons.find((item) => item.textContent?.trim() === label);
      if (!button) {
        throw new Error(`Button "${label}" was not found`);
      }
      button.click();
      fixture.detectChanges();
    };

    press('8');
    press('÷');
    press('0');
    press('=');

    expect(component.pantalla).toBe('No se puede dividir entre cero');
    expect(fixture.nativeElement.querySelector('output')?.classList).toContain('display-error');

    press('Borrar');
    press('9');

    expect(component.pantalla).toBe('9');
  });
});
