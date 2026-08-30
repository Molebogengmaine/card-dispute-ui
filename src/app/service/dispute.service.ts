import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

import { Dispute } from '../models/dispute.model';
import { CreateDisputeRequest } from '../models/createdispute.model';

@Injectable({
  providedIn: 'root'
})
export class DisputeService {

  private readonly http = inject(HttpClient);

  private readonly disputeUrl =
    'http://localhost:8080/api/disputes';

  private readonly customerUrl =
    'http://localhost:8080/api/customers';

  private readonly disputesSubject =
    new BehaviorSubject<Dispute[]>([]);

  readonly disputes$ =
    this.disputesSubject.asObservable();

  loadCustomerDisputes(
    customerId: number
  ): void {

    this.http
      .get<Dispute[]>(
        `${this.customerUrl}/${customerId}/disputes`
      )
      .subscribe({
        next: disputes => {
          this.disputesSubject.next(disputes);
        },

        error: error => {
          console.error(
            'Failed to load disputes',
            error
          );
        }
      });
  }

  createDispute(
    request: CreateDisputeRequest
  ): Observable<Dispute> {

    const idempotencyKey =
      crypto.randomUUID();

    const headers = new HttpHeaders({
      'Idempotency-Key': idempotencyKey
    });

    return this.http
      .post<Dispute>(
        this.disputeUrl,
        request,
        { headers }
      )
      .pipe(
        tap(createdDispute => {

          const current =
            this.disputesSubject.value;

          this.disputesSubject.next([
            createdDispute,
            ...current
          ]);
        })
      );
  }

  cancelDispute(
    disputeId: number,
    customerId: number
  ): Observable<Dispute> {

    return this.http
      .patch<Dispute>(
        `${this.disputeUrl}/${disputeId}/cancel`,
        { customerId }
      )
      .pipe(
        tap(updatedDispute => {

          const updated =
            this.disputesSubject.value.map(
              dispute =>
                dispute.id === updatedDispute.id
                  ? updatedDispute
                  : dispute
            );

          this.disputesSubject.next(updated);
        })
      );
  }
}