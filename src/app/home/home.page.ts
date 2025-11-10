import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonText } from '@ionic/angular/standalone';

import {
  IonHeader, IonToolbar, IonTitle, IonButtons, IonButton,
  IonContent, IonItem, IonLabel, IonInput, IonRouterOutlet,IonFooter
} from '@ionic/angular/standalone';
import { UserStateService } from '../core/user-state.service';
import { CounterComponent } from '../components/counter/counter.component';
import { CalculadoraComponent } from '../components/calculadora/calculadora.component';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [
    CommonModule, FormsModule, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonButton,
    IonContent, IonItem, IonLabel, IonInput, IonRouterOutlet,
    CounterComponent, IonFooter, CalculadoraComponent, IonText,IonButton
  ],
  templateUrl: './home.page.html'
})
export class HomePage {
  //private state = inject(UserStateService);

  // Título que viaja a otras vistas (padre → hijos por servicio, como antes)
 // titulo = this.state.headerTitle();

  // Contador gestionado en el padre y mostrado en el hijo
  valor1!: number;
  valor2!: number;
  resultado: string = '';

  parentCount = 0;

  // Mensaje cuando el hijo alcanza una decena
  milestoneMsg = '';

  /*onTituloChange(v: string) {
    this.titulo = v;
    this.state.setHeaderTitle(v);
  }*/

  incrementFromParent() {
    this.parentCount++;
  }

  onMilestoneReached(n: number) {
    this.milestoneMsg = `Ha llegado al ${n}`;
    // (Opcional) limpiar el mensaje a los X segundos:
    setTimeout(() => this.milestoneMsg = '', 3000);
  }

  mostrarResultado(res: string) {
    this.resultado = res;
  }
}
