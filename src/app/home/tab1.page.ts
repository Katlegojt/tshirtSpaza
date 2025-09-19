import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent} from '@ionic/angular/standalone';
import {IonCol, IonRow, IonCard, IonCardHeader, IonCardSubtitle, IonGrid, IonCardTitle} from '@ionic/angular/standalone';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service'
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [CommonModule, IonCardTitle, IonHeader, IonToolbar, IonTitle, IonContent,
     IonRow, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonGrid, IonCol],
})
export class Tab1Page implements OnInit {

 
  products: Product[] = [];

  constructor(private productService: ProductService, private router: Router) { 
   
  }

  ngOnInit() {
    this.productService.getProducts().subscribe(res => {
      this.products = res;
    });
  }

  goToProductDetail(id: number) {
    this.router.navigate(['/product-detail', id]);
  }

}
