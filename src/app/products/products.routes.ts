import { Routes } from "@angular/router";
import { ProductListComponent } from "./features/product-list/product-list.component";
import { CartListComponentComponent } from "./features/product-list/cart-list-component/cart-list-component.component";

export const PRODUCTS_ROUTES: Routes = [
  { path: "list", component: ProductListComponent },
  { path: "cart", component: CartListComponentComponent },
  { path: "**", redirectTo: "list" }
];
