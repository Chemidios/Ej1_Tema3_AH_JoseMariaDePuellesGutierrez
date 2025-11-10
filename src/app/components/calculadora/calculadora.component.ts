import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonButton, IonText } from '@ionic/angular/standalone';

@Component({
  selector: 'app-calculadora',
  templateUrl: './calculadora.component.html',
  styleUrls: ['./calculadora.component.scss'],
   imports: [ IonButton]
})
export class CalculadoraComponent {
  @Input() num1!: number;
  @Input() num2!: number;
  @Output() resultadoEvent = new EventEmitter<string>();

  operar() {
    if (this.num1 == null || this.num2 == null) {
      this.resultadoEvent.emit('Introduce ambos valores');
      return;
    }

    const suma = this.num1 + this.num2;
    const resta = this.num1 - this.num2;
    const mult = this.num1 * this.num2;
    const div = this.num2 !== 0 ? (this.num1 / this.num2).toFixed(2) : '∞';

    const resultado = `Suma: ${suma} | Resta: ${resta} | Mult: ${mult} | Div: ${div}`;
    this.resultadoEvent.emit(resultado);
  }
}
