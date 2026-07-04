import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private router = inject(Router)

  authState: 'unauthenticated' | 'guest' | 'admin' = 'unauthenticated'
  showLoginOptions = false

  irTailwind(): void {
    this.router.navigate(['tailwind'])
  }

  iniciarSesion(): void {
    this.showLoginOptions = !this.showLoginOptions
  }

  loginInvitado(): void {
    this.authState = 'guest'
    this.showLoginOptions = false
  }

  loginAdministrador(): void {
    this.authState = 'admin'
    this.showLoginOptions = false
  }

  cerrarSesion(): void {
    this.authState = 'unauthenticated'
    this.showLoginOptions = false
  }

}
