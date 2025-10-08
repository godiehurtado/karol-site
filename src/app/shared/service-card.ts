import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-service-card',
  standalone: true,
  template: `
    <article class="card" style="height:100%">
      <div style="font-size:28px;margin-bottom:10px">{{ iconEmoji(icon) }}</div>
      <h3 style="margin:0 0 8px">{{ title }}</h3>
      <p style="margin:0;color:var(--muted)">{{ desc }}</p>
    </article>
  `,
})
export class ServiceCard {
  @Input() icon: 'strategy' | 'website' | 'content' | 'ads' = 'strategy';
  @Input() title = '';
  @Input() desc = '';
  iconEmoji(k: string) {
    return { strategy: '🧭', website: '💻', content: '✍️', ads: '📈' }[k] ?? '⭐';
  }
}
