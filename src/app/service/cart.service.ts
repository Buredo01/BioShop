import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Observable, switchMap, of } from 'rxjs';
import { Cart } from '../model/Cart';
import { User } from '../model/User';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  collectionName = 'Cart';

  constructor(private afs: AngularFirestore, private firestore: AngularFirestore,public afAuth: AngularFireAuth) { }

  // CRUD (Create, Read, Update, Delete)

  create(cart: Cart) {
    return new Promise<any>((resolve, reject) => {
      this.firestore.collection('Cart').add(cart)
        .then(docRef => {
          const newCart = { ...cart, id: docRef.id };
          resolve(newCart);
        })
        .catch(error => {
          reject(error);
        });
    });
  }

  getAll() {
    return this.afs.collection<Cart>(this.collectionName).valueChanges();
  }

  getById(id: string) {
    return this.afs.collection<Cart>(this.collectionName).doc(id).valueChanges();
  }

  getByUser(id: string): Observable<Cart[]> {
    return this.afs.collection<Cart>('Cart', ref => ref.where('userId', '==', id)).valueChanges();
  }
  

  update(cart: Cart) {
    return this.afs.collection<Cart>(this.collectionName).doc(cart.id).set(cart);
  }

  delete(id: string) {
    return this.afs.collection<Cart>(this.collectionName).doc(id).delete();
  }

  deleteAll(id: string) {
    return new Promise<void>((resolve, reject) => {
      this.getByUser(id).subscribe((carts: Cart[]) => {
        const batch = this.afs.firestore.batch();
        carts.forEach(cart => {
          const docRef = this.afs.collection<Cart>('Cart').doc(cart.id).ref;
          batch.delete(docRef);
        });
        batch.commit().then(() => {
          resolve();
        }).catch(error => {
          reject(error);
        });
      });
    });
  }
  
}