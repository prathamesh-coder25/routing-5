import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NavbarComponent } from './component/navbar/navbar.component';
import { HomeDashboardComponent } from './component/home-dashboard/home-dashboard.component';
import { UserDashbaordComponent } from './component/user-dashbaord/user-dashbaord.component';
import { ProductDashboardComponent } from './component/product-dashboard/product-dashboard.component';
import { FairDashboardComponent } from './component/fair-dashboard/fair-dashboard.component';
import { ProductFormComponent } from './component/product-dashboard/product-form/product-form.component';
import { ProductDetailsComponent } from './component/product-dashboard/product-details/product-details.component';
import { GetConfirmComponent } from './component/get-confirm/get-confirm.component';
import { NoPageFoundComponent } from './component/no-page-found/no-page-found.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from './material/material.module';
import { UserDetailsComponent } from './component/user-dashbaord/user-details/user-details.component';
import { UserFormComponent } from './component/user-dashbaord/user-form/user-form.component';
import { AuthComponent } from './component/auth/auth.component';
import { HttpClientModule } from '@angular/common/http';
import { FairCardComponent } from './component/fair-dashboard/fair-card/fair-card.component';
import { FairDetailComponent } from './component/fair-dashboard/fair-detail/fair-detail.component';
import { PagenotfoundComponent } from './component/pagenotfound/pagenotfound.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HomeDashboardComponent,
    UserDashbaordComponent,
    ProductDashboardComponent,
    FairDashboardComponent,
    ProductFormComponent,
    ProductDetailsComponent,
    GetConfirmComponent,
    NoPageFoundComponent,
    UserDetailsComponent,
    UserFormComponent,
    AuthComponent,
    FairCardComponent,
    FairDetailComponent,
    PagenotfoundComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MaterialModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
