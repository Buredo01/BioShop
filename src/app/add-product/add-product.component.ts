import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Product } from '../model/Product';
import { ProductService } from '../service/product.service';
import { DialogComponent } from '../dialog/dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent implements OnInit {
  addForm = new FormGroup({
    id:new FormControl(''),
    name: new FormControl(''),
    price: new FormControl(''),
    description: new FormControl('')
  });

  constructor(
    private router: Router,
    private productService: ProductService,
    private snackBar: MatSnackBar,
    private dialog:MatDialog
  ) {}
  
  private subscription: Subscription | undefined;

  ngOnInit(): void {
    this.addForm = new FormGroup({
      id:new FormControl(''),
      name: new FormControl(''),
      price: new FormControl(''),
      description: new FormControl('')
    });
  }

  ngOnDestroy(): void {
    // Leiratkozás az eseményekről vagy a feliratkozásokról, ha vannak
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  onSubmit() {
    // Ellenőrizd, hogy a beviteli mezők megfelelőek-e
    if (!this.addForm.valid) {
      this.snackBar.open('Kérlek töltsd ki az összes mezőt!', 'Bezár', {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'top'
      });
      return;
    }

    const newProduct: Product = {
      id:'0',
      name: this.addForm.get('name')?.value as string,
      price: parseInt(this.addForm.get('price')?.value as string),
      description: this.addForm.get('description')?.value as string,
      pictureUrl:"../../assets/noimg.jfif",
    };

    console.log(newProduct);
    this.productService.create(newProduct).then((docRef) => {
      const newProductWithId: Product = { ...newProduct, id: docRef.id };
      this.productService.update(newProductWithId);
      console.log('Új termék hozzáadva:', newProductWithId);
      this.router.navigate(['/products']);
      this.snackBar.open('Az új termék sikeresen hozzá lett adva!', 'Bezár', {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'top'
      });
    }).catch(error => {
      console.error('Hiba történt az új termék hozzáadása közben:', error);
      this.snackBar.open('Hiba történt az új termék hozzáadása közben. Kérlek próbáld újra később!', 'Bezár', {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'top'
      });
    });
  }

  openDialog() {
    this.dialog.open(DialogComponent).afterClosed().subscribe(result => {
      // Itt kezeld a dialógus visszatérési értékét vagy egyéb logikát
    });
  }
}
