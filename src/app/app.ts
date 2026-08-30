import { Component, inject, OnInit } from '@angular/core';

import { TransactionList } from './features/transactions/transaction-list/transaction-list';
import { DisputeList } from './features/disputes/dispute-list/dispute-list';

import { CustomerService } from './service/customer.service';
import { Customer } from './models/customer.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    TransactionList,
    DisputeList,
    CommonModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  private readonly customerService =
    inject(CustomerService);

  customer: Customer | null = null;

  ngOnInit(): void {

    this.customerService
      .getCustomer(1)
      .subscribe({
        next: customer => {
          this.customer = customer;
        },

        error: error => {
          console.error(
            'Failed to load customer',
            error
          );
        }
      });
  }
}