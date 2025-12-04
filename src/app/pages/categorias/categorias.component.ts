import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { CarritoService } from '../../services/carrito.service';
import Swal from 'sweetalert2';
import { JsonService } from '../../services/json';
import { combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
  imagen: string;
}

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './categorias.component.html',
  styleUrls: ['./categorias.component.scss']
})
export class CategoriasComponent implements OnInit {

  slug = '';
  titulo = '';
  productosFiltrados: Producto[] = [];
  productos: Producto[] = [];

  constructor(
    private route: ActivatedRoute,
    private carrito: CarritoService,
    private jsonService: JsonService
  ) {}

  ngOnInit() {

    const productos$ = this.jsonService.getProductos();
    const slug$ = this.route.paramMap.pipe(
      map(params => params.get('slug') ?? '')
    );

    combineLatest([productos$, slug$]).subscribe(([productos, slug]) => {

      this.slug = slug;
      this.productos = productos;

      const titulos: any = {
        estrategia: 'Juegos de Estrategia',
        familiares: 'Juegos Familiares',
        cartas: 'Juegos de Cartas'
      };

      this.titulo = titulos[slug] || 'Categoría';

      this.productosFiltrados = productos.filter((p: Producto) => p.categoria === slug);

    });

  }

  agregarAlCarrito(producto: Producto) {
    this.carrito.agregarProducto(producto);

    Swal.fire({
      title: 'Producto agregado',
      text: `${producto.nombre} se añadió al carrito.`,
      icon: 'success',
      timer: 1200,
      showConfirmButton: false
    });
  }

}
