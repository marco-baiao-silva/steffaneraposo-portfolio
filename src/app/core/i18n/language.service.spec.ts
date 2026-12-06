import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { LanguageService } from './language.service';

@Component({ template: '' })
class DummyPage {}

describe('LanguageService', () => {
  let router: Router;
  let service: LanguageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: ':lang', component: DummyPage },
          { path: ':lang/:page', component: DummyPage },
          { path: '**', component: DummyPage },
        ]),
      ],
    });
    router = TestBed.inject(Router);
    service = TestBed.inject(LanguageService);
  });

  it('reads the language from the first URL segment', async () => {
    await router.navigateByUrl('/en');
    expect(service.language()).toBe('en');

    await router.navigateByUrl('/pt/projetos');
    expect(service.language()).toBe('pt');
  });

  it('falls back to the default language for unknown segments', async () => {
    await router.navigateByUrl('/xyz');
    expect(service.language()).toBe('pt');
  });

  it('exposes the labels for the current language', async () => {
    await router.navigateByUrl('/en');
    expect(service.labels().nav.about).toBe('About');

    await router.navigateByUrl('/pt');
    expect(service.labels().nav.about).toBe('Sobre');
  });

  it('builds the same path in another language', async () => {
    await router.navigateByUrl('/pt');
    expect(service.pathFor('en')).toBe('/en');

    await router.navigateByUrl('/en#projects');
    expect(service.pathFor('pt')).toBe('/pt');
  });

  it('knows whether the URL has a language', async () => {
    await router.navigateByUrl('/en');
    expect(service.hasLanguage()).toBe(true);

    await router.navigateByUrl('/xyz');
    expect(service.hasLanguage()).toBe(false);
  });
});
