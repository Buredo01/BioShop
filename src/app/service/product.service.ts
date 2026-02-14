import { Injectable } from '@angular/core';
import { Product } from '../model/Product';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  collectionName = 'Products';

  constructor(private afs: AngularFirestore, private firestore: AngularFirestore,private afAuth: AngularFireAuth) { }

  // CRUD (Create, Read, Update, Delete)

  getCurrentProduct(): Observable<any> {
    return this.afAuth.authState.pipe(
      switchMap(user => {
        if (user) {
          return this.afs.collection<Product>(this.collectionName, ref => ref.where('userId', '==', user.uid)).valueChanges();
        } else {
          return of(null);
        }
      })
    );
  }
  
  create(product: Product) {
    return new Promise<any>((resolve, reject) => {
      this.firestore.collection('Products').add(product)
        .then(docRef => {
          const newProduct = { ...product, id: docRef.id };
          resolve(newProduct);
        })
        .catch(error => {
          reject(error);
        });
    });
  }

  getAll() {
    return this.afs.collection<Product>(this.collectionName).valueChanges();
  }

  getById(id: string) {
    return this.afs.collection<Product>(this.collectionName).doc(id).valueChanges();
  }

  update(Product: Product) {
    return this.afs.collection<Product>(this.collectionName).doc(Product.id).set(Product);
  }

  delete(id: string) {
    return this.afs.collection<Product>(this.collectionName).doc(id).delete();
  } 
}