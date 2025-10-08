import { Component } from '@angular/core';
import { SeoService } from '../../core/seo.service';

@Component({
  standalone: true,
  template: `
    <section class="section">
      <div class="container">
        <h1>Servicios</h1>
        <p>
          Diseñaremos paquetes orientados a resultados: estrategia, web & conversión, contenido y
          paid media.
        </p>
      </div>
    </section>
  `,
})
export class Services {
  constructor(seo: SeoService) {
    seo.set({
      title: 'Karol Téllez – Marketing Empresarial',
      description: 'Estrategia, contenido y canales enfocados en resultados B2B.',
    });
  }
}
