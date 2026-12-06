import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { LanguageSwitcher } from './language-switcher';

@Component({ template: '' })
class DummyPage {}

describe('LanguageSwitcher', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [LanguageSwitcher],
      providers: [provideRouter([{ path: ':lang', component: DummyPage }])],
    });
  });

  it('links to the current page in each language and marks the current one', async () => {
    await TestBed.inject(Router).navigateByUrl('/en');
    const fixture = TestBed.createComponent(LanguageSwitcher);
    fixture.detectChanges();

    const links: HTMLAnchorElement[] = Array.from(fixture.nativeElement.querySelectorAll('a'));

    expect(links.map((link) => link.getAttribute('href'))).toEqual(['/pt', '/en']);
    expect(links[1].getAttribute('aria-current')).toBe('true');
    expect(links[0].getAttribute('aria-current')).toBeNull();
  });
});
