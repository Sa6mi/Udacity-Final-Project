import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CartService } from 'src/app/service/cart.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  title = 'My Store';
  cartCount$: Observable<number> = this.cartService.getItemCount();

  constructor(private readonly cartService: CartService) {}
}
