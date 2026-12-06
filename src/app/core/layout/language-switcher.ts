import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LANGUAGES, LOCALES } from '../i18n/language';
import { LanguageService } from '../i18n/language.service';

@Component({
  selector: 'app-language-switcher',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav [attr.aria-label]="labels().languageSwitcher.label">
      <ul>
        @for (link of links(); track link.language) {
          <li>
            <a
              [routerLink]="link.path"
              [attr.lang]="link.locale"
              [attr.hreflang]="link.locale"
              [attr.aria-current]="link.current ? 'true' : null"
            >
              {{ link.label }}
            </a>
          </li>
        }
      </ul>
    </nav>
  `,
})
export class LanguageSwitcher {
  private readonly languageService = inject(LanguageService);

  protected readonly labels = this.languageService.labels;

  protected readonly links = computed(() =>
    LANGUAGES.map((language) => ({
      language,
      path: this.languageService.pathFor(language),
      locale: LOCALES[language],
      label: this.labels().languageSwitcher[language],
      current: language === this.languageService.language(),
    })),
  );
}
