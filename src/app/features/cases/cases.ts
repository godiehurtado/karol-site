import { Component } from '@angular/core';
import { SeoService } from '../../core/seo.service';

@Component({
  standalone: true,
  template: `
    <section class="section">
      <div class="container">
        <h1>Casos</h1>
        <p>Historias cortas con reto → enfoque → impacto + KPI.</p>
      </div>
    </section>
  `,
})
export class Cases {
  constructor(seo: SeoService) {
    seo.set({
      title: 'Karol Téllez – Marketing Empresarial',
      description: 'Estrategia, contenido y canales enfocados en resultados B2B.',
    });
  }
}
