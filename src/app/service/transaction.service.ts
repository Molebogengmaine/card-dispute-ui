import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Transaction } from '../models/transaction.model';
import { Page } from '../models/page.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  private readonly http = inject(HttpClient);

  private readonly baseUrl =
    'http://localhost:8080/api/customers';

 getCustomerTransactions(
  customerId: number,
  page: number,
  size: number
): Observable<Page<Transaction>> {

  return this.http.get<Page<Transaction>>(
    `${this.baseUrl}/${customerId}/transactions`,
    {
      params: {
        page,
        size
      }
    }
  );
}
}