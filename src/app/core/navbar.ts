import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  styles: [
    `
      .nav {
        position: sticky;
        top: 0;
        background: #fff;
        z-index: 50;
        border-bottom: 1px solid var(--silver);
      }
      .nav-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 70px;
      }
      nav a {
        margin: 0 12px;
        color: var(--text);
        text-decoration: none;
      }
      nav a.active {
        color: var(--primary);
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 10px;
      }
    `,
  ],
  template: `
    <header class="nav">
      <div class="container nav-inner">
        <a routerLink="/" class="brand" aria-label="Inicio">
          <img src="/assets/logo-karol.png" alt="Karol Téllez" height="70" />
        </a>
        <nav>
          <a routerLink="/servicios" routerLinkActive="active">Servicios</a>
          <a routerLink="/casos" routerLinkActive="active">Casos</a>
          <a routerLink="/sobre-karol" routerLinkActive="active">Sobre mí</a>
          <a routerLink="/contacto" class="btn">Agendar consultoría</a>
        </nav>
      </div>
    </header>
  `,
})
export class Navbar {}
