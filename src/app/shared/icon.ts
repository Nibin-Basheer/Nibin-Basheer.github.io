import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'download'
  | 'mail'
  | 'phone'
  | 'pin'
  | 'linkedin'
  | 'github'
  | 'copy'
  | 'check'
  | 'menu'
  | 'close'
  | 'layout'
  | 'server'
  | 'database'
  | 'layers'
  | 'plug'
  | 'wrench'
  | 'lock'
  | 'globe'
  | 'graduation'
  | 'arrow-up';

/** Inline, dependency-free icon set (24×24, 1.75 stroke). Decorative by default. */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', class: 'icon' },
  styles: `
    :host { display: inline-flex; flex-shrink: 0; width: var(--icon-size, 18px); height: var(--icon-size, 18px); }
    svg { width: 100%; height: 100%; }
  `,
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" focusable="false">
      @switch (name()) {
        @case ('arrow-right') { <path d="M5 12h14M13 6l6 6-6 6" /> }
        @case ('arrow-up-right') { <path d="M7 17 17 7M8 7h9v9" /> }
        @case ('arrow-up') { <path d="M12 19V5M6 11l6-6 6 6" /> }
        @case ('download') { <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" /> }
        @case ('mail') { <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /> }
        @case ('phone') { <path d="M5 4h3.5l1.5 4.5-2 1.5a11 11 0 0 0 6 6l1.5-2 4.5 1.5V19a1.5 1.5 0 0 1-1.6 1.5C10.5 20 4 13.5 3.5 5.6A1.5 1.5 0 0 1 5 4Z" /> }
        @case ('pin') { <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /> }
        @case ('linkedin') { <rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V16M8 7.6v.1M12 16v-3.2a2.3 2.3 0 0 1 4.6 0V16M12 10.5V16" /> }
        @case ('github') { <path d="M9 19c-4 1.3-4-2-5.6-2.5M14.6 21v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.6 2.6 5.6 2.9 5.6 2.9a4.3 4.3 0 0 0-.1 3.2 4.6 4.6 0 0 0-1.3 3.2c0 4.6 2.8 5.6 5.5 6a3 3 0 0 0-.8 2.3V21" /> }
        @case ('copy') { <rect x="8.5" y="8.5" width="11" height="11" rx="2" /><path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" /> }
        @case ('check') { <path d="m5 12.5 4.5 4.5L19 7.5" /> }
        @case ('menu') { <path d="M4 8h16M4 16h16" /> }
        @case ('close') { <path d="M6 6l12 12M18 6 6 18" /> }
        @case ('layout') { <rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /> }
        @case ('server') { <rect x="3.5" y="4" width="17" height="7" rx="1.5" /><rect x="3.5" y="13" width="17" height="7" rx="1.5" /><path d="M7.5 7.5h.01M7.5 16.5h.01" /> }
        @case ('database') { <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" /><path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5" /> }
        @case ('layers') { <path d="m12 3.5 9 4.5-9 4.5L3 8l9-4.5Z" /><path d="m3 12.5 9 4.5 9-4.5M3 16.5 12 21l9-4.5" /> }
        @case ('plug') { <path d="M9 3.5v4M15 3.5v4M6.5 7.5h11v3a5.5 5.5 0 0 1-11 0v-3ZM12 16v4.5" /> }
        @case ('wrench') { <path d="M14.5 6.5a4 4 0 0 0 5 5L20.5 10.5a5.5 5.5 0 0 1-7.3 5.2L7 21.9a2.1 2.1 0 0 1-3-3l6.2-6.2a5.5 5.5 0 0 1 5.2-7.3l-1.1 1.1Z" /> }
        @case ('lock') { <rect x="4.5" y="10.5" width="15" height="10" rx="2" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /> }
        @case ('globe') { <circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.3 2.4 3.4 5.2 3.4 8.5S14.3 18.1 12 20.5M12 3.5C9.7 5.9 8.6 8.7 8.6 12s1.1 6.1 3.4 8.5" /> }
        @case ('graduation') { <path d="m12 4.5 10 5-10 5-10-5 10-5Z" /><path d="M6 11.5v4.5c1.7 1.5 3.7 2.2 6 2.2s4.3-.7 6-2.2v-4.5M22 9.5v5" /> }
      }
    </svg>
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
}
