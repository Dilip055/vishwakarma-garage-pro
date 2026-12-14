import { Component } from '@angular/core';
import { IMAGE_REGISTRY } from '../../core/registry/image.registry';
import { HeroSliderComponent } from './components/hero-slider/hero-slider.component';

@Component({
  selector: 'app-home',
  imports: [HeroSliderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly images = IMAGE_REGISTRY;
}
