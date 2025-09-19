import { Component, OnInit,EnvironmentInjector, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from 'src/app/models/product.model';
import { CartService } from 'src/app/services/cart.service';
import { ProductService } from 'src/app/services/product.service';
import { ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import {IonTabs, IonTabBar, IonBackButton, IonButtons, IonButton, IonIcon, IonHeader, IonToolbar, IonTitle, IonContent,
   IonCard, IonBadge, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle
} from '@ionic/angular/standalone';
import { Observable } from 'rxjs';
import { addIcons } from 'ionicons';
import { cart } from 'ionicons/icons';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss'],
  imports: [IonBackButton, IonButtons, IonButton, IonIcon, CommonModule, IonCardTitle, IonHeader, IonToolbar, IonTitle, IonContent,
     IonCard, IonBadge, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle,],

})
export class ProductDetailPage implements OnInit {
  product: Product | undefined;
  public environmentInjector = inject(EnvironmentInjector);
  cartItemCount$: Observable<number>;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService, private cartService: CartService,
    private toastCtrl: ToastController) {
    this.cartItemCount$ = this.cartService.getCartItemCount();
    addIcons({ cart });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productService.getProductById(+id).subscribe(res => {
        this.product = res;
      });
    }
  }

  async addToCart() {
    if (this.product) {
      this.cartService.addToCart(this.product);
      const toast = await this.toastCtrl.create({
        message: 'Item added to cart!',
        duration: 2000,
        position: 'bottom'
      });
      toast.present();
    }
  }
}