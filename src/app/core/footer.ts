import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="section" style="background:var(--accent)">
      <div class="container">
        <div
          class="card"
          style="display:flex;flex-wrap:wrap;align-items:center;gap:16px;justify-content:space-between"
        >
          <div>
            <h3 style="margin:0 0 6px">¿Impulsamos tu marketing?</h3>
            <p style="margin:0;color:var(--muted)">
              Agenda una llamada y definimos un plan accionable.
            </p>
          </div>
          <a class="btn" href="https://wa.me/17869317181" target="_blank" rel="noopener"
            >Hablar por WhatsApp</a
          >
        </div>
        <div style="margin-top:36px;color:var(--muted);font-size:14px">
          © {{ year }} Karol Téllez · Marketing Empresarial
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  year = new Date().getFullYear();
}
