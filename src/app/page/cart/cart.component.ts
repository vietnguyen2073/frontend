import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CartService } from '../../../service/cart.service';
import { OrderService } from '../../../service/order.service';
import { CartItem } from '../../type/cart.type';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  totalAmount: number = 0;

  constructor(
    private cartService: CartService,
    private orderService: OrderService, // Service gọi API Backend
    private router: Router
  ) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = this.cartService.getCart();
    this.totalAmount = this.cartService.getTotalPrice();
  }

  increaseQty(index: number) {
    this.cartService.updateQuantity(index, this.cartItems[index].quantity + 1);
    this.loadCart();
  }

  decreaseQty(index: number) {
    this.cartService.updateQuantity(index, this.cartItems[index].quantity - 1);
    this.loadCart();
  }

  removeItem(index: number) {
    if (confirm('Bạn muốn xóa sản phẩm này khỏi giỏ?')) {
      this.cartService.removeFromCart(index);
      this.loadCart();
    }
  }

  // --- HÀM THANH TOÁN (LƯU VÀO DB) ---
  checkout() {
    if (this.cartItems.length === 0) {
      alert('Giỏ hàng trống!');
      return;
    }

    if (!confirm(`Xác nhận thanh toán đơn hàng trị giá $${this.totalAmount}?`)) return;

    // Chuẩn bị dữ liệu (Mapping)
    const orderPayload = {
      customerId: "11111111-1111-1111-1111-111111111111", // Fake ID
      items: this.cartItems.map(item => {
        // Xử lý ảnh: Lấy ảnh đầu tiên trong mảng hoặc chuỗi rỗng
        let imgString = "https://placehold.co/400";
        if (item.product.images && Array.isArray(item.product.images) && item.product.images.length > 0) {
             imgString = item.product.images[0];
        } else if (typeof item.product.images === 'string') {
             imgString = item.product.images;
        }

        return {
          // Map đúng tên trường Backend yêu cầu
          productName: item.product.title || item.product.title, // Handle cả 2 trường hợp tên
          quantity: item.quantity,
          unitPrice: item.product.price || item.product.price,
          description: `Màu sắc: ${item.color}`,
          imageUrl: imgString // Backend cần String, không phải Array
        };
      })
    };

    console.log('Dữ liệu gửi đi:', orderPayload); // F12 lên xem dòng này có đúng cấu trúc chưa

    this.orderService.createOrder(orderPayload).subscribe({
      next: (res: any) => {
        console.log('Order Created:', res);
        alert('🎉 Đặt hàng thành công!');
        this.cartService.clearCart();
        this.router.navigate(['/']);
      },
      error: (err: any) => {
        console.error('Lỗi đặt hàng:', err);
        // In chi tiết lỗi ra để debug
        if(err.error && err.error.errors) {
            console.log('Chi tiết lỗi Validation:', err.error.errors);
        }
        alert('❌ Lỗi! Xem Console (F12) để biết chi tiết.');
      }
    });
  }
}