import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeDashboardComponent } from './component/home-dashboard/home-dashboard.component';
import { UserDashbaordComponent } from './component/user-dashbaord/user-dashbaord.component';
import { ProductDashboardComponent } from './component/product-dashboard/product-dashboard.component';
import { ProductFormComponent } from './component/product-dashboard/product-form/product-form.component';
import { ProductDetailsComponent } from './component/product-dashboard/product-details/product-details.component';
import { NoPageFoundComponent } from './component/no-page-found/no-page-found.component';
import { FairDashboardComponent } from './component/fair-dashboard/fair-dashboard.component';
import { UserFormComponent } from './component/user-dashbaord/user-form/user-form.component';
import { UserDetailsComponent } from './component/user-dashbaord/user-details/user-details.component';
import { AuthComponent } from './component/auth/auth.component';
import { AuthGuard } from './services/authguard';
import { UserRoleGuard } from './services/user-role.guard';
import { CanDeactivateGuard } from './services/can-deactivate.guard';
import { FairDetailComponent } from './component/fair-dashboard/fair-detail/fair-detail.component';
import { PagenotfoundComponent } from './component/pagenotfound/pagenotfound.component';

const routes: Routes = [
  {
    path: '',
    component: AuthComponent
  },
  {
    path: 'home',
    component: HomeDashboardComponent,
    canActivate: [AuthGuard, UserRoleGuard],
    data: {
      userRoles: ['buyer', 'admin', 'superAdmin']
    }
  },
  {
    path: 'users',
    component: UserDashbaordComponent,
    title: 'Users',
    canActivate: [AuthGuard, UserRoleGuard],
    data: {
      userRoles: ['admin', 'superAdmin']
    },
    children: [
      {
        path: 'addUser',
        component: UserFormComponent
      },
      {
        path: ':userid',
        component: UserDetailsComponent
      },
      {
        path: ':userid/edit',
        component: UserFormComponent,
        canDeactivate: [CanDeactivateGuard]
      }
    ]
  },
  {
    path: 'product',
    component: ProductDashboardComponent,
    title: 'Products',
    canActivate: [AuthGuard, UserRoleGuard],
    data: {
      userRoles: ['buyer', 'admin', 'superAdmin']
    },
    children: [
      {
        path: 'addProduct',
        component: ProductFormComponent
      },
      {
        path: ':productid',
        component: ProductDetailsComponent
      },
      {
        path: ':productid/edit',
        component: ProductFormComponent,
        canDeactivate: [CanDeactivateGuard]

      },
      {
        path: 'page-not-found',
        component: NoPageFoundComponent
      },
      {
        path: '**',
        redirectTo: 'page-not-found'
      }
    ]
  },

  {
    path: 'fairs',
    component: FairDashboardComponent,
    title: 'Fairs',
    canActivate: [AuthGuard, UserRoleGuard],
    data: {
      userRoles: ['superAdmin']
    },
    children: [
      {
        path: ':fairsId',
        component: FairDetailComponent

      }
    ]

  },

  {
    path: 'page-not-found',
    component: PagenotfoundComponent,
    data: {
      msg: `Page not Found using static data !!!`
    }
  },
  {
    path: '**',
    redirectTo: 'page-not-found'
  }

];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
