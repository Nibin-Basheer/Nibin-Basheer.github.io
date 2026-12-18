import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SiteFooter } from './layout/site-footer';
import { SiteHeader } from './layout/site-header';
import { About } from './sections/about';
import { Contact } from './sections/contact';
import { EducationSection } from './sections/education';
import { ExperienceSection } from './sections/experience';
import { Hero } from './sections/hero';
import { Projects } from './sections/projects';
import { Skills } from './sections/skills';

@Component({
  selector: 'app-root',
  imports: [SiteHeader, SiteFooter, Hero, About, Skills, ExperienceSection, Projects, EducationSection, Contact],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-site-header />
    <main id="main" tabindex="-1">
      <app-hero />
      <app-about />
      <app-skills />
      <app-experience />
      <app-projects />
      <app-education />
      <app-contact />
    </main>
    <app-site-footer />
  `,
  styles: `main:focus { outline: none; }`,
})
export class App {}
