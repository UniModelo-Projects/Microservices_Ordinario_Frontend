import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-create.html',
  styleUrl: './product-create.css'
})
export class ProductCreateComponent implements OnInit {
  productForm: FormGroup;
  submitting = false;
  isEditMode = false;
  productId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.productForm = this.fb.group({
      nombre: ['', [Validators.required]],
      precio: [0, [Validators.required, Validators.min(0.01)]],
      stock: [1, [Validators.required, Validators.min(1)]],
      descripcion: ['', [Validators.required]],
      imagenUrl: ['']
    });
  }

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id');
    if (this.productId) {
      this.isEditMode = true;
      this.loadProduct();
    }
  }

  loadProduct(): void {
    if (!this.productId) return;
    this.productService.getProduct(this.productId).subscribe({
      next: (product) => {
        this.productForm.patchValue(product);
      },
      error: (err) => {
        console.error('Error loading product', err);
        alert('Error al cargar el producto');
      }
    });
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.submitting = true;
      const productData = this.productForm.value;

      if (this.isEditMode && this.productId) {
        this.productService.updateProduct(this.productId, productData).subscribe({
          next: () => {
            alert('Producto actualizado con éxito');
            this.router.navigate(['/products/manage']);
          },
          error: (err) => {
            console.error('Error updating product', err);
            alert('Error al actualizar el producto');
            this.submitting = false;
          }
        });
      } else {
        this.productService.createProduct(productData).subscribe({
          next: () => {
            alert('Producto creado con éxito');
            this.router.navigate(['/products/manage']);
          },
          error: (err) => {
            console.error('Error creating product', err);
            alert('Error al crear el producto');
            this.submitting = false;
          }
        });
      }
    }
  }
}
