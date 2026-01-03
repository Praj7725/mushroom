
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar.component';
import { FooterComponent } from './components/footer.component';
import { HomeComponent } from './pages/home.component';
import { AboutComponent } from './pages/about.component';
import { ProductsComponent } from './pages/products.component';
import { CartComponent } from './pages/cart.component';
import { BookingComponent } from './pages/booking.component';
import { ProcessComponent } from './pages/process.component';
import { ContactComponent } from './pages/contact.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent, NavbarComponent, FooterComponent,
    HomeComponent, AboutComponent, ProductsComponent, ProcessComponent, ContactComponent,
    CartComponent, BookingComponent
  ],
  imports: [
    BrowserModule, BrowserAnimationsModule,
    FormsModule,
    RouterModule.forRoot([
      { path: '', component: HomeComponent },
      { path: 'about', component: AboutComponent },
      { path: 'products', component: ProductsComponent },
      { path: 'process', component: ProcessComponent },
      { path: 'contact', component: ContactComponent },
      { path: 'cart', component: CartComponent },
      { path: 'booking', component: BookingComponent }
    ])
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
