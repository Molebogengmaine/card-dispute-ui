
export type DisputeReason =
  | 'CARD_STOLEN'
  | 'INCORRECT_AMOUNT'
  | 'DUPLICATE_TRANSACTION'
  | 'UNAUTHORISED_DEBIT_ORDER';

export type DisputeStatus =
  | 'UNDER_REVIEW'
  | 'COMPLETED'
  | 'CANCELLED';

export interface Dispute {
  id: number;
  transactionId: number;
  customerId: number;
  transactionAmount: number;
  merchant: string;
  reason: DisputeReason;
  description?: string;
  status: DisputeStatus;
  idempotencyKey: string;
  createdAt: string;
  updatedAt: string;
}