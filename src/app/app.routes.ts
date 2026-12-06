import { Routes } from '@angular/router';
import { DEFAULT_LANGUAGE } from './core/i18n/language';
import { languageMatch } from './core/i18n/language-match';
import { HomePage } from './features/home/home-page';
import { NotFoundPage } from './features/not-found/not-found-page';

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
  { path: '404', component: NotFoundPage },
  { path: '**', component: NotFoundPage },
];
