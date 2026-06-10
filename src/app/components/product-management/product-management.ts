import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/models';

@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-management.html'
})
export class ProductManagementComponent implements OnInit {
  products: Product[] = [];
  loading = true;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data: any) => {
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

  deleteProduct(id: string | undefined): void {
    if (!id) return;
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProducts();
        },
        error: (err) => {
          console.error('Error deleting product', err);
          alert('Error: No se puede eliminar el producto, está asociado a una orden o hubo un problema técnico.');
        }
      });
    }
  }
}
