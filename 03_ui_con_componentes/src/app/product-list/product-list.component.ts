
import { Component } from '@angular/core';
import { Product } from '../product';
import { ProductDetailComponent } from '../product-detail/product-detail.component';
import { CartComponent, CartItem } from '../cart/cart.component';

@Component({
  selector: 'app-product-list',
  imports: [ProductDetailComponent, CartComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  products: Product[] = [
    { id: 1, title: 'Keyboard' },
    { id: 2, title: 'Microphone' },
    { id: 3, title: 'Web camera' },
    { id: 4, title: 'Tablet' }
  ];
  selectedProduct: Product | undefined;
  cartItems: CartItem[] = [];

  onAdded(product: Product) {
    const existing = this.cartItems.find(item => item.product.id === product.id);
    if (existing) {
      existing.quantity++;
    } else {
      this.cartItems = [...this.cartItems, { product, quantity: 1 }];
    }
  }
}
