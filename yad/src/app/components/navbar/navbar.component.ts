import { Component, signal } from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';

interface MenuItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  items: MenuItem[] = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Programs', path: '/programs' },
    { label: 'Impact', path: '/impact' },
    { label: 'Get Involved', path: '/get-involved' },
    { label: 'News', path: '/news' },
    { label: 'Contact', path: '/contact' }
  ];

  isOpen = signal(false);

  toggle = () => this.isOpen.update(v => !v);
  closeMenu = () => this.isOpen.set(false);
}
