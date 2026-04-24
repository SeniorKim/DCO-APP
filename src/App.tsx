/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, type ReactNode } from 'react';
import { 
  Search, 
  Bell, 
  Star, 
  ArrowUp, 
  ArrowDown, 
  Home, 
  Wallet, 
  Newspaper, 
  Settings, 
  Plus,
  TrendingUp,
  MoreHorizontal
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { 
  MARKET_INDICES, 
  SAMSUNG_INFO, 
  FINANCIALS, 
  WATCHLIST, 
  NEWS, 
  SAMSUNG_CHART_DATA 
} from './constants';

export default function App() {
  const [activeTab, setActiveTab] = useState<'domestic' | 'overseas' | 'etf'>('domestic');

  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      {/* Top App Bar */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-md border-b border-slate-200 z-50 px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200">
            <img 
              src="https://img.freepik.com/free-photo/handsome-businessman-suit-glasses-cross-arms-chest-look-confident-white-background_176420-5341.jpg?t=st=1721382431~exp=1721386031~hmac=6b9370b3b44b8b6e6f1a8e2a3c7c2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-primary">스톡뷰어</h1>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
            <Search size={22} />
          </button>
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
            <Bell size={22} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 pb-10 px-4 md:px-6 max-w-7xl mx-auto space-y-6">
        {/* Category Tabs */}
        <nav className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
          {(['domestic', 'overseas', 'etf'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-6 py-2 rounded-xl text-lg font-bold transition-all shadow-sm whitespace-nowrap",
                activeTab === tab 
                  ? "bg-primary-container text-on-primary-container" 
                  : "bg-surface-card text-slate-500 border border-slate-100 hover:bg-slate-50"
              )}
            >
              {tab === 'domestic' ? '국내' : tab === 'overseas' ? '해외' : 'ETF'}
            </button>
          ))}
        </nav>

        {/* Indices Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MARKET_INDICES.map((index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              key={index.name}
              className="bg-surface-card p-4 rounded-2xl card-shadow border border-slate-100"
            >
              <p className="text-xs font-semibold text-slate-400 mb-1">{index.name}</p>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold tracking-tight">{index.value}</span>
                <span className={cn(
                  "text-xs font-bold mb-1 flex items-center",
                  index.isUp ? "text-up" : "text-down"
                )}>
                  {index.isUp ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                  {index.changePercent}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Chart Section */}
          <div className="lg:col-span-8 space-y-6">
            <section className="bg-surface-card p-6 rounded-2xl card-shadow border border-slate-100">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-2xl font-bold tracking-tight">{SAMSUNG_INFO.name}</h2>
                    <span className="text-sm font-semibold text-slate-400">{SAMSUNG_INFO.code}</span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-bold tracking-tight">{SAMSUNG_INFO.currentPrice}</span>
                    <div className={cn(
                      "flex items-center font-bold text-lg",
                      SAMSUNG_INFO.isUp ? "text-up" : "text-down"
                    )}>
                      {SAMSUNG_INFO.isUp ? <ArrowUp size={20} /> : <ArrowDown size={20} />}
                      {SAMSUNG_INFO.change} ({SAMSUNG_INFO.changePercent})
                    </div>
                  </div>
                  <p className="text-sm text-slate-400 mt-1">
                    장후 시간외: {SAMSUNG_INFO.afterHoursPrice} <span className="text-up font-semibold">{SAMSUNG_INFO.afterHoursChange}</span>
                  </p>
                </div>
                <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-300 hover:text-yellow-400 transition-colors">
                  <Star size={24} fill="currentColor" />
                </button>
              </div>

              {/* Chart */}
              <div className="h-[300px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={SAMSUNG_CHART_DATA}>
                    <defs>
                      <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="time" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 12, fill: '#94a3b8' }} 
                    />
                    <YAxis 
                      hide 
                      domain={['dataMin - 100', 'dataMax + 100']} 
                    />
                    <Tooltip 
                      contentStyle={{ 
                        borderRadius: '12px', 
                        border: 'none', 
                        boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
                      }}
                      formatter={(value: number) => [`${value.toLocaleString()}원`, '현재가']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="price" 
                      stroke="#22c55e" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorPrice)" 
                      animationDuration={1500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Periods */}
              <div className="flex gap-2 mt-4 justify-center">
                {['1일', '1주', '3달', '1년', '전체'].map((p, i) => (
                  <button 
                    key={p}
                    className={cn(
                      "px-5 py-1.5 rounded-full text-sm font-bold transition-all",
                      i === 0 ? "bg-primary text-white" : "text-slate-500 hover:bg-slate-100"
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </section>

            {/* Financial Metrics */}
            <section className="bg-surface-card p-6 rounded-2xl card-shadow border border-slate-100">
              <h3 className="text-xl font-bold mb-6">주요 지표</h3>
              <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                {FINANCIALS.map((f) => (
                  <div key={f.label} className="flex justify-between items-center border-b border-slate-50 pb-3">
                    <span className="text-slate-500 font-medium">{f.label}</span>
                    <span className="font-bold tracking-tight">{f.value}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidelist */}
          <div className="lg:col-span-4 space-y-6">
            {/* Watchlist */}
            <section className="bg-surface-card p-6 rounded-2xl card-shadow border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">관심 종목</h3>
                <button className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
                  편집
                </button>
              </div>
              <div className="space-y-4">
                {WATCHLIST.map((item) => (
                  <motion.div 
                    whileHover={{ x: 4 }}
                    key={item.code} 
                    className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                        {item.initials}
                      </div>
                      <div>
                        <p className="font-bold">{item.name}</p>
                        <p className="text-xs text-slate-400">{item.code}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold tracking-tight">{item.price}</p>
                      <p className={cn(
                        "text-xs font-bold",
                        item.isUp ? "text-up" : "text-down"
                      )}>{item.changePercent}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* News Feed */}
            <section className="bg-surface-card p-6 rounded-2xl card-shadow border border-slate-100">
              <h3 className="text-xl font-bold mb-6">실시간 뉴스</h3>
              <div className="space-y-6">
                {NEWS.map((item) => (
                  <article key={item.id} className="group cursor-pointer">
                    <div className="flex gap-4">
                      <div className="flex-1 space-y-1">
                        <h4 className="font-bold leading-snug group-hover:text-primary transition-colors line-clamp-2">
                          {item.title}
                        </h4>
                        <p className="text-xs text-slate-400 flex items-center gap-2">
                          <span className="text-primary font-bold">{item.source}</span>
                          <span>•</span>
                          <span>{item.time}</span>
                        </p>
                      </div>
                      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 card-shadow border border-slate-100 group-hover:scale-105 transition-transform">
                        <img 
                          src={item.imageUrl} 
                          alt={item.title} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <button className="w-full mt-8 py-3 rounded-xl bg-slate-50 text-slate-500 font-bold hover:bg-slate-100 transition-colors">
                뉴스 더보기
              </button>
            </section>
          </div>
        </div>
      </main>

      {/* Floating Action Button */}
      <button className="fixed right-6 bottom-24 lg:bottom-10 w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-40 group overflow-hidden">
        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        <Plus size={32} />
      </button>

      {/* Bottom Nav Bar (Mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-md border-t border-slate-200 z-50 px-4 flex justify-around items-center lg:hidden">
        <NavButton icon={<Home size={22} />} label="홈" active />
        <NavButton icon={<Wallet size={22} />} label="포트폴리오" />
        <NavButton icon={<Search size={22} />} label="검색" />
        <NavButton icon={<Newspaper size={22} />} label="뉴스" />
        <NavButton icon={<Settings size={22} />} label="설정" />
      </nav>
    </div>
  );
}

function NavButton({ icon, label, active = false }: { icon: ReactNode; label: string; active?: boolean }) {
  return (
    <button className={cn(
      "flex flex-col items-center justify-center gap-1 transition-all",
      active ? "text-primary" : "text-slate-400 hover:text-slate-600"
    )}>
      <motion.div whileTap={{ scale: 0.8 }}>
        {icon}
      </motion.div>
      <span className="text-[10px] font-bold">{label}</span>
      {active && <motion.div layoutId="activeNav" className="w-1 h-1 bg-primary rounded-full mt-0.5" />}
    </button>
  );
}
