import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // Quan trọng: Để link hoạt động
import { CartService } from '../../../service/cart.service'; // Trỏ đúng đường dẫn tới service

@Component({
  selector: 'app-header-bar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header-bar.component.html',
  styleUrls: ['./header-bar.component.css']
})
export class HeaderBarComponent {
  // Inject public để dùng được biến này bên HTML
  constructor(public cartService: CartService) {}
}