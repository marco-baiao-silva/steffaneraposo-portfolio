import { CanMatchFn } from '@angular/router';
import { isLanguage } from './language';

export const languageMatch: CanMatchFn = (_route, segments) => isLanguage(segments[0]?.path);
