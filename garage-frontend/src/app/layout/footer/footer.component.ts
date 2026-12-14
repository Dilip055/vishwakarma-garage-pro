import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { IMAGE_REGISTRY } from '../../core/registry/image.registry';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, MatIconModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly images = IMAGE_REGISTRY;
  readonly year = new Date().getFullYear();
  newsletterMessage = '';

  onNewsletterSubmit(event: SubmitEvent): void {
    event.preventDefault();
    this.newsletterMessage = 'Newsletter signup is not connected yet.';
  }
}
