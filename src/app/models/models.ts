export interface Product {
  id?: string;
  nombre: string;
  precio: number;
  stock: number;
  descripcion: string;
  imagenUrl?: string;
}

export interface Order {
  id?: string;
  usuarioId: string;
  productoIds: string[];
  total: number;
  estado?: string;
  pagado?: number; // Added to track paid amount in frontend
}

export interface Payment {
  id?: string;
  ordenId: string;
  monto: number;
  fecha?: string;
}
