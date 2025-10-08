import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CartService } from 'app/products/data-access/cart.service';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-cart-list-component',
  standalone: true,
imports: [CommonModule, ButtonModule],  
templateUrl: './cart-list-component.component.html',
  styleUrl: './cart-list-component.component.css'
})
export class CartListComponentComponent {
  private readonly cartService = inject(CartService);
  public readonly cart = this.cartService.cart;

  ngOnInit() {
    this.cartService.getCart().subscribe();
  }

  remove(itemId: number) {
    this.cartService.removeFromCart(itemId).subscribe();
  }
}
