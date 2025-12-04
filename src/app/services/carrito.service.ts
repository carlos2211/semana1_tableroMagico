import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  private storageKey = 'carrito';

  constructor() {}

  private isBrowser(): boolean {
    return typeof window !== 'undefined';
  }

  getCarrito() {
    if (!this.isBrowser()) return []; // SSR → no hay localStorage
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  saveCarrito(items: any[]) {
    if (!this.isBrowser()) return; // SSR → no guardar
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  agregarProducto(producto: any) {
    const carrito = this.getCarrito();

    const existe = carrito.find((p: any) => p.id === producto.id);

    if (existe) {
      existe.cantidad += 1;
    } else {
      carrito.push({ ...producto, cantidad: 1 });
    }

    this.saveCarrito(carrito);
  }

  eliminarProducto(id: number) {
    const carrito = this.getCarrito().filter((p: any) => p.id !== id);
    this.saveCarrito(carrito);
  }

  vaciarCarrito() {
    this.saveCarrito([]);
  }

  obtenerCantidad(): number {
    if (!this.isBrowser()) return 0; // SSR → 0
    return this.getCarrito().reduce((acc: number, item: any) => acc + item.cantidad, 0);
  }
}
