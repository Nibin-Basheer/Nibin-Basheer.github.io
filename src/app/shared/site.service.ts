import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';

/**
 * Site-wide state: resolved GitHub profile and the section currently in view.
 */
@Injectable({ providedIn: 'root' })
export class SiteService {
  private readonly doc = inject(DOCUMENT);

  /** Section id currently in view, used for active navigation state. */
  readonly activeSection = signal<string>('');

  /**
   * GitHub username: explicit value in portfolio.data.ts wins, otherwise the
   * <meta name="github-user"> tag populated at deploy time. Empty hides GitHub links.
   */
  readonly githubUser = signal<string>(this.resolveGithubUser());
  readonly githubUrl = computed(() => (this.githubUser() ? `https://github.com/${this.githubUser()}` : ''));

  private resolveGithubUser(): string {
    if (PROFILE.github.trim()) return PROFILE.github.trim();
    const meta = this.doc.querySelector<HTMLMetaElement>('meta[name="github-user"]')?.content?.trim() ?? '';
    return /^[a-z\d](?:[a-z\d-]{0,38})$/i.test(meta) ? meta : '';
  }

  /** Smoothly scrolls to a section and moves focus there for keyboard and screen-reader users. */
  scrollTo(id: string): void {
    const target = this.doc.getElementById(id);
    if (!target) return;
    const reduce = this.doc.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    this.doc.defaultView?.history.replaceState(null, '', `#${id}`);
  }
}
