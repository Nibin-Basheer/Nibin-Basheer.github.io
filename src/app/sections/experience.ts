import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EXPERIENCE } from '../data/portfolio.data';
import { RevealDirective } from '../shared/reveal.directive';
import { SectionHeading } from '../shared/section-heading';

@Component({
  selector: 'app-experience',
  imports: [SectionHeading, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class ExperienceSection {
  protected readonly items = EXPERIENCE;
  protected readonly kindLabel = { engineering: 'Full-time', internship: 'Internship', other: 'Earlier role' } as const;
}
