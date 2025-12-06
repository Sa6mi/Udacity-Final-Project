import { Component, Input } from '@angular/core';
import { Product } from 'src/app/model/product';
import { CartService } from 'src/app/service/cart.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
export class ProductComponent {
  @Input() productItem!: Product;
  quantity = '1';
  quantityOptions: string[] = ['1', '2', '3', '4', '5'];

  constructor(private readonly cartService: CartService) {}

  onQuantityChange(value: string): void {
    this.quantity = value;
  }

  addToCart(product: Product): void {
    this.cartService.addOrUpdate(product, this.quantity);
    alert(`${product.name} (x${this.quantity}) saved to your cart.`);
  }
}
