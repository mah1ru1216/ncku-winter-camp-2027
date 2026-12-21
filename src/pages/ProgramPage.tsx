import React from 'react';
import { Link } from 'react-router-dom';
import { ScheduleAccordion } from '../components/ScheduleAccordion';
import { SubpageHeader } from '../components/SubpageHeader';

export const ProgramPage: React.FC = () => {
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
        <div className="grid grid-cols-1 md:grid-cols-3 bg-[#F4F6F9] border border-[#E2E8F0] rounded-[6px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]">
          <div className="p-5">
            <div className="tabular-digits text-[11px] font-medium text-[#1D4ED8]">
              DAY 01–02 CHECK-IN
            </div>
            <div className="text-[15px] font-bold text-[#0F172A] mt-1">
              08:30–08:45 報到（含午餐）
            </div>
            <p className="text-[13px] text-[#475569] mt-1">
              前兩日全日活動至 17:00，報名費包含第一天與第二天午餐。
            </p>
          </div>

          <div className="p-5">
            <div className="tabular-digits text-[11px] font-medium text-[#1D4ED8]">
              DAY 03 CHECK-IN
            </div>
            <div className="text-[15px] font-bold text-[#0F172A] mt-1">
              08:00–08:30 光復校區校門口報到
            </div>
            <p className="text-[13px] text-[#475569] mt-1">
              第三天進行分組報告與總結頒獎，活動於 12:00 結束，不提供午餐。
            </p>
          </div>

          <div className="p-5 flex flex-col justify-between">
            <div>
              <div className="tabular-digits text-[11px] font-medium text-[#64748B]">
                BROCHURE / PDF
              </div>
              <div className="text-[15px] font-bold text-[#0F172A] mt-1">
                [ 預留：行前手冊 PDF 下載 ]
              </div>
            </div>
            <div className="text-[13px] text-[#475569] mt-1">
              正式行前手冊與教室平面圖將於錄取公告後提供下載。
            </div>
          </div>
        </div>

        {/* 預設全展開之三日課表，附全部展開／收合切換鈕 */}
        <ScheduleAccordion expandAllByDefault={true} showBulkControls={true} />

        <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0]">
          <span className="text-[13.5px] text-[#475569]">
            欲了解報名資格與兩階段錄取方式，請前往報名專區。
          </span>
          <Link to="/registration" className="btn-signal">
            前往報名專區 →
          </Link>
        </div>
      </div>
    </div>
  );
};
