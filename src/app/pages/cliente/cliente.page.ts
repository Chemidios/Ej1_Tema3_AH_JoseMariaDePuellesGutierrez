import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonItem, IonLabel, IonInput, IonButton } from '@ionic/angular/standalone';
import { Cliente } from '../../models/cliente';
import { ClienteService } from '../../services/cliente.service';



@Component({
  selector: 'app-cliente',
  standalone: true,
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
  ],
  templateUrl: './cliente.page.html',
  styleUrls: ['./cliente.page.scss'],
})
export class ClientePage {
  cliente: Cliente = {
    nombre: '',
    apellido: '',
    email: '',
    nacionalidad: ''
  };
  
  constructor(private router: Router, private clienteService: ClienteService) {}

guardar(formCliente: NgForm) {
  console.log('Formulario enviado', formCliente.value);
  if (formCliente.valid) {
    this.clienteService.setCliente(this.cliente);
    this.router.navigate(['/datos-cliente']);
  } else {
    console.log('Formulario inválido', formCliente.value);
  }
}


}
