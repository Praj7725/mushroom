import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './pages/home.component';
import { AboutComponent } from './pages/about.component';
import { ProductsComponent } from './pages/products.component';
import { ProcessComponent } from './pages/process.component';
import { ContactComponent } from './pages/contact.component';
import { CartComponent } from './pages/cart.component';
import { BookingComponent } from './pages/booking.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'cart', component: CartComponent },
  { path: 'booking', component: BookingComponent },
  { path: 'process', component: ProcessComponent },
  { path: 'contact', component: ContactComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
