import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, map, switchMap, takeUntil } from 'rxjs';
import { Product } from 'src/app/model/product';
import { CartService } from 'src/app/service/cart.service';
import { ProductService } from 'src/app/service/product.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss'],
})
export class ProductDetailComponent implements OnInit, OnDestroy {
  product?: Product;
  quantityOptions: string[] = ['1', '2', '3', '4', '5'];
  quantity = '1';
  private destroy$ = new Subject<void>();

  constructor(
    private readonly route: ActivatedRoute,
    private readonly productService: ProductService,
    private readonly cartService: CartService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        map((params) => Number(params.get('id'))),
        switchMap((id) => this.productService.findProductById(id)),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (item) => (this.product = item),
        error: (error) => console.error('Unable to load product detail', error),
      });
  }

  onQuantityChange(value: string): void {
    this.quantity = value;
  }

  addToCart(product: Product | undefined): void {
    if (!product) return;
    this.cartService.addOrUpdate(product, this.quantity);
    this.router.navigate(['/shopping-cart']);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
