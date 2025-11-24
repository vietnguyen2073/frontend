import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterModule } from '@angular/router';
import {Product} from '../../../type/product.type';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  @Input() product!: Product; // Nhận dữ liệu sản phẩm từ cha
  @Output() addToCartClick = new EventEmitter<Product>(); // Bắn sự kiện ra cha


// Biến trạng thái: false = thu gọn, true = xem hết
  isExpanded: boolean = false;

  toggleDesc() {
    this.isExpanded = !this.isExpanded;
  }

  onAddToCart() {
    this.addToCartClick.emit(this.product);
  }
}
