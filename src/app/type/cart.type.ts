import { Product } from "./product.type";

export interface CartItem {
  product: Product;     // Chứa thông tin gốc của sản phẩm
  color: string;        // Màu khách chọn
  quantity: number;     // Số lượng khách mua
  totalPrice: number;   // Tổng tiền (đơn giá * số lượng)
}