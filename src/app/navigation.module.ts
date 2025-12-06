import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CheckoutFromComponent } from './component/checkout-from/checkout-from.component';
import { ProductListComponent } from './component/product-list/product-list.component';
import { CartComponent } from './component/cart/cart.component';
import { ProductDetailComponent } from './component/product-detail/product-detail.component';

interface RouteConfig {
  url: string;
  view: any;
}

const navigationPaths: RouteConfig[] = [
  { url: '', view: ProductListComponent },
  { url: 'shopping-cart', view: CartComponent },
  { url: 'item/:id', view: ProductDetailComponent },
  { url: 'order-complete/:firstName/:totalPrice', view: CheckoutFromComponent },
];

function mapToRoutes(configs: RouteConfig[]): Routes {
  return configs.map(cfg => ({
    path: cfg.url,
    component: cfg.view
  }));
}

@NgModule({
  imports: [RouterModule.forRoot(mapToRoutes(navigationPaths))],
  exports: [RouterModule],
})
export class NavigationModule {}
