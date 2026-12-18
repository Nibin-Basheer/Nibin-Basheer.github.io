import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ABOUT, EXPERIENCE, PROFILE } from '../data/portfolio.data';
import { RevealDirective } from '../shared/reveal.directive';
import { SectionHeading } from '../shared/section-heading';

@Component({
  selector: 'app-about',
  imports: [SectionHeading, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="section" aria-labelledby="about-title">
      <div class="container">
        <app-section-heading index="01" eyebrow="About" title="Full stack, with an eye for UI." headingId="about-title" />

        <div class="layout">
          <div class="story" appReveal>
            <p class="lead">{{ about.lead }}</p>
            @for (p of about.paragraphs; track $index) {
              <p>{{ p }}</p>
            }
            <p class="focus">{{ about.focus }}</p>
          </div>

          <aside class="facts" appReveal [revealDelay]="100" aria-label="Quick facts">
            <dl>
              <div><dt>Currently</dt><dd>{{ current.role }}<span>{{ current.company }}</span></dd></div>
              <div><dt>Domains</dt><dd>Healthcare &amp; Finance</dd></div>
              <div><dt>Core stack</dt><dd>Angular · ASP.NET Core · SQL Server</dd></div>
              <div><dt>Based in</dt><dd>{{ profile.location }}</dd></div>
              <div><dt>Languages</dt><dd>{{ profile.languages.join(' · ') }}</dd></div>
            </dl>
          </aside>
        </div>

        <ul class="principles" role="list" aria-label="How I work">
          @for (item of about.approach; track item.title; let i = $index) {
            <li appReveal [revealDelay]="i * 80">
              <span class="num">0{{ i + 1 }}</span>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .layout { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: clamp(32px, 6vw, 80px); align-items: start; }
    .story { display: flex; flex-direction: column; gap: 18px; color: var(--text-muted); font-size: 16.5px; max-width: 660px; }
    .story .lead { color: var(--text); font-size: clamp(19px, 2vw, 22px); line-height: 1.5; letter-spacing: -0.015em; }
    .story .focus { padding-left: 16px; border-left: 2px solid var(--accent); color: var(--text); }
    .facts { border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--surface); padding: 8px 24px; }
    dl { margin: 0; }
    dl > div { padding: 16px 0; display: grid; gap: 4px; }
    dl > div + div { border-top: 1px solid var(--border); }
    dt { font-family: var(--font-mono); font-size: 11.5px; letter-spacing: .06em; text-transform: uppercase; color: var(--text-subtle); }
    dd { margin: 0; font-size: 15px; color: var(--text); }
    dd span { display: block; color: var(--text-muted); font-size: 14px; }
    .principles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin: clamp(48px, 7vw, 72px) 0 0; }
    .principles li { padding: 24px; border: 1px solid var(--border); border-radius: var(--radius); background: linear-gradient(180deg, var(--surface), var(--bg)); }
    .num { font-family: var(--font-mono); font-size: 12px; color: var(--accent); }
    h3 { margin-top: 14px; font-size: 17px; letter-spacing: -0.015em; }
    .principles p { margin-top: 6px; color: var(--text-muted); font-size: 14.5px; }
    @media (max-width: 900px) {
      .layout { grid-template-columns: 1fr; }
      .principles { grid-template-columns: 1fr; }
    }
  `,
})
export class About {
  protected readonly about = ABOUT;
  protected readonly profile = PROFILE;
  protected readonly current = EXPERIENCE[0];
}
