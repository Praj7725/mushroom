
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-navbar',
  template: `
  <nav class="fixed w-full bg-primary text-white shadow z-50">
    <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
      <a routerLink="/" class="flex items-center gap-3 hover:opacity-95" (click)="closeMenu()" aria-label="Go to home">
        <img src="assets/images/logo.png" class="h-8" alt="GreenGrow logo">
        <span class="font-bold text-lg">GreenGrow</span>
      </a>

      <!-- Desktop links -->
      <div class="space-x-6 hidden md:block">
        <a routerLink="/" class="hover:text-accent" routerLinkActive="text-accent" (click)="closeMenu()">Home</a>
        <a routerLink="/about" class="hover:text-accent" routerLinkActive="text-accent" (click)="closeMenu()">About</a>
        <a routerLink="/products" class="hover:text-accent" routerLinkActive="text-accent" (click)="closeMenu()">Products</a>
        <a routerLink="/process" class="hover:text-accent" routerLinkActive="text-accent" (click)="closeMenu()">Process</a>
        <a routerLink="/contact" class="hover:text-accent" routerLinkActive="text-accent" (click)="closeMenu()">Contact</a>
          <a routerLink="/cart" class="hover:text-accent inline-flex items-center gap-2 ml-4" (click)="closeMenu()" aria-label="Cart">
            <span class="font-medium">Cart</span>
            <span *ngIf="cartCount > 0" class="inline-block bg-red-600 text-white text-xs rounded-full px-2 py-0.5">{{cartCount}}</span>
          </a>
      </div>

      <!-- Mobile: hamburger -->
      <div class="md:hidden">
        <button aria-label="Toggle menu" class="p-2 rounded focus:outline-none focus:ring" (click)="toggleMenu()" [attr.aria-expanded]="menuOpen">
          <svg *ngIf="!menuOpen" class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          <svg *ngIf="menuOpen" class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <div *ngIf="menuOpen" class="md:hidden bg-primary border-t border-primary/40">
      <div class="px-6 py-4 flex flex-col gap-3">
        <a routerLink="/" class="block hover:text-accent" routerLinkActive="text-accent" (click)="closeMenu()">Home</a>
        <a routerLink="/about" class="block hover:text-accent" routerLinkActive="text-accent" (click)="closeMenu()">About</a>
        <a routerLink="/products" class="block hover:text-accent" routerLinkActive="text-accent" (click)="closeMenu()">Products</a>
        <a routerLink="/process" class="block hover:text-accent" routerLinkActive="text-accent" (click)="closeMenu()">Process</a>
        <a routerLink="/contact" class="block hover:text-accent" routerLinkActive="text-accent" (click)="closeMenu()">Contact</a>
           <a routerLink="/cart" class="block hover:text-accent" routerLinkActive="text-accent" (click)="closeMenu()">Cart <span *ngIf="cartCount > 0" class="ml-1 text-sm bg-red-600 text-white rounded-full px-2">{{cartCount}}</span></a>
      </div>
    </div>
  </nav>
  <div></div>
  `
})
export class NavbarComponent implements OnInit, OnDestroy {
  menuOpen = false;
  private routerSub?: Subscription;
  cartSub?: Subscription;
  cartCount = 0;

  constructor(private router: Router, private cart: CartService) {}

  ngOnInit(): void {
    // Close mobile menu when navigation finishes to avoid it staying open after route change
    this.routerSub = this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.menuOpen = false;
      }
    });

    // Watch cart to display item count
    this.cartSub = this.cart.cart$.subscribe(items => this.cartCount = items.reduce((s, it) => s + it.qty, 0));
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
    this.cartSub?.unsubscribe();
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}
