import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';
import { Icon } from '../shared/icon';
import { SiteService } from '../shared/site.service';

@Component({
  selector: 'app-site-footer',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container inner">
        <p>© {{ year }} {{ profile.name }} · Built with Angular</p>
        <div class="links">
          <a [href]="profile.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn<span class="visually-hidden"> (opens in a new tab)</span></a>
          @if (site.githubUrl()) {
            <a [href]="site.githubUrl()" target="_blank" rel="noopener noreferrer">GitHub<span class="visually-hidden"> (opens in a new tab)</span></a>
          }
          <a [href]="'mailto:' + profile.email">Email</a>
          <a class="top" href="#top" (click)="toTop($event)">
            Back to top <app-icon name="arrow-up" />
          </a>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .footer { border-top: 1px solid var(--border); padding: 28px 0 32px; font-size: 13.5px; color: var(--text-subtle); }
    .inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
    .links { display: flex; flex-wrap: wrap; gap: 8px 22px; }
    a { color: var(--text-muted); transition: color .2s var(--ease); }
    a:hover { color: var(--text); }
    .top { display: inline-flex; align-items: center; gap: 6px; --icon-size: 14px; }
  `,
})
export class SiteFooter {
  protected readonly site = inject(SiteService);
  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();

  protected toTop(event: Event): void {
    event.preventDefault();
    this.site.scrollTo('top');
  }
}
