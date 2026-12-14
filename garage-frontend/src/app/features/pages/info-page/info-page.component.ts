import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface InfoPageContent {
  title: string;
  description: string;
}

@Component({
  selector: 'app-info-page',
  imports: [RouterLink],
  templateUrl: './info-page.component.html',
  styleUrl: './info-page.component.scss',
})
export class InfoPageComponent {
  readonly content: InfoPageContent;

  constructor(route: ActivatedRoute) {
    this.content = route.snapshot.data as InfoPageContent;
  }
}
