import { Routes } from "@angular/router";
import { HomeComponent } from "./shared/features/home/home.component";
import { PRODUCTS_ROUTES } from "./products/products.routes";

export const APP_ROUTES: Routes = [
  { path: "home", component: HomeComponent },
  {
    path: "products",
    children: PRODUCTS_ROUTES
  },
  { path: "", redirectTo: "products/list", pathMatch: "full" }
];
