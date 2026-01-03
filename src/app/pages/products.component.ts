
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';

interface Product {
  id: string;
  name: string;
  desc: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html'
})
export class ProductsComponent {
  products: Product[] = [
    { id: 'btn', name: 'Button Mushroom', desc: 'Classic, versatile white mushrooms.', price: 250, image: 'assets/images/mushroom1.jpg' },
    { id: 'oyster', name: 'Oyster Mushroom', desc: 'Delicate texture and subtle, savory notes.', price: 320, image: 'assets/images/mushroom2.jpg' },
    { id: 'milky', name: 'Milky Mushroom', desc: 'Firm texture with a mild, nutty flavor.', price: 400, image: 'assets/images/mushroom3.jpg' }
  ];

  // Set your WhatsApp number here (international format, no +)
  waNumber = '1234567890';

  constructor(private cart: CartService, private router: Router) {}

  addToCart(product: Product) {
    this.cart.addItem({ id: product.id, name: product.name, price: product.price, qty: 1, image: product.image });
    this.router.navigate(['/cart']);
  }

  waLink(p: Product) {
    const text = `Hi GreenGrow, I'd like to order ${p.name} - 1kg`;
    return `https://wa.me/${this.waNumber}?text=${encodeURIComponent(text)}`;
  }
}
