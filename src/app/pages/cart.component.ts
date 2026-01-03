import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { CartItem, CartService } from '../services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit, OnDestroy {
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

  increase(item: CartItem) {
    this.cart.updateQuantity(item.id, item.qty + 1);
  }

  decrease(item: CartItem) {
    this.cart.updateQuantity(item.id, item.qty - 1);
  }

  remove(item: CartItem) {
    this.cart.removeItem(item.id);
  }

  clear() {
    this.cart.clearCart();
  }

  proceedToBooking() {
    this.router.navigate(['/booking']);
  }
}
