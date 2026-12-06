import { RenderMode, ServerRoute } from '@angular/ssr';
import { LANGUAGES } from './core/i18n/language';

export const serverRoutes: ServerRoute[] = [
  {
    path: ':lang',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return LANGUAGES.map((lang) => ({ lang }));
    },
  },
  {
    path: '404',
    renderMode: RenderMode.Prerender,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
