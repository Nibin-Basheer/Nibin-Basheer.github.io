import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EDUCATION } from '../data/portfolio.data';
import { Icon } from '../shared/icon';
import { RevealDirective } from '../shared/reveal.directive';
import { SectionHeading } from '../shared/section-heading';

@Component({
  selector: 'app-education',
  imports: [SectionHeading, RevealDirective, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="education" class="section" aria-labelledby="education-title">
      <div class="container">
        <app-section-heading index="05" eyebrow="Education" title="Academic foundation." headingId="education-title" />

        <ol class="grid" role="list">
          @for (e of items; track e.degree; let i = $index) {
            <li class="card" appReveal [revealDelay]="i * 80">
              <div class="top">
                <span class="icon-wrap"><app-icon name="graduation" /></span>
                <span class="year">{{ e.year }}</span>
              </div>
              <p class="short">{{ e.short }}</p>
              <h3>{{ e.degree }}</h3>
              <p class="inst">{{ e.institution }}<span>, {{ e.location }}</span></p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin: 0; }
    .card { position: relative; padding: clamp(22px, 3vw, 32px); border: 1px solid var(--border); border-radius: var(--radius-lg);
      background: var(--surface); transition: border-color .25s var(--ease), transform .25s var(--ease); overflow: hidden; }
    .card:hover { border-color: var(--border-strong); transform: translateY(-2px); }
    .top { display: flex; align-items: center; justify-content: space-between; }
    .icon-wrap { display: grid; place-items: center; width: 40px; height: 40px; border: 1px solid var(--border-strong);
      border-radius: var(--radius-sm); background: var(--bg-raised); color: var(--accent); --icon-size: 20px; }
    .year { font-family: var(--font-mono); font-size: 13px; color: var(--text-muted); padding: 3px 10px; border: 1px solid var(--border); border-radius: 999px; }
    .short { margin-top: 28px; font-family: var(--font-mono); font-size: 12px; letter-spacing: .06em; color: var(--accent); }
    h3 { margin-top: 6px; font-size: clamp(19px, 2.2vw, 23px); letter-spacing: -0.02em; }
    .inst { margin-top: 6px; color: var(--text-muted); font-size: 15px; }
    .inst span { color: var(--text-subtle); }
    @media (max-width: 700px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class EducationSection {
  protected readonly items = EDUCATION;
}
