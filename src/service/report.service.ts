import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ReportFilter, RevenueStats, TopProduct } from '../app/type/report.type';

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  // 👇 Thay port này bằng port backend của bạn
  private apiUrl = 'http://localhost:5149/api/Report'; 

  constructor(private http: HttpClient) {}

  // Hàm chung để tạo Query String từ Filter
  private createParams(filter: ReportFilter): HttpParams {
    let params = new HttpParams();
    if (filter.from) params = params.set('from', filter.from);
    if (filter.to) params = params.set('to', filter.to);
    if (filter.groupBy) params = params.set('groupBy', filter.groupBy);
    if (filter.limit) params = params.set('limit', filter.limit);
    return params;
  }

  getRevenueStats(filter: ReportFilter): Observable<RevenueStats[]> {
    return this.http.get<RevenueStats[]>(`${this.apiUrl}/revenue`, { params: this.createParams(filter) });
  }

  getTopSelling(filter: ReportFilter): Observable<TopProduct[]> {
    return this.http.get<TopProduct[]>(`${this.apiUrl}/top-selling`, { params: this.createParams(filter) });
  }

  getTopRevenue(filter: ReportFilter): Observable<TopProduct[]> {
    return this.http.get<TopProduct[]>(`${this.apiUrl}/top-revenue`, { params: this.createParams(filter) });
  }
}