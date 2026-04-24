# Stock-Viewer: 종합 주식 현황판 대시보드

제공된 제품 요구사항 정의서(PRD)를 바탕으로 제작된 반응형 리액트 주식 대시보드입니다. 실시간 시장 데이터 시각화와 기업 재무 분석 기능을 제공합니다.

## 🚀 주요 기능

### 1. 자산 분류 및 시장 요약 (F01)
- 국내주식 / 해외주식 / ETF 카테고리별 탭 구성
- 코스피, 코스닥, 나스닥 주요 지수의 실시간(2026.04.24 기준) 현황 제공

### 2. 인터랙티브 시세 차트 (F02, F03)
- **Recharts**를 활용한 삼성전자(005930)의 장중 주가 변동 시각화
- 마우스 호버 시 상세 가격을 확인할 수 있는 툴팁 기능
- 정규장 마감 후 장외 거래(After-market) 시세 별도 표시

### 3. 기업 재무제표 및 분석 (F04)
- 시가총액 상위 기업의 주요 펀더멘털(매출액, 영업이익, PER, PBR, ROE 등) 데이터 테이블 제공

### 4. 관심종목 및 실시간 뉴스 (F05, F06)
- **Watchlist**: 주요 관심 종목의 현재가와 등락률 모니터링
- **실시간 뉴스**: 증시 및 개별 종목 관련 최신 뉴스 헤드라인 피드

## 🛠 기술 스택

- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS (Responsive Design)
- **Charts**: Recharts
- **Icons**: Lucide-React
- **Animations**: Motion (framer-motion)

## 📦 설치 및 실행

### 필수 조건
- Node.js 18.x 이상
- npm 또는 yarn

### 실행 방법
1. 저장소 클론
```bash
git clone <repository-url>
```

2. 의존성 설치
```bash
npm install
```

3. 개발 서버 실행
```bash
npm run dev
```

4. 빌드
```bash
npm run build
```

## 📅 데이터 기준 시간
- **현재 시간 기준**: 2026-04-24 KST 15:48
- **참고**: Google Finance 기준 데이터 반영
