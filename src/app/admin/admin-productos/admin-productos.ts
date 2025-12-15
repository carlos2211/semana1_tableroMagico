import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { ProductosLocalService } from '../../services/productos-local.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-admin-productos',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, CurrencyPipe],
  templateUrl: './admin-productos.html',
  styleUrls: ['./admin-productos.scss'],
})
export class AdminProductosComponent implements OnInit {
  productos: any[] = [];
  modoEdicion = false;

  // Producto temporal (para agregar / editar)
  producto = {
    id: 0,
    nombre: '',
    precio: 0,
    categoria: '',
    imagen: '',
  };

  constructor(private productosLocal: ProductosLocalService) {}

  async ngOnInit() {
    this.productos = await this.productosLocal.cargarProductosInicial();
    console.log('PRODUCTOS ADMIN:', this.productos);
  }

  cargarProductos() {
    this.productos = this.productosLocal.getProductos();
  }

  resetFormulario() {
    this.producto = { id: 0, nombre: '', precio: 0, categoria: '', imagen: '' };
    this.modoEdicion = false;
  }

  agregarProducto() {
    this.producto.id = Date.now(); // ID único
    this.productosLocal.agregarProducto(this.producto);
    this.resetFormulario();
    this.cargarProductos();
  }

  editar(p: any) {
    this.producto = { ...p };
    this.modoEdicion = true;
  }

  guardarEdicion() {
    this.productosLocal.editarProducto(this.producto);
    this.resetFormulario();
    this.cargarProductos();
  }

  eliminar(id: number) {
    this.productosLocal.eliminarProducto(id);
    this.cargarProductos();
  }
}
