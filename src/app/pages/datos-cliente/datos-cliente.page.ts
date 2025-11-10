import { Component, OnInit } from '@angular/core';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models/cliente';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-datos-cliente',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent
  ],
  templateUrl: './datos-cliente.page.html',
  styleUrls: ['./datos-cliente.page.scss']
})
export class DatosClientePage implements OnInit {
  cliente!: Cliente;

constructor(private clienteService: ClienteService) {}

ngOnInit() {
  this.cliente = this.clienteService.getCliente();
  console.log('Cliente recuperado:', this.cliente);
}



}

