import { Component, HostListener, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage, DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, NgOptimizedImage], // 👈 sin NgIf/NgFor
  template: `
    <header class="nav">
      <div class="container nav-inner">
        <a routerLink="/" class="brand" aria-label="Inicio">
          <img ngSrc="/assets/logo-karol.png" width="240" height="70" alt="Karol Téllez" />
        </a>

        <!-- Navegación escritorio -->
        <nav class="links desktop" aria-label="Primary">
          <a routerLink="/servicios">Servicios</a>
          <a routerLink="/casos">Casos</a>
          <a routerLink="/sobre-karol">Sobre mí</a>
          <a class="btn small" routerLink="/contacto">Agendar consultoría</a>
        </nav>

        <!-- Botón hamburguesa -->
        <button
          class="nav-toggle"
          type="button"
          [attr.aria-expanded]="open"
          aria-controls="mobile-menu"
          aria-label="Abrir menú"
          (click)="toggle()"
        >
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
      </div>

      <!-- Scrim con @if -->
      @if (open) {
      <div class="scrim" (click)="close()"></div>
      }

      <!-- Drawer móvil -->
      <nav class="drawer" [class.open]="open" id="mobile-menu" aria-label="Menú móvil">
        <a routerLink="/" (click)="close()">Inicio</a>
        <a routerLink="/servicios" (click)="close()">Servicios</a>
        <a routerLink="/casos" (click)="close()">Casos</a>
        <a routerLink="/sobre-karol" (click)="close()">Sobre mí</a>
        <a class="btn" routerLink="/contacto" (click)="close()">Agendar consultoría</a>
      </nav>
    </header>
  `,
  styles: [
    `
      header.nav {
        position: sticky;
        top: 0;
        z-index: 1000;
        background: rgba(255, 255, 255, 0.9);
        backdrop-filter: saturate(180%) blur(8px);
        border-bottom: 1px solid rgba(79, 44, 97, 0.08);
      }
      .nav-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 68px;
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .links.desktop {
        display: flex;
        gap: 18px;
        align-items: center;
      }
      .links.desktop a {
        color: inherit;
      }
      .btn.small {
        padding: 8px 12px;
        font-size: 0.95rem;
      }

      .nav-toggle {
        display: none;
        background: none;
        border: 0;
        padding: 10px;
        margin-right: -6px;
      }
      .nav-toggle .bar {
        display: block;
        width: 24px;
        height: 2px;
        background: #4f2c61;
        margin: 5px 0;
        border-radius: 2px;
        transition: transform 0.2s ease;
      }

      @media (max-width: 960px) {
        .links.desktop {
          display: none;
        }
        .nav-toggle {
          display: block;
        }
      }

      .scrim {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.28);
        backdrop-filter: blur(2px);
        z-index: 1000;
      }

      .drawer {
        position: fixed;
        top: 0;
        right: 0;
        height: 100dvh;
        width: min(84vw, 380px);
        background: #fff;
        box-shadow: -24px 0 48px rgba(0, 0, 0, 0.18);
        padding: max(24px, env(safe-area-inset-top)) 24px 24px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        transform: translateX(100%);
        transition: transform 0.24s ease;
        z-index: 1001;
      }
      .drawer.open {
        transform: translateX(0);
      }
      .drawer a {
        padding: 12px 6px;
        font-size: 1.05rem;
      }
      .drawer .btn {
        align-self: stretch;
        text-align: center;
        margin-top: 6px;
      }

      @media (max-width: 420px) {
        header.nav .brand img {
          width: 104px;
          height: auto;
        }
      }
    `,
  ],
})
export class Navbar {
  open = false;
  private doc = inject(DOCUMENT);
  private scrollY = 0;

  toggle() {
    this.open ? this.close() : this.openMenu();
  }

  openMenu() {
    this.open = true;
    // guarda la posición actual
    this.scrollY = window.scrollY || this.doc.documentElement.scrollTop || 0;

    // bloquea scroll en html y body
    this.doc.documentElement.classList.add('drawer-open');
    this.doc.body.classList.add('drawer-open');

    // técnica "body fixed" para que no salte la página
    this.doc.body.style.position = 'fixed';
    this.doc.body.style.top = `-${this.scrollY}px`;
    this.doc.body.style.left = '0';
    this.doc.body.style.right = '0';
  }

  close() {
    this.open = false;

    // quita bloqueo
    this.doc.documentElement.classList.remove('drawer-open');
    this.doc.body.classList.remove('drawer-open');

    // restaura body y posición de scroll
    this.doc.body.style.position = '';
    this.doc.body.style.top = '';
    this.doc.body.style.left = '';
    this.doc.body.style.right = '';
    window.scrollTo({ top: this.scrollY });
  }

  @HostListener('window:keydown.escape') onEsc() {
    if (this.open) this.close();
  }
}
