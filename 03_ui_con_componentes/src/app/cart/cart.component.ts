import { Component, input } from '@angular/core';
import { Product } from '../product';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  items = input<CartItem[]>([]);
}
