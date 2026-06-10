import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { Product } from '../../models/models';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  cart: { product: Product, quantity: number }[] = [];
  loading = true;

  constructor(
    private productService: ProductService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data: any) => {
        // Handle case where data might be wrapped in a 'content' field (Spring Data Page)
        // or a 'products' field, or just a plain array.
        if (Array.isArray(data)) {
          this.products = data;
        } else if (data && data.content && Array.isArray(data.content)) {
          this.products = data.content;
        } else if (data && data.products && Array.isArray(data.products)) {
          this.products = data.products;
        } else {
          this.products = [];
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching products', err);
        this.loading = false;
      }
    });
  }

  addToCart(product: Product): void {
    const item = this.cart.find(i => i.product.id === product.id);
    if (item) {
      if (item.quantity < (product.stock || 0)) {
        item.quantity++;
      } else {
        alert('No hay más stock disponible');
      }
    } else {
      this.cart.push({ product, quantity: 1 });
    }
  }

  removeFromCart(index: number): void {
    this.cart.splice(index, 1);
  }

  get cartTotal(): number {
    return this.cart.reduce((total, item) => total + (item.product.precio * item.quantity), 0);
  }

  checkout(): void {
    if (this.cart.length === 0) return;

    const productoIds: string[] = [];
    this.cart.forEach(item => {
      for (let i = 0; i < item.quantity; i++) {
        productoIds.push(item.product.id!);
      }
    });

    const order = {
      usuarioId: 'customer@example.com',
      productoIds: productoIds,
      total: this.cartTotal
    };

    this.orderService.createOrder(order).subscribe({
      next: (res) => {
        alert('Orden creada con éxito! ID: ' + res.id);
        this.cart = [];
        this.loadProducts(); // Refresh stock
      },
      error: (err) => {
        console.error('Error creating order', err);
        alert('Error al crear la orden');
      }
    });
  }

  buyProduct(product: Product): void {
    this.addToCart(product);
  }
}
