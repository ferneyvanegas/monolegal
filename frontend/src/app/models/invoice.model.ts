export interface Invoice {
  _id: string;
  clientId: {
    _id: string;
    name: string;
    email: string;
  };
  amount: number;
  dueDate: string;
  status: 'primerrecordatorio' | 'segundorecordatorio' | 'desactivado' | 'pagada';
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceSummary {
  _id: string;
  count: number;
}
