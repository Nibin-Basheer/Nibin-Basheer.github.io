import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RevealDirective } from './reveal.directive';

/** Consistent numbered heading used by every content section. */
@Component({
  selector: 'app-section-heading',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="heading" appReveal>
      <p class="eyebrow"><span class="index">{{ index() }}</span><span class="rule" aria-hidden="true"></span>{{ eyebrow() }}</p>
      <h2 [id]="headingId()">{{ title() }}</h2>
      @if (lead()) {
        <p class="lead">{{ lead() }}</p>
      }
    </header>
  `,
  styles: `
    .heading { max-width: 720px; margin-bottom: clamp(40px, 6vw, 64px); }
    .eyebrow { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; }
    .index { color: var(--accent); }
    .rule { width: 28px; height: 1px; background: var(--border-strong); }
    h2 { font-size: clamp(30px, 4.2vw, 44px); letter-spacing: -0.035em; text-wrap: balance; }
    .lead { margin-top: 16px; color: var(--text-muted); font-size: clamp(16px, 1.6vw, 18px); max-width: 620px; }
  `,
})
export class SectionHeading {
  readonly index = input.required<string>();
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly headingId = input.required<string>();
  readonly lead = input<string>('');
}
