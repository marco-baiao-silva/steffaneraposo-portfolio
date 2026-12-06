import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DEFAULT_LANGUAGE, LANGUAGES, LOCALES } from '../i18n/language';
import { LanguageService } from '../i18n/language.service';
import { SITE_URL } from './site';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly languageService = inject(LanguageService);

  constructor() {
    effect(() => {
      const language = this.languageService.language();
      const labels = this.languageService.labels();

      if (!this.languageService.hasLanguage()) {
        this.document.documentElement.lang = LOCALES[DEFAULT_LANGUAGE];
        this.title.setTitle('Página não encontrada · Page not found');
        this.meta.updateTag({ name: 'robots', content: 'noindex' });
        this.meta.removeTag('name="description"');
        this.removeLinks('link[rel="alternate"][hreflang], link[rel="canonical"]');
        return;
      }
      this.meta.removeTag('name="robots"');

      this.document.documentElement.lang = LOCALES[language];
      this.title.setTitle(labels.meta.title);
      this.meta.updateTag({ name: 'description', content: labels.meta.description });

      this.removeLinks('link[rel="alternate"][hreflang], link[rel="canonical"]');
      for (const lang of LANGUAGES) {
        this.addLink('alternate', SITE_URL + this.languageService.pathFor(lang), LOCALES[lang]);
      }
      this.addLink(
        'alternate',
        SITE_URL + this.languageService.pathFor(DEFAULT_LANGUAGE),
        'x-default',
      );
      this.addLink('canonical', SITE_URL + this.languageService.path());
    });
  }

  private addLink(rel: string, href: string, hreflang?: string): void {
    const link = this.document.createElement('link');
    link.rel = rel;
    link.href = href;
    if (hreflang) {
      link.hreflang = hreflang;
    }
    this.document.head.appendChild(link);
  }

  private removeLinks(selector: string): void {
    this.document.head.querySelectorAll(selector).forEach((element) => element.remove());
  }
}
