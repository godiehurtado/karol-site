import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { SeoService } from '../../core/seo.service';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule],
  styles: [
    /* …tus estilos… */
  ],
  template: `<!-- …tu template… -->`,
})
export class Contact {
  constructor(seo: SeoService) {
    seo.set({
      title: 'Karol Téllez – Marketing Empresarial',
      description: 'Estrategia, contenido y canales enfocados en resultados B2B.',
    });
  }

  private fb = inject(FormBuilder); // inyecta sin constructor
  f = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    msg: ['', Validators.required],
  });

  submit() {
    alert('¡Gracias! Pronto te contactaremos.');
  }

  waLink() {
    const t = encodeURIComponent(`Hola Karol, soy ${this.f.value.name}. ${this.f.value.msg}`);
    return `https://wa.me/57XXXXXXXXX?text=${t}`;
  }
}
