export interface ReportFilter {
  from?: string; // Gửi dạng 'YYYY-MM-DD'
  to?: string;
  groupBy?: string; // 'day' hoặc 'month'
  limit?: number;
}

export interface RevenueStats {
  dateLabel: string;
  totalOrders: number;
  totalRevenue: number;
}

export interface TopProduct {
  productName: string;
  totalQuantitySold: number;
  totalRevenue: number;
}