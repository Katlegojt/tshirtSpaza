import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { CartItem } from '../models/cart.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart = new BehaviorSubject<CartItem[]>([]);

  constructor() { }

  getCart(): Observable<CartItem[]> {
    return this.cart.asObservable();
  }

  addToCart(product: Product) {
    const currentCart = this.cart.getValue();
    const existingItem = currentCart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      currentCart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        imageUrl: product.imageUrl,
      });
    }

    this.cart.next(currentCart);
  }

  // Add methods for remove, decrease quantity, get total, etc.
  getCartItemCount(): Observable<number> {
    return new Observable(observer => {
        this.cart.subscribe(cartItems => {
            const count = cartItems.reduce((acc, item) => acc + item.quantity, 0);
            observer.next(count);
        });
    });
  }
    removeCartItem(itemToRemove: CartItem) {
    const currentCart = this.cart.getValue();
    const updatedCart = currentCart.filter(item => item.id !== itemToRemove.id);
    this.cart.next(updatedCart);
  }
  

  increaseCartItem(itemToIncrease: CartItem) {
    const currentCart = this.cart.getValue();
    const existingItem = currentCart.find(item => item.id === itemToIncrease.id);
    if (existingItem) {
      existingItem.quantity += 1;
    }
    this.cart.next(currentCart);
  }

   // Decrease an item's quantity
  decreaseCartItem(itemToDecrease: CartItem) {
    let currentCart = this.cart.getValue();
    const existingItem = currentCart.find(item => item.id === itemToDecrease.id);

    if (existingItem) {
      existingItem.quantity -= 1;
      // If quantity is zero, remove the item completely
      if (existingItem.quantity === 0) {
        currentCart = currentCart.filter(item => item.id !== itemToDecrease.id);
      }
    }
    this.cart.next(currentCart);
  }

   getTotalAmount(): Observable<number> {
    return this.cart.pipe(
      map((cartItems: any[]) => cartItems.reduce((acc, item) => acc + (item.quantity * item.price), 0))
    );
  }

  clearCart() {
  this.cart.next([]);
}

  

  
}