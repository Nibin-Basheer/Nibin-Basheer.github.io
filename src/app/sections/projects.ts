import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROJECTS } from '../data/portfolio.data';
import { Icon } from '../shared/icon';
import { RevealDirective } from '../shared/reveal.directive';
import { SectionHeading } from '../shared/section-heading';
import { ProjectVisual } from './project-visual';

@Component({
  selector: 'app-projects',
  imports: [SectionHeading, RevealDirective, ProjectVisual, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects = PROJECTS;
}
