import { Component, OnInit } from '@angular/core';
import { addIcons } from 'ionicons';
import { Observable } from 'rxjs';
import { CartItem } from '../models/cart.model';
import { CartService } from '../services/cart.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import {IonButtons, IonBackButton, IonItem, IonList, IonFooter, IonButton, IonLabel, IonIcon, IonHeader, IonToolbar, IonTitle, IonContent,
           IonRow, IonGrid, IonCol, IonThumbnail} from '@ionic/angular/standalone';
import { add, cart, remove } from 'ionicons/icons';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
     imports: [IonButtons, IonBackButton, IonItem, IonList ,IonFooter, IonButton, IonIcon,CommonModule, IonHeader, IonToolbar, IonTitle, IonContent,
     IonRow, IonLabel, IonGrid, IonCol,IonThumbnail ],
})
export class Tab2Page implements OnInit {
  cartItems$!: Observable<CartItem[]>;
  totalAmount$!: Observable<number>;
   

  constructor(private cartService: CartService, private router: Router) {
    addIcons({ remove, add, cart});
    
  }

  ngOnInit() {
    this.cartItems$ = this.cartService.getCart();
    this.totalAmount$ = this.cartService.getTotalAmount();
  }

   onIncrease(item: CartItem) {
     this.cartService.increaseCartItem(item);
   }

  onDecrease(item: CartItem) {
    this.cartService.decreaseCartItem(item);
   }

  onRemove(item: CartItem) {
    this.cartService.removeCartItem(item);
  }

  checkout() {
    console.log('Proceeding to checkout...');
    // Example: Navigate to a checkout page
     this.router.navigate(['/checkout']);
  }
}