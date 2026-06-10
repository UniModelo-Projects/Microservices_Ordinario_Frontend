import { Routes } from '@angular/router';
import { ProductListComponent } from './components/product-list/product-list';
import { ProductManagementComponent } from './components/product-management/product-management';
import { ProductCreateComponent } from './components/product-create/product-create';
import { OrderListComponent } from './components/order-list/order-list';
import { ShipmentListComponent } from './components/shipment-list/shipment-list';

import { MonitoringComponent } from './components/monitoring/monitoring';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductListComponent },
  { path: 'products/manage', component: ProductManagementComponent },
  { path: 'products/create', component: ProductCreateComponent },
  { path: 'products/edit/:id', component: ProductCreateComponent },
  { path: 'orders', component: OrderListComponent },
  { path: 'shipments', component: ShipmentListComponent },
  { path: '**', redirectTo: 'products' }
];
