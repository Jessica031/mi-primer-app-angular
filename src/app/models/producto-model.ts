import { Component, input, output } from '@angular/core';
import { CardProducto } from '../card-producto/card-producto';


export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  imagen: string;
}

@Component({
  selector: 'app-catalogo',
  imports: [CardProducto],
  templateUrl: './catalogo.html',
})

export class Catalogo {

}