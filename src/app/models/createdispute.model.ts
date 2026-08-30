export interface CreateDisputeRequest {
  customerId: number;
  transactionId: number;
  reason: string;
  description?: string;
}