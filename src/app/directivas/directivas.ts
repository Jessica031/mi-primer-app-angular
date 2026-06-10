import { Component } from '@angular/core';

interface Mascota{
  raza:string,
  nombre:string,
  edad:number
}
@Component({
  selector: 'app-directivas',
  imports: [],
  templateUrl: './directivas.html',
})
export class Directivas {
  isLoggen: boolean =true;

  nombre: string ="Jessica"

  lenguajes:any[] =['Python', 'JavaScript','Java','C#','C++', 'Typescript', 'PHP'];

  misMascotas:Mascota[]=[
    {raza:'Labrador', nombre:'Max', edad:5},
    {raza:'Bulldog', nombre:'Bella', edad:3},
    {raza:'Poodle', nombre:'Charlie', edad:2},
    {raza:'Beagle', nombre:'Lucy', edad:4},
    {raza:'Chihuahua', nombre:'Rocky', edad:9},
    {raza:'Coballo', nombre:'Daisy', edad:2},
    {raza:'Gato', nombre:'Mia', edad:3},
    {raza:'Caballo', nombre:'Tornado', edad:8},
  ]
}
