import { Pipe } from '@angular/core';

@Pipe({
  name: 'orderStatus',
  standalone: true
})
export class OrderStatusPipe {
  transform(statusCode: number) {
    if (statusCode === 0) {
      return 'Pending';
    }
    if (statusCode === 1) {
      return 'Shipped';
    }
    if (statusCode === 2) {
      return 'Delivered';
    }
    return 'Unknown';
  }
}
