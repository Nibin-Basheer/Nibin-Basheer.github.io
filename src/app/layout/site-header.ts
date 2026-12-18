import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { NAV_LINKS, PROFILE } from '../data/portfolio.data';
import { Icon } from '../shared/icon';
import { SiteService } from '../shared/site.service';

@Component({
  selector: 'app-site-header',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  host: { '[class.is-scrolled]': 'scrolled()', '[class.is-open]': 'menuOpen()' },
})
export class SiteHeader {
  protected readonly site = inject(SiteService);
  protected readonly links = NAV_LINKS;
  protected readonly profile = PROFILE;
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);

  private readonly doc = inject(DOCUMENT);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Deep links (e.g. /#projects): the browser tried to jump before the app rendered.
      const hashId = decodeURIComponent(this.doc.defaultView?.location.hash.slice(1) ?? '');
      const hashTarget = hashId ? this.doc.getElementById(hashId) : null;
      if (hashTarget) requestAnimationFrame(() => hashTarget.scrollIntoView({ behavior: 'instant', block: 'start' }));

      this.onScroll();
      const sections = ['top', ...NAV_LINKS.map((l) => l.id)]
        .map((id) => this.doc.getElementById(id))
        .filter((el): el is HTMLElement => !!el);

      // A section is "active" while it crosses a thin band near the top of the viewport.
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) this.site.activeSection.set(entry.target.id === 'top' ? '' : entry.target.id);
          }
        },
        { rootMargin: '-30% 0px -65% 0px', threshold: 0 },
      );
      sections.forEach((s) => observer.observe(s));
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  @HostListener('window:scroll')
  protected onScroll(): void {
    const y = this.doc.defaultView?.scrollY ?? 0;
    this.scrolled.set(y > 8);
    // Bottom of page: the last section may be too short to reach the spy band.
    const view = this.doc.defaultView;
    if (view && view.innerHeight + y >= this.doc.documentElement.scrollHeight - 4) {
      this.site.activeSection.set(NAV_LINKS[NAV_LINKS.length - 1].id);
    }
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.menuOpen()) this.closeMenu(true);
  }

  @HostListener('window:resize')
  protected onResize(): void {
    if (this.menuOpen() && (this.doc.defaultView?.innerWidth ?? 0) >= 900) this.closeMenu();
  }

  protected toggleMenu(): void {
    this.menuOpen() ? this.closeMenu() : this.openMenu();
  }

  protected navigate(event: Event, id: string): void {
    event.preventDefault();
    this.closeMenu();
    this.site.scrollTo(id);
  }

  private openMenu(): void {
    this.menuOpen.set(true);
    this.doc.body.style.overflow = 'hidden';
  }

  private closeMenu(returnFocus = false): void {
    this.menuOpen.set(false);
    this.doc.body.style.overflow = '';
    if (returnFocus) this.doc.getElementById('menu-toggle')?.focus();
  }
}
