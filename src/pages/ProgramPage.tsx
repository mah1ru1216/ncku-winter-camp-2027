import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ScheduleAccordion } from '../components/ScheduleAccordion';
import { SubpageHeader } from '../components/SubpageHeader';
import { SCHEDULE_DAYS } from '../data/campData';

export const ProgramPage: React.FC = () => {
  const [selectedDayId, setSelectedDayId] = useState<string | null>(null);

  const handleSelectDay = (dayId: string | null) => {
    setSelectedDayId(dayId);
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="05"
        englishTitle="PROGRAM"
        title="時間表"
        description="2027 年 2 月 1 日（一）至 2 月 3 日（三）完整三日課程時段、主題活動與授課師資安排。講師與活動安排以正式公告為準。"
      />

      <section className="w-full bg-[#FFFFFF]">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* 左側 3/12 黏性日期切換與報到須知欄 */}
            <aside className="lg:col-span-3 py-10 lg:py-16 lg:pr-8 lg:border-r lg:border-[#DCE3EE]">
              <div className="lg:sticky lg:top-24 space-y-8">
                {/* 日期快速切換頁籤列 */}
                <div>
                  <div className="tabular-digits text-[11px] font-bold tracking-[0.1em] text-[#5B677A] uppercase mb-3">
                    SCHEDULE FILTER · 切換瀏覽日期
                  </div>
                  <div
                    role="tablist"
                    aria-label="切換瀏覽課表日期"
                    className="grid grid-cols-2 lg:grid-cols-1 gap-2"
                  >
                    <button
                      type="button"
                      role="tab"
                      id="program-tab-all"
                      aria-selected={selectedDayId === null}
                      onClick={() => handleSelectDay(null)}
                      className={`tabular-digits min-h-[44px] px-4 py-2.5 rounded-[4px] text-[13.5px] font-bold border text-left flex items-center justify-between transition-colors cursor-pointer ${
                        selectedDayId === null
                          ? 'bg-[#0F296B] border-[#0F296B] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] border-[#DCE3EE] text-[#0B1220] hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:bg-[#EFF6FF]'
                      }`}
                    >
                      <span>全部三日</span>
                      <span className="text-[11px] opacity-75">01–03</span>
                    </button>

                    {SCHEDULE_DAYS.map((day, idx) => {
                      const isSelected = selectedDayId === day.id;
                      return (
                        <button
                          key={day.id}
                          type="button"
                          role="tab"
                          id={`program-tab-${day.id}`}
                          aria-selected={isSelected}
                          onClick={() => handleSelectDay(day.id)}
                          className={`tabular-digits min-h-[44px] px-4 py-2.5 rounded-[4px] text-[13.5px] font-bold border text-left flex items-center justify-between transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#0F296B] border-[#0F296B] text-[#FFFFFF]'
                              : 'bg-[#FFFFFF] border-[#DCE3EE] text-[#0B1220] hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:bg-[#EFF6FF]'
                          }`}
                        >
                          <span>
                            Day {idx + 1} · {day.dateCode}（{day.weekday}）
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 報到與餐食重點摘要帳冊 */}
                <div className="border-t border-[#DCE3EE] pt-6 divide-y divide-[#DCE3EE]">
                  <div className="pb-5">
                    <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#1D4ED8]">
                      DAY 01–02 CHECK-IN
                    </div>
                    <div className="tabular-digits text-[14.5px] font-bold text-[#0B1220] mt-1">
                      08:30–08:45 報到（含午餐）
                    </div>
                    <p className="text-[13px] text-[#5B677A] leading-[1.75] mt-1.5">
                      前兩日全日活動至 17:00，第一天與第二天皆提供午餐。
                    </p>
                  </div>

                  <div className="py-5">
                    <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#1D4ED8]">
                      DAY 03 CHECK-IN
                    </div>
                    <div className="tabular-digits text-[14.5px] font-bold text-[#0B1220] mt-1">
                      08:00–08:30 光復校區校門口報到
                    </div>
                    <p className="text-[13px] text-[#5B677A] leading-[1.75] mt-1.5">
                      第三天進行分組報告與總結頒獎，活動於 12:00 結束，不提供午餐。
                    </p>
                  </div>

                  <div className="pt-5">
                    <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#5B677A]">
                      BROCHURE / PDF
                    </div>
                    <div className="text-[14.5px] font-bold text-[#0B1220] mt-1">
                      [ 預留：行前手冊 PDF 下載 ]
                    </div>
                    <p className="text-[13px] text-[#5B677A] leading-[1.75] mt-1.5">
                      正式行前手冊與教室平面圖將於錄取公告後提供下載。
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* 右側 9/12 完整三日時間表主欄 */}
            <div className="lg:col-span-9 pb-14 lg:py-16 lg:pl-12 space-y-10">
              <ScheduleAccordion
                expandAllByDefault={true}
                filterDayId={selectedDayId}
              />

              <div className="pt-8 border-t border-[#DCE3EE] flex flex-wrap items-center justify-between gap-4">
                <span className="text-[14.5px] text-[#334155]">
                  欲了解高中生與高中教師報名資格與流程，請前往報名專區。
                </span>
                <Link to="/registration" className="btn-signal">
                  <span>前往報名專區</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
