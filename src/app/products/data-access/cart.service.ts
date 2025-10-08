import { inject, Injectable, signal } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from "environments/environment";
import { Observable, catchError, of, tap } from "rxjs";
import { Product } from "./product.model";

export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: "root"
})
export class CartService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/api/cart`;

  private readonly _cart = signal<CartItem[]>([]);
  public readonly cart = this._cart.asReadonly();

  private getAuthHeaders(): HttpHeaders {
    const token = sessionStorage.getItem("token") || localStorage.getItem("token");
    return new HttpHeaders({
      Authorization: token ? `Bearer ${token}` : "",
      "Content-Type": "application/json"
    });
  }

  public getCart(): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(this.baseUrl, { headers: this.getAuthHeaders() }).pipe(
      tap((items) => this._cart.set(items)),
      catchError((error) => {
        console.error("Erreur GET /cart :", error);
        return of([]);
      })
    );
  }

  public addToCart(productId: number): Observable<CartItem> {
    return this.http.post<CartItem>(`${this.baseUrl}/${productId}`, {}, { headers: this.getAuthHeaders() }).pipe(
      tap((newItem) => this._cart.update(items => [newItem, ...items])),
      catchError((error) => {
        console.error("Erreur POST /cart :", error);
        return of();
      })
    );
  }

  public removeFromCart(itemId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${itemId}`, { headers: this.getAuthHeaders() }).pipe(
      tap(() => this._cart.update(items => items.filter(i => i.id !== itemId))),
      catchError((error) => {
        console.error("Erreur DELETE /cart :", error);
        return of();
      })
    );
  }
}
