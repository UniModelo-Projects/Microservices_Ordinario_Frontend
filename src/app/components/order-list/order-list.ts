import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order.service';
import { PaymentService } from '../../services/payment.service';
import { Order, Payment } from '../../models/models';
import { PaymentModalComponent } from '../payment-modal/payment-modal';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule, PaymentModalComponent],
  templateUrl: './order-list.html',
  styleUrl: './order-list.css'
})
export class OrderListComponent implements OnInit {
  orders: Order[] = [];
  loading = true;
  selectedOrder: Order | null = null;
  showPaymentModal = false;

  constructor(
    private orderService: OrderService,
    private paymentService: PaymentService
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.orderService.getOrders().subscribe({
      next: (data: any) => {
        let fetchedOrders: Order[] = [];
        if (Array.isArray(data)) {
          fetchedOrders = data;
        } else if (data && data.content && Array.isArray(data.content)) {
          fetchedOrders = data.content;
        } else if (data && data.orders && Array.isArray(data.orders)) {
          fetchedOrders = data.orders;
        }

        if (fetchedOrders.length > 0) {
          const paymentRequests = fetchedOrders.map(order => 
            this.paymentService.getPaymentsByOrder(order.id!).pipe(
              catchError(() => of([] as Payment[]))
            )
          );

          forkJoin(paymentRequests).subscribe(paymentsList => {
            this.orders = fetchedOrders.map((order, index) => {
              const payments = paymentsList[index];
              const totalPagado = payments.reduce((acc, p) => acc + p.monto, 0);
              return { ...order, pagado: totalPagado };
            });
            this.loading = false;
          });
        } else {
          this.orders = [];
          this.loading = false;
        }
      },
      error: (err) => {
        console.error('Error fetching orders', err);
        this.loading = false;
      }
    });
  }

  openPaymentModal(order: Order): void {
    this.selectedOrder = order;
    this.showPaymentModal = true;
  }

  closePaymentModal(): void {
    this.showPaymentModal = false;
    this.selectedOrder = null;
    this.loadOrders(); // Refresh to see status changes
  }

  getStatusClass(status: string | undefined): string {
    switch (status) {
      case 'PENDIENTE': return 'bg-yellow-100 text-yellow-800';
      case 'PAGADA': return 'bg-green-100 text-green-800';
      case 'CANCELADA': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }
}
