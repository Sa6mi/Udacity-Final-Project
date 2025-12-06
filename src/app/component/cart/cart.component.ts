import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Product } from 'src/app/model/product';
import { CartService } from 'src/app/service/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
})
export class CartComponent implements OnInit, OnDestroy {
  cartProducts: Product[] = [];
  totalPrice = 0;
  quantityOptions: string[] = ['1', '2', '3', '4', '5'];
  @Output() userInfo = new EventEmitter();
  private destroy$ = new Subject<void>();

  constructor(
    private readonly cartService: CartService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.cartService
      .getItems()
      .pipe(takeUntil(this.destroy$))
      .subscribe((items) => {
        this.cartProducts = items;
        this.totalPrice = this.calculateTotal(items);
      });
  }

  onSubmit(value: any): void {
    const currentTotal = this.calculateTotal(this.cartProducts);
    this.cartService.clear();
    this.router.navigate([`order-complete/${value.firstName}/${currentTotal}`]);
  }

  onQuantityChange(quantity: string, product: Product): void {
    this.cartService.updateQuantity(product.id, quantity);
  }

  removeItem(id: number): void {
    const product = this.cartProducts.find(p => p.id === id);
    this.cartService.remove(id);
    if (product) {
      alert(`${product.name} has been removed from your cart.`);
    }
  }

  trackByProductId(index: number, item: Product): number {
    return item.id;
  }

  private calculateTotal(items: Product[]): number {
    const total = items.reduce(
      (sum, item) => sum + item.price * Number(item.amount || 0),
      0
    );
    return Number(total.toFixed(2));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
