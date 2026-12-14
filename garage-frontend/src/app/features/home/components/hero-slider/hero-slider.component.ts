import {
  AfterViewInit,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { register } from 'swiper/element/bundle';
import { IMAGE_REGISTRY } from '../../../../core/registry/image.registry';

register();

type SwiperElement = HTMLElement & { initialize: () => void };

@Component({
  selector: 'app-hero-slider',
  imports: [RouterLink, MatButtonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './hero-slider.component.html',
  styleUrl: './hero-slider.component.scss',
})
export class HeroSliderComponent implements AfterViewInit {
  @ViewChild('heroSwiper', { static: true })
  private readonly heroSwiper!: ElementRef<SwiperElement>;

  readonly images = IMAGE_REGISTRY;
  readonly slides = [
    {
      id: 'One Garage. Complete Bike Care.',
      title: 'One Garage. Complete Bike Care.',
      description: 'Keep your machine performing at its best with expert maintenance.',
      src: this.images.HERO_SLIDER_1,
      alt: 'Motorcycle adventure image 1',
    },
    {
      id: 'Your Ride. Our Responsibility',
      title: 'Your Ride. Our Responsibility',
      description: "Expert care, precision servicing and performance you can trust.",
      src: this.images.HERO_SLIDER_2,
      alt: 'Motorcycle adventure image 2',
    },
    {
      id: 'Precision in Every Service',
      title: 'Precision in Every Service',
      description: 'From routine maintenance to detailed repairs, your bike deserves the best care.',
      src: this.images.HERO_SLIDER_3,
      alt: 'Motorcycle adventure image 3',
    },
    {
      id: 'More Than Just Maintenance.',
      title: 'More Than Just Maintenance.',
      description: 'Complete bike care to keep every ride smooth, safe and reliable.',
      src: this.images.HERO_SLIDER_4,
      alt: 'Motorcycle adventure image 4',
    },
    {
      id: 'Where Passion Meets Precision.',
      title: 'Where Passion Meets Precision.',
      description: 'Your trusted destination for professional motorcycle servicing.',
      src: this.images.HERO_SLIDER_5,
      alt: 'Motorcycle adventure image 5',
    },
  ];

  ngAfterViewInit(): void {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const swiper = this.heroSwiper.nativeElement;

    Object.assign(swiper, {
      slidesPerView: 1,
      loop: true,

      effect: 'fade',
      fadeEffect: {
        crossFade: true,
      },

      speed: prefersReducedMotion ? 0 : 1000,

      keyboard: {
        enabled: true,
      },

      pagination: {
        clickable: true,
      },

      a11y: {
        enabled: true,
      },

      ...(!prefersReducedMotion && {
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
      }),
    });

    swiper.initialize();
  }
}
