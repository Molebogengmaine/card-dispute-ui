import { ChangeDetectorRef,Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Transaction } from '../../../models/transaction.model';
import { Dispute } from '../../../models/dispute.model';

import { TransactionService } from '../../../service/transaction.service';
import { DisputeService } from '../../../service/dispute.service';

import { DisputeForm } from '../../disputes/dispute-form/dispute-form';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [
    CommonModule,
    DisputeForm
  ],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css'
})
export class TransactionList implements OnInit {

  private readonly cdr =
  inject(ChangeDetectorRef);

  private readonly transactionService =
    inject(TransactionService);

  private readonly disputeService =
    inject(DisputeService);

  transactions: Transaction[] = [];

  disputes: Dispute[] = [];

  selectedTransaction: Transaction | null = null;

  currentPage = 0;

  pageSize = 5;

  totalPages = 0;

  totalElements = 0;


  ngOnInit(): void {

  this.loadTransactions();

  this.disputeService.disputes$
    .subscribe(disputes => {
      this.disputes = disputes;

      this.cdr.markForCheck();
    });

  this.disputeService
    .loadCustomerDisputes(1);
}

 loadTransactions(): void {

  this.transactionService
    .getCustomerTransactions(
      1,
      this.currentPage,
      this.pageSize
    )
    .subscribe({
      next: page => {

        this.transactions = page.content;
        this.totalPages = page.totalPages;
        this.totalElements = page.totalElements;
        this.currentPage = page.number;

        this.cdr.markForCheck();
      },
      error: error => {
        console.error(
          'Failed to load transactions',
          error
        );
      }
    });
}

  selectTransaction(
    transaction: Transaction
  ): void {

    this.selectedTransaction =
      transaction;
  }

  closeDisputeForm(): void {

    this.selectedTransaction =
      null;
  }

  hasActiveDispute(
    transactionId: number
  ): boolean {

    return this.disputes.some(
      dispute =>
        dispute.transactionId === transactionId &&
        dispute.status === 'UNDER_REVIEW'
    );
  }

  previousPage(): void {

    if (this.currentPage > 0) {

      this.currentPage--;

      this.loadTransactions();
    }
  }

  nextPage(): void {

    if (
      this.currentPage <
      this.totalPages - 1
    ) {

      this.currentPage++;

      this.loadTransactions();
    }
  }
}