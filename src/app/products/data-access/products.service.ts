import { Injectable, inject, signal } from "@angular/core";
import { Product } from "./product.model";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { catchError, Observable, of, tap } from "rxjs";
import { environment } from "environments/environment";

@Injectable({
    providedIn: "root"
}) export class ProductsService {

    private readonly http = inject(HttpClient);
    private readonly path = "/api/products";
    private readonly baseUrl = `${environment.apiUrl}/api/products`;

    private readonly _products = signal<Product[]>([]);

    public readonly products = this._products.asReadonly();

//  Cette méthode ajoute automatiquement le token d’authentification dans chaque requête HTTP afin de sécuriser l’accès à l’API
  private getAuthHeaders(): HttpHeaders {
      const token = sessionStorage.getItem("token") || localStorage.getItem("token");
    return new HttpHeaders({
      Authorization: token ? `Bearer ${token}` : "",
      "Content-Type": "application/json"
    });
  }

    public get(): Observable<Product[]> {
          return this.http.get<Product[]>(this.baseUrl, { headers: this.getAuthHeaders() }).pipe(
            catchError((error) => {
                return this.http.get<Product[]>("assets/products.json");
            }),
            tap((products) => this._products.set(products)),
        );
    }

    public create(product: Product): Observable<Product> {
         return this.http.post<Product>(this.baseUrl, product, { headers: this.getAuthHeaders() }).pipe(
           tap((newProduct) =>
          this._products.update(products => [newProduct, ...products])
         ),
           catchError((error) => {
          console.error("Erreur POST produit :", error);
         return of(product);
    })
       );
    }


  
     public update(product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/${product.id}`, product, { headers: this.getAuthHeaders() }).pipe(
      tap((updated) =>
        this._products.update(products =>
          products.map(p => p.id === updated.id ? updated : p)
        )
      ),
      catchError((error) => {
        console.error("Erreur PUT produit :", error);
        return of(product);
      })
    );
  }

    public delete(productId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${productId}`, { headers: this.getAuthHeaders() }).pipe(
      tap(() =>
        this._products.update(products =>
          products.filter(p => p.id !== productId)
        )
      ),
      catchError((error) => {
        console.error("Erreur DELETE produit :", error);
        return of();
      })
    );
  }
}