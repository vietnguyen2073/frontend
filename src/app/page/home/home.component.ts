import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { ProductService } from '../../../service/productService';
// Lưu ý đường dẫn import type
import { Product } from '../../type/product.type';
import { ProductCardComponent } from '../home/product-card/product-card.component';
import { CartItem } from '../../type/cart.type';
import { CartService } from '../../../service/cart.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home', // Đổi thành app-home
  standalone: true,
  imports: [CommonModule, ProductCardComponent, FormsModule, RouterModule],
  templateUrl: './home.component.html', // Trỏ vào file mới
  styleUrls: ['./home.component.css'],   // Trỏ vào file mới
})
export class HomeComponent implements OnInit { // Đổi tên Class thành HomeComponent
  products: Product[] = [];
  cart: CartItem[] = []; // Dùng interface CartItem cho chặt chẽ

  // Biến quản lý Popup
  showModal: boolean = false;
  selectedProduct: Product | null = null;
  selectedColor: string = 'Trắng';
  quantity: number = 1;

  constructor(private productService: ProductService, public cartService: CartService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (res) => (this.products = res),
      error: () => alert('Lỗi tải hàng'),
    });
  }

  openAddToCartModal(product: Product) {
    this.selectedProduct = product;
    this.quantity = 1;
    this.selectedColor = 'Trắng';
    this.showModal = true;
  }

  updateQuantity(change: number) {
    if (this.quantity + change >= 1) {
      this.quantity += change;
    }
  }

  confirmAddToCart() {
console.log('1. Đã bấm nút xác nhận');
    
    if (this.selectedProduct) {
      console.log('2. Bắt đầu gọi CartService...');
      const cartItem: CartItem = {
        product: this.selectedProduct,
        color: this.selectedColor,
        quantity: this.quantity,
        totalPrice: this.selectedProduct.price * this.quantity
      };

      this.cart.push(cartItem);
      console.log('Giỏ hàng:', this.cart);
this.cartService.addToCart(
        this.selectedProduct, 
        this.quantity, 
        this.selectedColor
      );
      console.log('3. Đã gọi Service xong. Giỏ hàng hiện tại:', this.cartService.getCart());
      alert(`Đã thêm ${this.quantity} ${this.selectedProduct.title} vào giỏ!`);
      this.closeModal();
    }
  }

  closeModal() {
    this.showModal = false;
    this.selectedProduct = null;
  }
}