import { computed, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { DEFAULT_LANGUAGE, isLanguage, Language } from './language';
import { LABELS } from './labels';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    {
      initialValue: this.router.url,
    },
  );

  private readonly firstSegment = computed(() => this.url().split(/[/?#]/)[1]);

  readonly hasLanguage = computed(() => isLanguage(this.firstSegment()));

  readonly language = computed<Language>(() => {
    const segment = this.firstSegment();
    return isLanguage(segment) ? segment : DEFAULT_LANGUAGE;
  });

  readonly labels = computed(() => LABELS[this.language()]);

  readonly path = computed(() => this.url().split(/[?#]/)[0]);

  pathFor(language: Language): string {
    const segments = this.path().split('/');
    segments[1] = language;
    return segments.join('/');
  }
}
