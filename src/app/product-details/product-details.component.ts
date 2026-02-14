import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../service/product.service';
import { Product } from '../model/Product';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Cart } from '../model/Cart';
import { AuthService } from '../service/auth.service';
import { CartService } from '../service/cart.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {

  product: Product={id:'',name:'', price:0, description:'', pictureUrl:''};
  quantity = 1;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) { }

  private subscription: Subscription | undefined;

  ngOnInit(): void {
    // Az URL-ből kiolvassuk az ID-t
    const productId = this.route.snapshot.paramMap.get('id');
    
    if (productId != null) {
      // Termék lekérdezése az ID alapján
      this.productService.getById(productId).subscribe(
        (data: Product | undefined) => {
          if (data) {
            this.product.id = data.id;
            this.product.name = data.name;
            this.product.price = data.price;
            this.product.description = data.description;
            this.product.pictureUrl = data.pictureUrl;
          } else {
            console.error('Product not found');
          }
        },
        (error) => {
          console.error('Failed to fetch product details:', error);
        }
      );
    }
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
          quantity: this.quantity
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
