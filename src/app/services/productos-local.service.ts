import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductosLocalService {

  private key = 'productos-admin';
  private remoteUrl = 'https://carlos2211.github.io/api-productos/productos.json';

  constructor(private http: HttpClient) {}


async cargarProductosInicial() {


  const local = localStorage.getItem(this.key);

  if (local && JSON.parse(local).length > 0) {
    return JSON.parse(local);
  }

  try {
    // Si NO existe localStorage → cargar desde GitHub Pages
    const productosRemotos = await fetch(this.remoteUrl).then(res => res.json());

    // Guardar en LocalStorage
    localStorage.setItem(this.key, JSON.stringify(productosRemotos));

    return productosRemotos;

  } catch (error) {
    console.error("Error cargando productos desde GitHub:", error);
    return [];
  }
}


  getProductos() {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  guardarProductos(productos: any[]) {
    localStorage.setItem(this.key, JSON.stringify(productos));
  }

  agregarProducto(producto: any) {
    const productos = this.getProductos();
    productos.push(producto);
    this.guardarProductos(productos);
  }

  editarProducto(productoEditado: any) {
    const productos = this.getProductos().map((p:any) =>
      p.id === productoEditado.id ? productoEditado : p
    );
    this.guardarProductos(productos);
  }

  eliminarProducto(id: number) {
    const productos = this.getProductos().filter((p:any) => p.id !== id);
    this.guardarProductos(productos);
  }
}
