import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../../service/report.service';
import { RevenueStats, TopProduct, ReportFilter } from '../../type/report.type';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.css']
})
export class ReportComponent implements OnInit {
  // Dữ liệu hiển thị
  revenueData: RevenueStats[] = [];
  topSellingData: TopProduct[] = [];
  topRevenueData: TopProduct[] = [];

  // Bộ lọc
  fromDate: string = '';
  toDate: string = '';
  groupBy: string = 'day'; // Mặc định xem theo ngày

  totalRevenueAllTime: number = 0;

  constructor(private reportService: ReportService) {}

  ngOnInit() {
    // Mặc định lấy dữ liệu tháng hiện tại
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    
    this.fromDate = firstDay.toISOString().split('T')[0]; // YYYY-MM-DD
    this.toDate = now.toISOString().split('T')[0];
    
    this.loadData();
  }

  loadData() {
    const filter: ReportFilter = {
      from: this.fromDate,
      to: this.toDate,
      groupBy: this.groupBy,
      limit: 5 // Lấy top 5
    };

    // 1. Gọi API Doanh thu
    this.reportService.getRevenueStats(filter).subscribe(res => {
      this.revenueData = res;
      // Tính tổng doanh thu trong khoảng thời gian lọc
      this.totalRevenueAllTime = res.reduce((sum, item) => sum + item.totalRevenue, 0);
    });

    // 2. Gọi API Top Bán chạy
    this.reportService.getTopSelling(filter).subscribe(res => {
      this.topSellingData = res;
    });

    // 3. Gọi API Top Doanh thu
    this.reportService.getTopRevenue(filter).subscribe(res => {
      this.topRevenueData = res;
    });
  }
}