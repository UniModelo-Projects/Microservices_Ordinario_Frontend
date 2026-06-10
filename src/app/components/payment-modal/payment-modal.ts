import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaymentService } from '../../services/payment.service';
import { Order } from '../../models/models';

@Component({
  selector: 'app-payment-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './payment-modal.html',
  styleUrl: './payment-modal.css'
})
export class PaymentModalComponent implements OnInit {
  @Input() order!: Order;
  @Output() close = new EventEmitter<void>();

  paymentForm: FormGroup;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private paymentService: PaymentService
  ) {
    this.paymentForm = this.fb.group({
      monto: [0, [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void {
    if (this.order) {
      const pagado = this.order.pagado || 0;
      const restante = Math.max(0, this.order.total - pagado);
      this.paymentForm.patchValue({
        monto: restante
      });
    }
  }

  onSubmit(): void {
    if (this.paymentForm.valid) {
      this.submitting = true;
      const paymentData = {
        ordenId: this.order.id!,
        monto: this.paymentForm.value.monto
      };

      this.paymentService.processPayment(paymentData).subscribe({
        next: () => {
          alert('Pago procesado correctamente');
          this.close.emit();
        },
        error: (err) => {
          console.error('Error processing payment', err);
          alert('Error al procesar el pago');
          this.submitting = false;
        }
      });
    }
  }
}
