export interface MarketIndex {
  name: string;
  value: string;
  change: string;
  changePercent: string;
  isUp: boolean;
}

export interface StockInfo {
  name: string;
  code: string;
  currentPrice: string;
  change: string;
  changePercent: string;
  isUp: boolean;
  afterHoursPrice?: string;
  afterHoursChange?: string;
}

export interface FinancialMetric {
  label: string;
  value: string;
}

export interface WatchlistItem {
  name: string;
  code: string;
  price: string;
  changePercent: string;
  isUp: boolean;
  initials: string;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  time: string;
  imageUrl: string;
  category: string;
}

export interface ChartData {
  time: string;
  price: number;
}
