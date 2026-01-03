import { Component, OnInit } from '@angular/core';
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
  ngOnInit() {
    AOS.init({ duration: 1200, once: true });
  }
}
