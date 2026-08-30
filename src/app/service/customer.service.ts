import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Customer } from '../models/customer.model';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  private readonly http = inject(HttpClient);

  private readonly baseUrl =
    'http://localhost:8080/api/customers';

  getCustomer(
    customerId: number
  ): Observable<Customer> {

    return this.http.get<Customer>(
      `${this.baseUrl}/${customerId}`
    );
  }
}