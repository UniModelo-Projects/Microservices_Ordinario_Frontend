import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/models';

@Component({
  selector: 'app-shipment-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shipment-list.html'
})
export class ShipmentListComponent implements OnInit {
  orders: Order[] = [];
  loading = true;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadShipments();
  }

  loadShipments(): void {
    this.orderService.getScheduledShipments().subscribe({
      next: (data: any) => {
        if (Array.isArray(data)) {
          this.orders = data;
        } else if (data && data.content && Array.isArray(data.content)) {
          this.orders = data.content;
        } else if (data && data.orders && Array.isArray(data.orders)) {
          this.orders = data.orders;
        } else {
          this.orders = [];
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching shipments', err);
        this.loading = false;
      }
    });
  }
}
