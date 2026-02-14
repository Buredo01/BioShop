import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Registration } from './regstration.model';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { FormControl, FormGroup } from '@angular/forms'; 
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../service/auth.service';
import { UserService } from '../service/user.service';
import { User } from '../model/User';
import { Location } from '@angular/common';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})

export class RegistrationComponent implements OnInit {
  signUpForm = new FormGroup({
    id:new FormControl(''),
    username: new FormControl(''),
    email: new FormControl(''),
    password1: new FormControl(''),
    password2: new FormControl(''),
  });

  constructor(private router: Router,private location: Location, private authService: AuthService, private userService: UserService,private snackBar: MatSnackBar) { }

  ngOnInit(): void {
  }

  onSubmit() {
    if(this.signUpForm.get('password1')?.value == this.signUpForm.get('password2')?.value){
      console.log(this.signUpForm.value);
      this.authService.signup(this.signUpForm.get('email')?.value as string, this.signUpForm.get('password1')?.value as  string).then(cred =>{
        console.log(cred);
        const user: User = {
          id: cred.user?.uid as string,
          username: this.signUpForm.get('username')?.value as string,
          email: this.signUpForm.get('email')?.value as string,
          password: this.signUpForm.get('password1')?.value as string,
          role:false
        };
        this.userService.create(user).then(_ => {
          console.log('User added successfully.');
          this.router.navigate(['/']);
          this.snackBar.open('Sikeres bejelentkezés! Be is lépél!', 'Bezár', {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top'
          }); 
        }).catch(error => {
          console.error(error);
        })
      }).catch(error => {
        
        this.snackBar.open('Sikertelen regisztráció!\n Lehetséges okok: Foglalt email, nem egyezik a jelszó, hiányos adatok', 'Bezár', {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        }); 
        console.error(error);
      });
    }else{
      console.error("Nem eggyezik meg a két jelszó!");
    }
  }
}