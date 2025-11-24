import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
// Đảm bảo đường dẫn này đúng với nơi bạn để file type
import { Product } from '../app/type/product.type'; 
import {CartItem} from '../app/type/cart.type';
import { isPlatformBrowser } from '@angular/common'; // Thêm cái này để kiểm tra trình duyệt

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartKey = 'shoppp_cart_data';
  private cartItems: CartItem[] = [];

  // Inject PLATFORM_ID để biết đang chạy ở đâu
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.loadCart();
  }

  getCart(): CartItem[] {
    return this.cartItems;
  }

  addToCart(product: Product, quantity: number, color: string) {
    const existingItem = this.cartItems.find(
      item => item.product.id === product.id && item.color === color
    );

    if (existingItem) {
      existingItem.quantity += quantity;
      existingItem.totalPrice = existingItem.quantity * existingItem.product.price;
    } else {
      const newItem: CartItem = {
        product: product,
        color: color,
        quantity: quantity,
        totalPrice: quantity * product.price
      };
      this.cartItems.push(newItem);
    }

    this.saveCart();
  }

  removeFromCart(index: number) {
    if (index > -1 && index < this.cartItems.length) {
      this.cartItems.splice(index, 1);
      this.saveCart();
    }
  }

  updateQuantity(index: number, newQuantity: number) {
    if (newQuantity <= 0) {
      this.removeFromCart(index);
      return;
    }

    const item = this.cartItems[index];
    if (item) {
      item.quantity = newQuantity;
      item.totalPrice = item.quantity * item.product.price;
      this.saveCart();
    }
  }

  getTotalPrice(): number {
    return this.cartItems.reduce((total, item) => total + item.totalPrice, 0);
  }

  clearCart() {
    this.cartItems = [];
    this.saveCart();
  }

  // --- SỬA LẠI 2 HÀM NÀY ---

  private saveCart() {
    // Chỉ lưu nếu đang chạy trên trình duyệt
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.cartKey, JSON.stringify(this.cartItems));
    }
  }

  private loadCart() {
    // Chỉ lấy nếu đang chạy trên trình duyệt
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem(this.cartKey);
      if (saved) {
        try {
          this.cartItems = JSON.parse(saved);
        } catch (e) {
          console.error('Lỗi đọc giỏ hàng cũ', e);
          this.cartItems = [];
        }
      }
    }
  }
}