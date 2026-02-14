import { Component, OnInit } from '@angular/core';
import { CartService } from '../service/cart.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Product } from '../model/Product';
import { AuthService } from '../service/auth.service';
import { ProductService } from '../service/product.service';
import { Cart } from '../model/Cart';
import { Router } from '@angular/router';
import { UserService } from '../service/user.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  constructor(
    private userService: UserService,
    private productService: ProductService,
    private cartService: CartService,
    public authService: AuthService,
    private snackBar: MatSnackBar,
    private router: Router,
  ) {}

  carts: Cart[] = [];
  products: Product[] = [];
  cartItemsWithTotalPrice: { id: string, product: Product, quantity: number, totalPrice: number }[] = [];
  user='';
  private userIdSubscription: Subscription | undefined;

  ngOnInit(): void {
    this.authService.getUserId().subscribe(userId => {
      if (userId) {
        this.user = userId;
        // Kosár elemeinek lekérése
        this.cartService.getByUser(userId).subscribe(
          (data: Cart[]) => {
            this.carts = data;
            // Termékek lekérése a cartService alapján
            this.products = []; // Tömbök kinullázása
            this.cartItemsWithTotalPrice = []; // Tömbök kinullázása
            this.carts.forEach(cartItem => {
              this.productService.getById(cartItem.productId).subscribe(
                (product: Product | undefined) => {
                  if (product) {
                    this.products.push(product); // Termék hozzáadása a products tömbhöz
                    // Kosár elemeinek hozzáadása a cartItemsWithTotalPrice tömbhöz
                    this.cartItemsWithTotalPrice.push({
                      id: cartItem.id,
                      product: product,
                      quantity: cartItem.quantity,
                      totalPrice: cartItem.quantity * product.price
                    });
                  } else {
                    console.error('Product not found for cart item:', cartItem);
                  }
                },
                (error) => {
                  console.error('Failed to fetch product details for cart item:', error);
                }
              );
            });
          },
          (error) => {
            console.error('Failed to fetch cart items:', error);
          }
        );
      } else {
        // Tömbök kinullázása, ha nincs bejelentkezett felhasználó
        this.carts = [];
        this.products = [];
        this.cartItemsWithTotalPrice = [];
        this.snackBar.open('Nem vagy bejelentkezve!', 'Bezár', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
      }
    });
  }
  

  vankosar(){
      return(this.carts.length>0);
  }

  deleteProductFromCart(id: string) {
    if (this.authService.isUserLoggedIn()) {
      this.cartService.delete(id).then(() => {
        this.snackBar.open('A termék törölve a kosárból', 'Bezár', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
        // Kosár újratöltése a törlés után
        this.ngOnInit();
      }).catch(error => {
        console.error('Hiba történt a termék törlése közben:', error);
        this.snackBar.open('Hiba történt a termék törlése közben. Kérlek próbáld újra később!', 'Bezár', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
      });
    } else {
      this.snackBar.open('Nem vagy bejelentkezve!', 'Bezár', {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'top'
      });
    }
  }

  order(){
    if (this.authService.isUserLoggedIn() && this.user!='') {
      this.cartService.deleteAll(this.user).then(() => {
        this.snackBar.open('Megrendelés elküldve', 'Bezár', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
        // Kosár újratöltése a törlés után
        this.ngOnInit();
      }).catch(error => {
        console.error('Hiba történt a rendelés közben:', error);
        this.snackBar.open('Hiba történt a rendelés közben. Kérlek próbáld újra később!', 'Bezár', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
      });
    } else {
      this.snackBar.open('Nem vagy bejelentkezve!', 'Bezár', {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'top'
      });
    }
  }
}
