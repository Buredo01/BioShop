import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../service/auth.service';
import { CartService } from '../service/cart.service';
import { ProductService } from '../service/product.service';
import { UserService } from '../service/user.service';
import { User } from '../model/User';
import { Observable, catchError, map, of } from 'rxjs';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  constructor(
    private productService: ProductService,
    private cartService: CartService,
    public authService: AuthService,
    private snackBar: MatSnackBar,
    private userService:UserService
  ) {}

  ngOnInit(): void {
  }

  logout() {
    this.authService.logout();
  }
}
