export interface Transaction {

    id: number;
  amount: number;
  currency: string;
  merchant: string;
  transactionDate: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';


}
