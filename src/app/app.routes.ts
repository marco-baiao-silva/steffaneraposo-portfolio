import { Routes } from '@angular/router';
import { DEFAULT_LANGUAGE } from './core/i18n/language';
import { languageMatch } from './core/i18n/language-match';
import { HomePage } from './features/home/home-page';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: DEFAULT_LANGUAGE,
  },
  {
    path: ':lang',
    canMatch: [languageMatch],
    children: [{ path: '', component: HomePage }],
  },
];
