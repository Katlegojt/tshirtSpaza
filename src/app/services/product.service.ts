import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Ionic T-Shirt', price: 25.99, description: 'A cool t-shirt for Ionic devs.', imageUrl: '/assets/tshirt.jpg' },
    { id: 2, name: 'Angular Mug', price: 12.50, description: 'Start your day with Angular.', imageUrl: 'https://via.placeholder.com/150' },
    { id: 3, name: 'Capacitor Hat', price: 19.99, description: 'Show your native pride.', imageUrl: 'https://via.placeholder.com/150' },
    { id: 4, name: 'StencilJS Stickers', price: 4.99, description: 'High-quality sticker pack.', imageUrl: 'https://via.placeholder.com/150' }
  ];

  constructor() { }

  getProducts(): Observable<Product[]> {
    // HTTP request here
    // e.g., return this.http.get<Product[]>('https://api.yourecommerce.com/products');
    return of(this.products);
  }

  getProductById(id: number): Observable<Product | undefined> {
    const product = this.products.find(p => p.id === id);
    return of(product);
  }


  
}