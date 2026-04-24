import { MarketIndex, StockInfo, FinancialMetric, WatchlistItem, NewsItem, ChartData } from './types';

export const MARKET_INDICES: MarketIndex[] = [
  { name: 'KOSPI', value: '2,842.15', change: '+52.15', changePercent: '1.87%', isUp: true },
  { name: 'KOSDAQ', value: '915.20', change: '+6.55', changePercent: '0.72%', isUp: true },
  { name: 'NASDAQ', value: '18,245.60', change: '+385.20', changePercent: '2.15%', isUp: true },
];

export const SAMSUNG_INFO: StockInfo = {
  name: '삼성전자',
  code: '005930',
  currentPrice: '221,500',
  change: '4,500',
  changePercent: '2.07%',
  isUp: true,
  afterHoursPrice: '221,800',
  afterHoursChange: '+300',
};

export const FINANCIALS: FinancialMetric[] = [
  { label: '시가총액', value: '1,320.45조' },
  { label: 'PER', value: '28.45배' },
  { label: '매출액', value: '412.5조' },
  { label: 'PBR', value: '2.15배' },
  { label: '영업이익', value: '52.8조' },
  { label: 'ROE', value: '12.4%' },
];

export const WATCHLIST: WatchlistItem[] = [
  { name: 'SK하이닉스', code: '000660', price: '284,500', changePercent: '+3.15%', isUp: true, initials: 'SK' },
  { name: '현대차', code: '005380', price: '312,000', changePercent: '-0.85%', isUp: false, initials: 'H' },
  { name: '엔비디아', code: 'NVDA', price: '1,245.50', changePercent: '+4.22%', isUp: true, initials: 'N' },
];

export const NEWS: NewsItem[] = [
  {
    id: '1',
    title: '삼성전자, 차세대 HBM3E 12단 DRAM 양산 시작...',
    source: '경제일보',
    time: '15분 전',
    imageUrl: 'https://images.unsplash.com/photo-1591799264318-7e6ef8941cc8?auto=format&fit=crop&q=80&w=200&h=200',
    category: '기술',
  },
  {
    id: '2',
    title: '연준, 금리 인하 시점 고민... 시장 불확실성 지속',
    source: '금융뉴스',
    time: '1시간 전',
    imageUrl: 'https://images.unsplash.com/photo-1611974717411-cf7b94924c25?auto=format&fit=crop&q=80&w=200&h=200',
    category: '매크로',
  },
  {
    id: '3',
    title: '엔비디아 주가 연일 고공행진, 시총 2위 탈환 노린다',
    source: '글로벌워치',
    time: '3시간 전',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=200&h=200',
    category: '해외주식',
  },
];

export const SAMSUNG_CHART_DATA: ChartData[] = [
  { time: '09:00', price: 217000 },
  { time: '10:00', price: 218500 },
  { time: '11:00', price: 219250 },
  { time: '12:00', price: 219000 },
  { time: '13:30', price: 220000 },
  { time: '14:30', price: 221200 },
  { time: '15:20', price: 221500 },
  { time: '15:48', price: 221500 },
];
