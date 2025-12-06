import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../model/product';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly storageKey = 'products';
  private readonly cartItems$ = new BehaviorSubject<Product[]>(
    this.readFromStorage()
  );

  getItems(): Observable<Product[]> {
    return this.cartItems$.asObservable();
  }

  getItemCount(): Observable<number> {
    return this.cartItems$.pipe(
      map((items) => items.reduce((total, item) => total + Number(item.amount || 0), 0))
    );
  }

  getSnapshot(): Product[] {
    return this.cartItems$.getValue();
  }

  addOrUpdate(product: Product, quantity: string): void {
    const items = [...this.getSnapshot()];
    const existingIndex = items.findIndex((item) => item.id === product.id);

    if (existingIndex >= 0) {
      items[existingIndex] = { ...items[existingIndex], amount: quantity };
    } else {
      items.push({ ...product, amount: quantity });
    }

    this.persist(items);
  }

  updateQuantity(productId: number, quantity: string): void {
    const items = this.getSnapshot().map((item) =>
      item.id === productId ? { ...item, amount: quantity } : item
    );
    this.persist(items);
  }

  remove(productId: number): void {
    const filtered = this.getSnapshot().filter((item) => item.id !== productId);
    this.persist(filtered);
  }

  clear(): void {
    this.persist([]);
  }

  private persist(items: Product[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
    this.cartItems$.next(items);
  }

  private readFromStorage(): Product[] {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return [];
    try {
      return JSON.parse(raw) as Product[];
    } catch (error) {
      console.warn('Failed to parse stored cart, resetting', error);
      localStorage.removeItem(this.storageKey);
      return [];
    }
  }
}
