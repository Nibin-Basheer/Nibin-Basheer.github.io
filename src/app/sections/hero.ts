import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HIGHLIGHTS, PROFILE } from '../data/portfolio.data';
import { Icon } from '../shared/icon';
import { SiteService } from '../shared/site.service';

@Component({
  selector: 'app-hero',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly site = inject(SiteService);
  protected readonly profile = PROFILE;
  protected readonly highlights = HIGHLIGHTS;

  protected goToContact(event: Event): void {
    event.preventDefault();
    this.site.scrollTo('contact');
  }
}
