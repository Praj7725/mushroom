import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CartItem, CartService } from '../services/cart.service';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html'
})
export class BookingComponent implements OnInit, OnDestroy {
  name = '';
  phone = '';
  address = '';
  note = '';

  items: CartItem[] = [];
  total = 0;
  sub?: Subscription;

  constructor(private cart: CartService, private router: Router) {}

  ngOnInit(): void {
    this.sub = this.cart.cart$.subscribe(items => {
      this.items = items;
      this.total = this.cart.totalPrice();
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  submit() {
    if (!this.name || !this.phone || !this.address) {
      alert('Please fill name, phone and address.');
      return;
    }

    // Build order summary
    const lines = this.items.map(i => `${i.name} x${i.qty} - ₹${i.price * i.qty}`);
    lines.push(`Total: ₹${this.total}`);
    const details = `Name: ${this.name}\nPhone: ${this.phone}\nAddress: ${this.address}${this.note ? '\nNote: ' + this.note : ''}`;
    const message = encodeURIComponent(`Hi GreenGrow, I want to place an order:\n${lines.join('\n')}\n\n${details}`);

    // Replace number with your WhatsApp number (international format, no + or leading zeros)
    const waNumber = '1234567890';
    const url = `https://wa.me/${waNumber}?text=${message}`;

    // Clear cart and redirect to WhatsApp
    this.cart.clearCart();
    window.open(url, '_blank');
    this.router.navigate(['/']);
  }
}
