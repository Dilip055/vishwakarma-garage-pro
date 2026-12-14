import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Vishwakarma Garage Pro | Thoughtful Bike Care',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'about',
    title: 'About Us | Vishwakarma Garage Pro',
    loadComponent: () => import('./features/pages/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'services',
    title: 'Services | Vishwakarma Garage Pro',
    loadComponent: () => import('./features/pages/services/services.component').then((m) => m.ServicesComponent),
  },
  {
    path: 'contact',
    title: 'Contact Us | Vishwakarma Garage Pro',
    loadComponent: () => import('./features/pages/contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: 'faq',
    title: 'FAQs | Vishwakarma Garage Pro',
    loadComponent: () => import('./features/pages/faq/faq.component').then((m) => m.FaqComponent),
  },
  {
    path: 'book-service',
    title: 'Book a Service | Vishwakarma Garage Pro',
    loadComponent: () => import('./features/pages/booking/booking.component').then((m) => m.BookingComponent),
  },
  {
    path: 'team',
    title: 'Our Team | Vishwakarma Garage Pro',
    data: {
      title: 'Our Team',
      description: 'Our team page is being prepared. Contact the garage for information about the people who care for your bike.',
    },
    loadComponent: () => import('./features/pages/info-page/info-page.component').then((m) => m.InfoPageComponent),
  },
  {
    path: 'gallery',
    title: 'Gallery | Vishwakarma Garage Pro',
    data: {
      title: 'Garage Gallery',
      description: 'We are preparing a gallery of the garage and our work. Get in touch if you would like to learn more about our services.',
    },
    loadComponent: () => import('./features/pages/info-page/info-page.component').then((m) => m.InfoPageComponent),
  },
  {
    path: 'testimonials',
    title: 'Testimonials | Vishwakarma Garage Pro',
    data: {
      title: 'Rider Testimonials',
      description: 'Customer stories will be added here. Contact the garage to ask about our service experience.',
    },
    loadComponent: () => import('./features/pages/info-page/info-page.component').then((m) => m.InfoPageComponent),
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy | Vishwakarma Garage Pro',
    data: {
      title: 'Privacy Policy',
      description: 'Our privacy policy is being prepared. Please contact us for current information about how customer details are handled.',
    },
    loadComponent: () => import('./features/pages/info-page/info-page.component').then((m) => m.InfoPageComponent),
  },
  {
    path: 'terms',
    title: 'Terms of Service | Vishwakarma Garage Pro',
    data: {
      title: 'Terms of Service',
      description: 'Our service terms are being prepared. Please contact us for current service conditions before booking.',
    },
    loadComponent: () => import('./features/pages/info-page/info-page.component').then((m) => m.InfoPageComponent),
  },
  {
    path: 'sitemap',
    title: 'Sitemap | Vishwakarma Garage Pro',
    data: {
      title: 'Sitemap',
      description: 'Explore Home, About Us, Our Services, Contact Us, FAQs, and Book a Service using the site navigation.',
    },
    loadComponent: () => import('./features/pages/info-page/info-page.component').then((m) => m.InfoPageComponent),
  },
  {
    path: 'login',
    title: 'Sign In | Vishwakarma Garage Pro',
    data: {
      title: 'Sign In',
      description: 'Customer sign-in is being prepared. Contact the garage if you need help with a service booking.',
    },
    loadComponent: () => import('./features/pages/info-page/info-page.component').then((m) => m.InfoPageComponent),
  },
  { path: '**', redirectTo: '' },
];
