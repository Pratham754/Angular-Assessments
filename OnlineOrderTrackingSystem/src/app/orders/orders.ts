import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { OrderStatusPipe } from '../pipes/order-status.pipe';

interface Order {
  id: number;
  customerName: string;
  price: number;
  orderDate: Date;
  status: number;
}

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, OrderStatusPipe],
  templateUrl: './orders.html',
  styleUrl: './orders.css'
})
export class OrdersComponent {
  orders: Order[] = [
    {
      id: 1,
      customerName: 'Ria',
      price: 1299,
      orderDate: new Date('2026-04-14'),
      status: 0
    },
    {
      id: 2,
      customerName: 'Arjun',
      price: 2499,
      orderDate: new Date('2026-04-15'),
      status: 1
    },
    {
      id: 3,
      customerName: 'Neha',
      price: 799,
      orderDate: new Date('2026-04-16'),
      status: 2
    }
  ];
}
