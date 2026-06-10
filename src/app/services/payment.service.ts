import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Payment } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private apiUrl = '/api/pagos';

  constructor(private http: HttpClient) { }

  getPaymentsByOrder(orderId: string): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${this.apiUrl}/orden/${orderId}`);
  }

  processPayment(payment: { ordenId: string, monto: number }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/procesar`, payment);
  }
}
