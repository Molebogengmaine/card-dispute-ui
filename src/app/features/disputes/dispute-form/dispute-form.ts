import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Transaction } from '../../../models/transaction.model';
import { DisputeService } from '../../../service/dispute.service';
import { CreateDisputeRequest } from '../../../models/createdispute.model';

@Component({
  selector: 'app-dispute-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './dispute-form.html',
  styleUrl: './dispute-form.css'
})
export class DisputeForm {

  private readonly formBuilder = inject(FormBuilder);
  private readonly disputeService = inject(DisputeService);

  @Input({ required: true })
  transaction!: Transaction;

  @Output()
  cancel = new EventEmitter<void>();


@Output()
submitted = new EventEmitter<void>();


  disputeForm = this.formBuilder.group({
    reason: ['', Validators.required],

    description: [
      '',
      [
        Validators.required,
        Validators.maxLength(500)
      ]
    ]
  });

 submit(): void {
  if (this.disputeForm.invalid) {
    this.disputeForm.markAllAsTouched();
    return;
  }

  const request: CreateDisputeRequest = {
    customerId: 1,
    transactionId: this.transaction.id,
    reason: this.disputeForm.controls.reason.value!,
    description: this.disputeForm.controls.description.value || undefined
  };

  console.log('Sending dispute request:', request);

  this.disputeService
    .createDispute(request)
    .subscribe({
      next: response => {
        console.log('Dispute created successfully:', response);

        alert('Dispute submitted successfully');

        this.submitted.emit();
      },

      error: error => {
        console.error('Failed to create dispute:', error);

        alert(
          error.error?.message ??
          'Something went wrong while submitting the dispute. Please try again later.'
        );
      }
    });
    console.log('Dispute form:', this.disputeForm.value);
  console.log('Selected transaction:', this.transaction);
}


  close(): void {
    this.cancel.emit();
  }
}