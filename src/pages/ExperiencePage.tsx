import React from 'react';
import { Link } from 'react-router-dom';
import { SubpageHeader } from '../components/SubpageHeader';
import { DAILY_OVERVIEW, PERSPECTIVES } from '../data/campData';

const TRACK_FOCUS: Record<
  string,
  { badge: string; accent: string; points: { label: string; text: string }[] }
> = {
  students: {
    badge: '高中生視角',
    accent: '#1D4ED8',
    points: [
      {
        label: '核心體驗',
        text: '參與實驗博弈、社群傳播案例與供應鏈啤酒遊戲，從實際操作理解決策限制',
      },
      {
        label: '團隊實作',
        text: '與小組成員分析資料、提出 AI 或運籌解法並上台簡報，獲得教授講評',
      },
      {
        label: '科系探索',
        text: '從課程實作認識工業管理、資訊管理與交通管理科學的學習方向',
      },
    ],
  },
  teachers: {
    badge: '高中教師視角',
    accent: '#0F296B',
    points: [
      {
        label: '課堂觀摩',
        text: '近距離觀察大學教授如何帶領決策互動遊戲與引導小組討論',
      },
      {
        label: '教學素材',
        text: '蒐集可帶回高中教室運用的 AI 與運籌學案例、實驗問題與討論架構',
      },
      {
        label: '升學輔導',
        text: '深入了解成功大學管理學院相關系所定位，協助學生探索升學選擇',
      },
    ],
  },
};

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
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="03"
        englishTitle="EXPERIENCE"
        title="營隊內容"
        description="結合決策互動遊戲、案例分析與小組提案，從高中生與高中教師兩種視角認識 AI 與運籌學（Operations Research）。"
      />

      {/* 區塊一：雙視角對比（3/12 黏性索引欄 + 9/12 零間隙雙欄帳冊） */}
      <section className="w-full bg-[#FFFFFF] border-b border-[#DCE3EE]">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-3 pt-12 pb-4 lg:py-16 lg:pr-8 lg:border-r lg:border-[#DCE3EE]">
              <div className="lg:sticky lg:top-24">
                <div className="tabular-digits text-[11px] font-bold tracking-[0.1em] text-[#1D4ED8] uppercase">
                  PERSPECTIVES · 兩種參與視角
                </div>
                <h2 className="type-section-title mt-3">
                  同一場遊戲，兩種學習視角
                </h2>
              </div>
            </div>

            <div className="lg:col-span-9 pb-14 lg:py-16 lg:pl-12">
              <div className="grid grid-cols-1 md:grid-cols-2 border border-[#DCE3EE] rounded-[4px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#DCE3EE] bg-[#FFFFFF]">
                {PERSPECTIVES.map((item) => {
                  const focus = TRACK_FOCUS[item.id];
                  const isStudent = item.id === 'students';
                  return (
                    <article key={item.id} className="flex flex-col bg-[#FFFFFF]">
                      <div
                        aria-hidden="true"
                        className="h-[4px] w-full shrink-0"
                        style={{ backgroundColor: focus.accent }}
                      />
                      <div className="p-6 sm:p-8 flex-1 flex flex-col">
                        <div className="pb-5 border-b border-[#DCE3EE]">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-[2px] text-[12px] font-bold tracking-[0.05em] ${
                              isStudent
                                ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                                : 'bg-[#F1F4F8] text-[#0F296B]'
                            }`}
                          >
                            {focus.badge}
                          </span>
                          <h3 className="type-card-title mt-3.5">{item.title}</h3>
                          <p className="text-[14.5px] text-[#334155] leading-[1.85] mt-2.5">
                            {item.description}
                          </p>
                        </div>

                        <dl className="divide-y divide-[#DCE3EE] mt-2 flex-1">
                          {focus.points.map((pt) => (
                            <div
                              key={pt.label}
                              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                            >
                              <dt className="sm:col-span-3 text-[12.5px] font-bold text-[#5B677A]">
                                {pt.label}
                              </dt>
                              <dd className="sm:col-span-9 text-[14px] text-[#334155] leading-[1.78] m-0">
                                {pt.text}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 區塊二：三天課程路線圖（3/12 黏性索引欄 + 9/12 三欄細線時間軸） */}
      <section className="w-full bg-[#F7F8FA] border-b border-[#DCE3EE]">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-3 pt-12 pb-4 lg:py-16 lg:pr-8 lg:border-r lg:border-[#DCE3EE]">
              <div className="lg:sticky lg:top-24 space-y-5">
                <div>
                  <div className="tabular-digits text-[11px] font-bold tracking-[0.1em] text-[#1D4ED8] uppercase">
                    DAILY ROADMAP · 三日學習路線
                  </div>
                  <h2 className="type-section-title mt-3">
                    三天的課程怎麼進行？
                  </h2>
                </div>
                <Link to="/program" className="btn-underline text-[14px]">
                  <span>對照完整三日時間表</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-9 pb-14 lg:py-16 lg:pl-12">
              <div className="grid grid-cols-1 md:grid-cols-3 border border-[#DCE3EE] rounded-[4px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#DCE3EE] bg-[#FFFFFF]">
                {DAILY_OVERVIEW.map((row, idx) => {
                  const datePart = row.dateCode.split('·')[1]?.trim() ?? '';
                  return (
                    <article key={row.dateCode} className="p-6 sm:p-7 flex flex-col">
                      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#DCE3EE]">
                        <span className="tabular-digits inline-flex items-center px-2.5 py-1 rounded-[2px] bg-[#EFF6FF] text-[#1D4ED8] text-[12px] font-bold">
                          Day 0{idx + 1}
                        </span>
                        <span className="tabular-digits text-[12px] font-bold text-[#5B677A]">
                          2027.{datePart}
                        </span>
                      </div>
                      <h3 className="text-[17.5px] font-bold text-[#0B1220] mt-5 leading-snug">
                        {row.dayLabel}
                      </h3>
                      <p className="text-[14.5px] text-[#334155] leading-[1.82] mt-3 flex-1">
                        {row.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 區塊三：核心教學模組（3/12 黏性索引欄 + 9/12 三欄細線帳冊） */}
      <section className="w-full bg-[#FFFFFF]">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-3 pt-12 pb-4 lg:py-16 lg:pr-8 lg:border-r lg:border-[#DCE3EE]">
              <div className="lg:sticky lg:top-24">
                <div className="tabular-digits text-[11px] font-bold tracking-[0.1em] text-[#1D4ED8] uppercase">
                  CURRICULUM MODULES · 核心課程模組
                </div>
                <h2 className="type-section-title mt-3">
                  從互動實驗到真實決策問題
                </h2>
              </div>
            </div>

            <div className="lg:col-span-9 pb-16 lg:py-16 lg:pl-12">
              <div className="grid grid-cols-1 md:grid-cols-3 border border-[#DCE3EE] rounded-[4px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#DCE3EE] bg-[#FFFFFF]">
                {CORE_MODULES.map((mod) => (
                  <div key={mod.code} className="p-6 sm:p-7 flex flex-col">
                    <div className="flex items-center justify-between tabular-digits text-[11px] text-[#5B677A] pb-3.5 border-b border-[#DCE3EE]">
                      <span className="text-[#1D4ED8] font-bold tracking-[0.06em]">
                        {mod.code}
                      </span>
                      <span className="font-medium">{mod.day}</span>
                    </div>
                    <h3 className="text-[17.5px] font-bold text-[#0B1220] leading-snug mt-5">
                      {mod.title}
                    </h3>
                    <p className="text-[14.5px] text-[#334155] leading-[1.82] mt-3">
                      {mod.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
