import React from 'react';
import { Link } from 'react-router-dom';
import { SubpageHeader } from '../components/SubpageHeader';
import { DAILY_OVERVIEW, PERSPECTIVES } from '../data/campData';

const CORE_MODULES = [
  {
    code: 'MODULE 01',
    day: '02.01（一）',
    title: '運籌學入門、實驗博弈與社群傳播策略',
    summary:
      '從運籌學基礎概念出發，透過「猜一猜平均值的 2/3」實驗博弈理解多人策略推論，並藉由「流量密碼戰」探討社群網路中的關鍵節點與訊息擴散決策。',
  },
  {
    code: 'MODULE 02',
    day: '02.02（二）',
    title: 'AI 與資管入門、時空建築師與啤酒遊戲',
    summary:
      '認識人工智慧與資訊管理的應用脈絡，下午透過「時空建築師：關鍵時刻」與經典供應鏈「啤酒遊戲」，親身觀察需求波動與資訊延遲對庫存決策的影響。',
  },
  {
    code: 'MODULE 03',
    day: '02.03（三）',
    title: 'AI / OR 小組決策提案與評審講評',
    summary:
      '各組選定一個具體想改善的問題，盤點可用資料、現實限制條件與決策方法，進行分組報告發表，並由管理學院教授群聯合講評、頒獎與介紹相關科系。',
  },
];

export const ExperiencePage: React.FC = () => {
  return (
    <div>
      <SubpageHeader
        code="03"
        englishTitle="EXPERIENCE"
        title="營隊內容"
        description="結合決策互動遊戲、案例分析與小組提案，從高中生與高中教師兩種視角認識 AI 與運籌學（Operations Research）。"
      />

      <div className="swiss-container py-12 sm:py-16 space-y-14 sm:space-y-20">
        {/* 雙視角平鋪區塊 */}
        <section>
          <div className="font-mono-tech text-[12px] tracking-[0.08em] text-[#8B949E] mb-2">
            PERSPECTIVES · 兩種參與視角
          </div>
          <h2 className="heading-editorial text-[24px] sm:text-[30px] font-bold mb-6">
            同一場遊戲，兩種學習視角
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 bg-[#1A1D21] border border-[#2E333B] rounded-[6px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#2E333B]">
            {PERSPECTIVES.map((item) => (
              <div key={item.id} className="p-6 sm:p-9">
                <div className="font-mono-tech text-[11px] tracking-[0.08em] text-[#8B949E] mb-2">
                  {item.tag}
                </div>
                <h3 className="text-[20px] font-bold text-[#F4F6F8]">{item.title}</h3>
                <p className="text-[15px] text-[#C9D1D9] leading-[1.8] mt-3">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 三大核心教學模組 */}
        <section>
          <div className="font-mono-tech text-[12px] tracking-[0.08em] text-[#8B949E] mb-2">
            CURRICULUM MODULES · 核心課程模組
          </div>
          <h2 className="heading-editorial text-[24px] sm:text-[30px] font-bold mb-6">
            從互動實驗到真實決策問題
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 border border-[#2E333B] rounded-[6px] overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-[#2E333B] bg-[#111315]">
            {CORE_MODULES.map((mod) => (
              <div key={mod.code} className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#8B949E] mb-3">
                    <span className="text-[#3B82F6] font-semibold">{mod.code}</span>
                    <span>{mod.day}</span>
                  </div>
                  <h3 className="text-[18px] font-bold text-[#F4F6F8] leading-snug">
                    {mod.title}
                  </h3>
                  <p className="text-[14.5px] text-[#C9D1D9] leading-[1.8] mt-3">
                    {mod.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 三天課程進行脈絡 */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <div className="font-mono-tech text-[12px] tracking-[0.08em] text-[#8B949E] mb-2">
                DAILY PROGRESSION · 三日進程
              </div>
              <h2 className="heading-editorial text-[24px] sm:text-[30px] font-bold">
                三天的課程怎麼進行？
              </h2>
            </div>
            <Link to="/program" className="btn-underline text-[14px]">
              對照詳細時段課表 ↗
            </Link>
          </div>

          <div className="border-t border-b border-[#2E333B] divide-y divide-[#2E333B]">
            {DAILY_OVERVIEW.map((row) => (
              <div
                key={row.dateCode}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <div className="md:col-span-4">
                  <div className="font-mono-tech text-[11px] tracking-[0.08em] text-[#8B949E] mb-1">
                    {row.dateCode}
                  </div>
                  <div className="text-[17px] sm:text-[18px] font-bold text-[#F4F6F8]">
                    {row.dayLabel}
                  </div>
                </div>
                <div className="md:col-span-8 text-[15px] text-[#C9D1D9] leading-[1.8]">
                  {row.description}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 教學現場／示意圖表預留框（鎖定 16:9 比例） */}
        <section>
          <div className="w-full aspect-[16/9] max-h-[420px] rounded-[8px] border border-[#2E333B] bg-[#1A1D21] p-4 sm:p-6">
            <div className="w-full h-full rounded-[4px] border border-dashed border-[#3E4550] flex flex-col items-center justify-center text-center p-6">
              <span className="font-mono-tech text-[12px] sm:text-[13px] text-[#C9D1D9]">
                [ 預留區：啤酒遊戲教具／課堂互動照片或課程架構圖 / 建議比例 16:9 ]
              </span>
              <span className="text-[13px] text-[#8B949E] mt-2">
                鎖定比例容器，日後可直接替換真實教學紀錄照片或視覺圖表
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
