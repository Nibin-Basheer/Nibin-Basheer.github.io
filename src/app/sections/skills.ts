import { ChangeDetectionStrategy, Component } from '@angular/core';
import { COMPETENCIES, SKILL_GROUPS } from '../data/portfolio.data';
import { Icon } from '../shared/icon';
import { RevealDirective } from '../shared/reveal.directive';
import { SectionHeading } from '../shared/section-heading';

@Component({
  selector: 'app-skills',
  imports: [SectionHeading, RevealDirective, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="skills" class="section" aria-labelledby="skills-title">
      <div class="container">
        <app-section-heading
          index="02"
          eyebrow="Technical skills"
          title="The stack I ship with."
          headingId="skills-title"
          lead="From Angular component libraries to T-SQL stored procedures, the tools I use to deliver features end to end."
        />

        <ul class="grid" role="list">
          @for (group of groups; track group.title; let i = $index) {
            <li class="card" appReveal [revealDelay]="(i % 3) * 70">
              <div class="card-head">
                <span class="icon-wrap"><app-icon [name]="group.icon" /></span>
                <div>
                  <h3>{{ group.title }}</h3>
                  <p>{{ group.summary }}</p>
                </div>
              </div>
              <ul class="items" role="list">
                @for (item of group.items; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </li>
          }
        </ul>

        <div class="competencies" appReveal>
          <h3 class="eyebrow">Core competencies</h3>
          <ul class="chip-list" role="list">
            @for (c of competencies; track c) {
              <li class="chip">{{ c }}</li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin: 0; }
    .card {
      display: flex; flex-direction: column; gap: 22px; padding: 24px;
      border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--surface);
      transition: border-color .25s var(--ease), transform .25s var(--ease), background-color .25s var(--ease);
    }
    .card:hover { border-color: var(--border-strong); background: var(--surface-2); transform: translateY(-2px); }
    .card:hover .icon-wrap { color: var(--accent); border-color: var(--accent-line); }
    .card-head { display: flex; gap: 14px; align-items: flex-start; }
    .icon-wrap {
      display: grid; place-items: center; width: 38px; height: 38px; flex-shrink: 0;
      border: 1px solid var(--border-strong); border-radius: var(--radius-sm); background: var(--bg-raised);
      color: var(--text-muted); transition: color .25s var(--ease), border-color .25s var(--ease);
    }
    h3 { font-size: 16.5px; letter-spacing: -0.015em; }
    .card-head p { margin-top: 2px; font-size: 13.5px; color: var(--text-subtle); line-height: 1.45; }
    .items { display: flex; flex-direction: column; margin: 0; border-top: 1px solid var(--border); }
    .items li { display: flex; align-items: center; gap: 10px; padding: 9px 0; font-size: 14.5px; color: var(--text-muted); border-bottom: 1px dashed var(--border); }
    .items li:last-child { border-bottom: 0; padding-bottom: 0; }
    .items li::before { content: ''; width: 4px; height: 4px; border-radius: 50%; background: var(--accent); flex-shrink: 0; }
    .competencies { margin-top: 40px; display: flex; flex-wrap: wrap; align-items: center; gap: 16px 24px; padding-top: 32px; border-top: 1px solid var(--border); }
    .competencies h3 { font-size: 12.5px; letter-spacing: .06em; font-weight: 400; }
    @media (max-width: 1000px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class Skills {
  protected readonly groups = SKILL_GROUPS;
  protected readonly competencies = COMPETENCIES;
}
