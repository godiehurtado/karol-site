import { Component } from '@angular/core';
import { SeoService } from '../../core/seo.service';

@Component({
  standalone: true,
  template: `
    <section class="section">
      <div class="container">
        <h1>Sobre Karol</h1>
        <p>Consultora Senior en Marketing Empresarial. Experiencia LATAM & USA.</p>
      </div>
    </section>
  `,
})
export class About {
  constructor(seo: SeoService) {
    seo.set({
      title: 'Karol Téllez – Marketing Empresarial',
      description: 'Estrategia, contenido y canales enfocados en resultados B2B.',
    });
  }
}
