import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main>
      <h1>
        <span lang="pt-PT">Página não encontrada</span>
        ·
        <span lang="en">Page not found</span>
      </h1>
      <p lang="pt-PT">O endereço que abriu não existe ou foi alterado.</p>
      <p lang="en">The address you opened does not exist or has changed.</p>
      <ul>
        <li><a routerLink="/pt" lang="pt-PT" hreflang="pt-PT">Ir para a página inicial</a></li>
        <li><a routerLink="/en" lang="en" hreflang="en">Go to the home page</a></li>
      </ul>
    </main>
  `,
})
export class NotFoundPage {}
