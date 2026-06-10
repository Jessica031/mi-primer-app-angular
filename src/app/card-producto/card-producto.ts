import { Component, input, output } from '@angular/core';
//import { Producto } from '../catalogo/catalogo';
import { Producto } from '../models/producto-model';

interface Carrito {
  precio: number;
}

@Component({
  selector: 'app-card-producto',
  imports: [],
  templateUrl: './card-producto.html',
})

export class CardProducto {
  producto = input.required <Producto>(); //Agregar la Interfaz Producto luego de crearla en el Catalogo

  agregarCarrito = output<Carrito>(); //Emite el evento al hacer click en el botón "Agregar al carrito" al componente padre (Catalogo)

  agregarAlCarrito(productos: Producto):void {
    this.agregarCarrito.emit({ 
      precio: productos.precio 
    });
  }
}
