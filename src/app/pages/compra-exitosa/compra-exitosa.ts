import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-compra-exitosa',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './compra-exitosa.html',
  styleUrls: ['./compra-exitosa.scss']
})
export class CompraExitosaComponent {

  numeroPedido = Math.floor(Math.random() * 90000) + 10000;
  fecha = new Date().toLocaleDateString();

}
