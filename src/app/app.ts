import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, NavigationStart, Router, RouterOutlet } from '@angular/router';
import { LoaderService } from './services/loader';
import { Loader } from './components/loader/loader';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',

  imports: [RouterOutlet, Loader],
})
export class App {
  private readonly router = inject(Router);
  private readonly loaderService = inject(LoaderService);

  protected readonly title = signal('vsc');

  constructor() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.loaderService.start();
      } else if (event instanceof NavigationEnd) {
        this.loaderService.stop();
      }
    });
  }
}
