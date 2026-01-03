
import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import AOS from 'aos';

@Component({
  selector: 'app-root',
  template: `
    <app-navbar></app-navbar>
    <router-outlet></router-outlet>
    <app-footer></app-footer>
  `
})
export class AppComponent implements OnInit {
  constructor(private router: Router) {}
  ngOnInit() {
    AOS.init({ duration: 1200, once: true, easing: 'ease-out-cubic' });
    this.router.events.subscribe(e => {
      if (e instanceof NavigationEnd) setTimeout(() => AOS.refresh(), 100);
    });
  }
}
