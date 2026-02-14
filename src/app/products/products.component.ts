import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Cart } from '../model/Cart';
import { Product } from '../model/Product';
import { AuthService } from '../service/auth.service';
import { CartService } from '../service/cart.service';
import { ProductService } from '../service/product.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {}

  products: Product[] = [];
  private subscription: Subscription | undefined;

  ngOnInit(): void {
    this.productService.getAll().subscribe(
      (data: Product[]) => {
        this.products = data;
      },
      (error) => {
        console.error('Failed to fetch products:', error);
      }
    );
  }
  ngOnDestroy(): void {
    // Leiratkozás az eseményekről vagy a feliratkozásokról, ha vannak
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
  addToCart(product: Product): void {
    // Ellenőrizzük, hogy a felhasználó be van-e jelentkezve
    this.authService.isUserLoggedIn().subscribe(user => {
      if (user && user.uid) {
        // Ha be van jelentkezve, hozzáadjuk a terméket a kosárhoz
        const newCart: Cart = {
          id:'0',
          userId: user.uid,
          productId: product.id,
          quantity:1
        };
  
        this.cartService.create(newCart).then((docRef) => {
          const newCartWithId: Cart = { ...newCart, id: docRef.id };
          this.cartService.update(newCartWithId);
          console.log('Új termék hozzáadva a kosárhoz:', newCartWithId);
          this.snackBar.open('A termék sikeresen hozzá lett adva a kosárhoz!', 'Bezár', {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top'
          });
        }).catch(error => {
          console.error('Hiba történt a termék hozzáadása közben:', error);
          this.snackBar.open('Hiba történt a termék hozzáadása közben. Kérlek próbáld újra később!', 'Bezár', {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top'
          });
        });
      } else {
        // Ha nincs bejelentkezve, jelezzük a felhasználónak, hogy be kell jelentkeznie
        this.snackBar.open('A termék hozzáadásához kérlek először jelentkezz be!', 'Bezár', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
      }
    });
  }  
}
