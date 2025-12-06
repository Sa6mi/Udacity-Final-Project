import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, ReplaySubject } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { Product } from '../model/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly apiDataUrl = '/assets/data.json';
  private readonly productCache$ = new ReplaySubject<Product[]>(1);
  private readonly products$ = this.httpClient
    .get<Product[]>(this.apiDataUrl)
    .pipe(shareReplay(1));

  constructor(private readonly httpClient: HttpClient) {
    this.products$.subscribe({
      next: (items) => this.productCache$.next(items),
      error: () => this.productCache$.next([]),
    });
  }

  getProducts(): Observable<Product[]> {
    return this.products$;
  }

  getCachedProducts(): Observable<Product[]> {
    return this.productCache$.asObservable();
  }

  findProductById(productId: number): Observable<Product | undefined> {
    return this.getProducts().pipe(
      map((items) => items.find((item) => item.id === productId))
    );
  }
}
