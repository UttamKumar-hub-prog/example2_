import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet, MatButtonModule],
  template: `
    <a mat-raised-button color="primary" routerLink="/user/dashboard">
      User Dashboard
    </a>

    <button mat-button routerLink="/user/dashboard">Dashboard</button>
    <button mat-button routerLink="/user/account">Accounts</button>
    <button mat-button routerLink="/user/customer">Customer</button>
    <button mat-button routerLink="/user/payment">Payments</button>
    <button mat-button routerLink="/user/feedback">Feedback</button>

    <router-outlet></router-outlet>
  `,
  styles: [
    `
      .table-actions {
        display: flex;
        gap: 12px;
        margin: 16px 0;
      }
    `,
  ],
})
export class UserDashboardComponent {}
