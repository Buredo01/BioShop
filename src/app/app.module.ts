import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { RegistrationComponent } from './registration/registration.component';
import { FooterComponent } from './footer/footer.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatCard, MatCardModule } from '@angular/material/card';
import { ProductsComponent } from './products/products.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { getStorage, provideStorage } from '@angular/fire/storage';
import { AngularFireModule } from '@angular/fire/compat';
import { MatFormField, MatFormFieldControl } from '@angular/material/form-field';
import {MatFormFieldModule} from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { AddProductComponent } from './add-product/add-product.component';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialogModule } from '@angular/material/dialog';
import { DialogComponent } from './dialog/dialog.component';
import { MatButtonModule } from '@angular/material/button';
import { LoginComponent } from './login/login.component';
import { CartComponent } from './cart/cart.component';
import { PriceFormatPipe } from './service/priceformatpipe';
import {MatDividerModule} from '@angular/material/divider';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { AuthGuard } from './auth.guard';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    RegistrationComponent,
    LoginComponent,
    FooterComponent,
    ProductsComponent,
    ProductDetailsComponent,
    AddProductComponent,
    DialogComponent,
    CartComponent,
    PriceFormatPipe,
  ],
  imports: [
    MatProgressSpinnerModule,
    MatDividerModule,
    MatCard,
    MatButtonModule,
    MatDialogModule,
    MatTooltipModule,
    MatIconModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormField,
    MatFormFieldModule,
    BrowserModule,
    AppRoutingModule,
    MatCardModule,
    AngularFireModule.initializeApp({"projectId":"my-bioshop","appId":"1:228870975447:web:7dafabce995a9cd2bce592","storageBucket":"my-bioshop.appspot.com","apiKey":"AIzaSyDbaXD8LD88D0EB007-nO9wwNR847408P8","authDomain":"my-bioshop.firebaseapp.com","messagingSenderId":"228870975447"}),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideStorage(() => getStorage())
  ],
  providers: [
    provideAnimationsAsync()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
