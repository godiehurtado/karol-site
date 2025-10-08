import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-title',
  standalone: true,
  template: `
    <div style="margin-bottom:20px">
      <h2>{{ title }}</h2>
      <p style="margin:6px 0 0;color:var(--muted)">{{ subtitle }}</p>
    </div>
  `,
})
export class SectionTitle {
  @Input() title = '';
  @Input() subtitle = '';
}
