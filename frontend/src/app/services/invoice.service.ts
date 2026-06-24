import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Invoice, InvoiceSummary } from '../models/invoice.model';
import { ProcessResult } from '../models/process-result.model';

@Injectable({ providedIn: 'root' })
export class InvoiceService {
  constructor(private http: HttpClient) {}

  getAllInvoices(): Observable<Invoice[]> {
    return this.http.get<Invoice[]>('/api/invoices');
  }

  getSummary(): Observable<InvoiceSummary[]> {
    return this.http.get<InvoiceSummary[]>('/api/summary');
  }

  triggerProcess(): Observable<ProcessResult[]> {
    return this.http.post<ProcessResult[]>('/api/process', {});
  }
}
