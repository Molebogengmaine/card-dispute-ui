import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DisputeService } from '../../../service/dispute.service';
import { Dispute } from '../../../models/dispute.model';

@Component({
  selector: 'app-dispute-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dispute-list.html',
  styleUrl: './dispute-list.css'
})
export class DisputeList implements OnInit {

  private readonly disputeService =
    inject(DisputeService);

  disputes: Dispute[] = [];

  errorMessage = '';
  loading = true;

  ngOnInit(): void {
  this.disputeService.disputes$
    .subscribe(disputes => {
      this.disputes = disputes;
      this.loading = false;
    });
}

  cancelDispute(
    dispute: Dispute
  ): void {

    this.errorMessage = '';

    this.disputeService
      .cancelDispute(dispute.id, 1)
      .subscribe({
        error: error => {

          console.error(
            'Failed to cancel dispute',
            error
          );

          this.errorMessage =
            error.error?.message ??
            'Unable to cancel dispute';
        }
      });
  }
}
