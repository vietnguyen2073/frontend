import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  // ⚠️ QUAN TRỌNG: Hãy kiểm tra kỹ PORT backend của bạn
  // Mở file launchSettings.json trong project OrderService (.NET) để xem nó chạy port nào
  // Ví dụ: http://localhost:5134 hoặc http://localhost:5001
  private apiUrl = 'http://localhost:5013/api/Order'; 

  constructor(private http: HttpClient) { }

  // Hàm gọi API tạo đơn hàng
  createOrder(orderData: any): Observable<any> {
    return this.http.post(this.apiUrl, orderData);
  }
}