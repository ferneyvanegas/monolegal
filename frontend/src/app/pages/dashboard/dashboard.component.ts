import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { InvoiceService } from '../../services/invoice.service';
import { InvoiceSummary } from '../../models/invoice.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatSnackBarModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  private invoiceService = inject(InvoiceService);
  private snackBar = inject(MatSnackBar);

  summary: InvoiceSummary[] = [];
  loading = false;

  ngOnInit(): void {
    this.loadSummary();
  }

  loadSummary(): void {
    this.invoiceService.getSummary().subscribe({
      next: (data) => (this.summary = data),
      error: () => this.snackBar.open('Error al cargar resumen', 'Cerrar', { duration: 3000 }),
    });
  }

  triggerProcess(): void {
    this.loading = true;
    this.invoiceService.triggerProcess().subscribe({
      next: (results) => {
        const processed = results.filter((r) => r.success).length;
        const failed = results.filter((r) => !r.success).length;
        this.snackBar.open(`Procesadas: ${processed}, Fallidas: ${failed}`, 'Cerrar', { duration: 5000 });
        this.loading = false;
        this.loadSummary();
      },
      error: () => {
        this.snackBar.open('Error al ejecutar el proceso', 'Cerrar', { duration: 3000 });
        this.loading = false;
      },
    });
  }

  getCount(status: string): number {
    const item = this.summary.find((s) => s._id === status);
    return item ? item.count : 0;
  }
}
