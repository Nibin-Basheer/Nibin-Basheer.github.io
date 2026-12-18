import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';
import { Icon, IconName } from '../shared/icon';
import { RevealDirective } from '../shared/reveal.directive';
import { SiteService } from '../shared/site.service';

interface Channel {
  icon: IconName;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

@Component({
  selector: 'app-contact',
  imports: [Icon, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly site = inject(SiteService);
  protected readonly profile = PROFILE;
  protected readonly copied = signal(false);

  protected channels(): Channel[] {
    const list: Channel[] = [
      { icon: 'mail', label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
      { icon: 'phone', label: 'Phone', value: PROFILE.phone, href: PROFILE.phoneHref },
      { icon: 'linkedin', label: 'LinkedIn', value: 'in/nibinbasheer', href: PROFILE.linkedin, external: true },
    ];
    const gh = this.site.githubUser();
    if (gh) list.push({ icon: 'github', label: 'GitHub', value: `@${gh}`, href: this.site.githubUrl(), external: true });
    list.push({ icon: 'pin', label: 'Location', value: PROFILE.location, href: '' });
    return list;
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context): fall back to the mail client.
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }
}
