import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormGroup } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../service/auth.service';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { UserService } from '../service/user.service';
import { User } from '../model/User';
import { Location } from '@angular/common';
import {Login} from './login.model';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm = new FormGroup({
    email: new FormControl(''),
    password: new FormControl('')
  });

  loading:boolean=false;
  constructor(private router: Router, private authService: AuthService, private snackBar: MatSnackBar) { }

  ngOnInit(): void {
  }

  onSubmit() {
    if (this.loginForm.get('email')?.value as string != '' && this.loginForm.get('password')?.value as string != '') {
      this.loading = true;
      this.authService.login(this.loginForm.get('email')?.value as string, this.loginForm.get('password')?.value as string)
        .then(() => {
          // Sikeres bejelentkezés esetén átirányítás
          this.loading = false;
          this.router.navigate(['/']);
          // Sikeres bejelentkezés üzenet megjelenítése
          this.snackBar.open('Sikeres bejelentkezés!', 'Bezár', {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top'
          });
        }).catch(error => {
          this.loading = false;
          // Sikertelen bejelentkezés esetén hibaüzenet megjelenítése
          this.snackBar.open('Sikertelen bejelentkezés! Kérlek, ellenőrizd az email címed és a jelszavad.', 'Bezár', {
            duration: 4000,
            horizontalPosition: 'center',
            verticalPosition: 'top'
          });
        });
    } else {
      this.snackBar.open('Sikertelen bejelentkezés! Kérlek, ellenőrizd az email címed és a jelszavad.', 'Bezár', {
        duration: 4000,
        horizontalPosition: 'center',
        verticalPosition: 'top'
      });
    }
  }
  
}
