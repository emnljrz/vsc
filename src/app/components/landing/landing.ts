import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
  imports: [],
})
export class Landing {
  private readonly router = inject(Router);

  public gotoRegistration(): void {
    this.router.navigate(['/registration']);
  }
}
