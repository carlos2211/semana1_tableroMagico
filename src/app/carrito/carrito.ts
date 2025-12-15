import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { CarritoService } from '../services/carrito.service';
import { Router } from '@angular/router';

/**
 * @description
 * Componente del carrito de compras.
 *
 * Permite visualizar, eliminar productos y vaciar el carrito.
 */

@Component({
  selector: 'app-carrito',
  standalone: true,
  templateUrl: './carrito.html',
  styleUrls: ['./carrito.scss'],
  imports: [NgFor, NgIf],
})
export class CarritoComponent implements OnInit {
  items: any[] = [];
  total = 0;

  constructor(private carrito: CarritoService, private router: Router) {}

  ngOnInit(): void {
    this.cargarCarrito();
  }

  cargarCarrito() {
    this.items = this.carrito.getCarrito();
    this.total = this.items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  }

  eliminar(id: number) {
    this.carrito.eliminarProducto(id);
    this.cargarCarrito();
  }

  vaciar() {
    this.carrito.vaciarCarrito();
    this.cargarCarrito();
  }

  finalizarCompra() {
    // aquí podrías vaciar el carrito
    this.carrito.vaciarCarrito();

    // redirección a compra exitosa
    this.router.navigate(['/compra-exitosa']);
  }
}
