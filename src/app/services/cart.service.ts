import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private storageKey = 'cart';
  private _cart$ = new BehaviorSubject<CartItem[]>(this.loadCart());
  cart$ = this._cart$.asObservable();

  constructor() {}

  private loadCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error('Failed to load cart from localStorage', e);
      return [];
    }
  }

  private saveCart(cart: CartItem[]) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
    this._cart$.next(cart);
  }

  getCart(): CartItem[] {
    return this._cart$.getValue();
  }

  addItem(item: CartItem) {
    const cart = [...this.getCart()];
    const idx = cart.findIndex(c => c.id === item.id);
    if (idx > -1) {
      cart[idx].qty += item.qty;
    } else {
      cart.push({ ...item });
    }
    this.saveCart(cart);
  }

  updateQuantity(id: string, qty: number) {
    const cart = this.getCart().map(i => i.id === id ? { ...i, qty: Math.max(0, qty) } : i).filter(i => i.qty > 0);
    this.saveCart(cart);
  }

  removeItem(id: string) {
    const cart = this.getCart().filter(i => i.id !== id);
    this.saveCart(cart);
  }

  clearCart() {
    this.saveCart([]);
  }

  totalPrice(): number {
    return this.getCart().reduce((s, i) => s + i.price * i.qty, 0);
  }
}
