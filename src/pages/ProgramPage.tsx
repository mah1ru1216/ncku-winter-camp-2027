import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ScheduleAccordion } from '../components/ScheduleAccordion';
import { SubpageHeader } from '../components/SubpageHeader';
import { SCHEDULE_DAYS } from '../data/campData';

export const ProgramPage: React.FC = () => {
  const [selectedDayId, setSelectedDayId] = useState<string | null>(null);

  return (
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="05"
        englishTitle="PROGRAM"
        title="時間表"
        description="2027 年 2 月 1 日（一）至 2 月 3 日（三）完整三日課程時段、主題活動與授課師資安排。講師與活動安排以正式公告為準。"
      />

      <div className="swiss-container py-12 sm:py-16 space-y-10">
        {/* 報到與餐食重點摘要列 */}
        <div className="grid grid-cols-1 md:grid-cols-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[8px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]">
          <div className="p-5 sm:p-6">
            <div className="tabular-digits text-[11px] font-bold text-[#1D4ED8]">
              DAY 01–02 CHECK-IN
            </div>
            <div className="tabular-digits text-[15px] font-bold text-[#0F172A] mt-1.5">
              08:30–08:45 報到（含午餐）
            </div>
            <p className="text-[13.5px] text-[#475569] leading-[1.7] mt-1.5">
              前兩日全日活動至 17:00，第一天與第二天皆提供午餐。
            </p>
          </div>

          <div className="p-5 sm:p-6">
            <div className="tabular-digits text-[11px] font-bold text-[#1D4ED8]">
              DAY 03 CHECK-IN
            </div>
            <div className="tabular-digits text-[15px] font-bold text-[#0F172A] mt-1.5">
              08:00–08:30 光復校區校門口報到
            </div>
            <p className="text-[13.5px] text-[#475569] leading-[1.7] mt-1.5">
              第三天進行分組報告與總結頒獎，活動於 12:00 結束，不提供午餐。
            </p>
          </div>

          <div className="p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="tabular-digits text-[11px] font-bold text-[#64748B]">
                BROCHURE / PDF
              </div>
              <div className="text-[15px] font-bold text-[#0F172A] mt-1.5">
                [ 預留：行前手冊 PDF 下載 ]
              </div>
            </div>
            <p className="text-[13.5px] text-[#475569] leading-[1.7] mt-1.5">
              正式行前手冊與教室平面圖將於錄取公告後提供下載。
            </p>
          </div>
        </div>

        {/* 精簡 3 日快速切換頁籤列（選中狀態 #1E3A8A 白字） */}
        <div
          role="tablist"
          aria-label="切換瀏覽課表日期"
          className="flex flex-wrap items-center gap-2.5"
        >
          <button
            type="button"
            role="tab"
            id="program-tab-all"
            aria-selected={selectedDayId === null}
            onClick={() => setSelectedDayId(null)}
            className={`tabular-digits min-h-[44px] px-4 py-2.5 rounded-[6px] text-[13.5px] font-bold border transition-colors cursor-pointer ${
              selectedDayId === null
                ? 'bg-[#1E3A8A] border-[#1E3A8A] text-[#FFFFFF]'
                : 'bg-[#FFFFFF] border-[#CBD5E1] text-[#0F172A] hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:bg-[#EFF6FF]'
            }`}
          >
            全部三日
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
                onClick={() => setSelectedDayId(day.id)}
                className={`tabular-digits min-h-[44px] px-4 py-2.5 rounded-[6px] text-[13.5px] font-bold border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#1E3A8A] border-[#1E3A8A] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] border-[#CBD5E1] text-[#0F172A] hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:bg-[#EFF6FF]'
                }`}
              >
                Day {idx + 1} · {day.dateCode}（{day.weekday}）
              </button>
            );
          })}
        </div>

        {/* 三日完整課表 */}
        <ScheduleAccordion
          expandAllByDefault={true}
          filterDayId={selectedDayId}
        />

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0]">
          <span className="text-[14px] text-[#475569]">
            欲了解高中生與高中教師報名資格與流程，請前往報名專區。
          </span>
          <Link to="/registration" className="btn-signal">
            前往報名專區 →
          </Link>
        </div>
      </div>
    </div>
  );
};
