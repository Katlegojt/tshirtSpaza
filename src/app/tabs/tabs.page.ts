import { Component, EnvironmentInjector, inject } from '@angular/core';
import { IonBadge, IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cart } from 'ionicons/icons';
import { CartService } from '../services/cart.service';
import { Observable } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  imports: [CommonModule, IonBadge ,AsyncPipe ,IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel],
})
export class TabsPage {
  public environmentInjector = inject(EnvironmentInjector);
   cartItemCount$: Observable<number>;

 
  constructor(private cartService: CartService) {
    this.cartItemCount$ = this.cartService.getCartItemCount();
    addIcons({ cart });
  }
}
