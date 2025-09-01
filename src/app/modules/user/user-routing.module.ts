import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserDashboardComponent } from './components/dashboard/user-dashboard.component';
import { UsersAccountsComponent } from './components/accounts/users-accounts.component';
import { UserCustomerComponent } from './components/customers/users-customers.component';
import { UsersPaymentsComponent } from './components/payments/users-payments.component';
import { UsersFeedbacksComponent } from './components/feedback/user-feedbacks.component';

const routes: Routes = [
  {
    path: '',
    component: UserDashboardComponent, // parent wrapper with <router-outlet>
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: UserDashboardComponent },
      { path: 'account', component: UsersAccountsComponent },
      { path: 'customer', component: UserCustomerComponent },
      { path: 'payment', component: UsersPaymentsComponent },
      { path: 'feedback', component: UsersFeedbacksComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UserRoutingModule {}
