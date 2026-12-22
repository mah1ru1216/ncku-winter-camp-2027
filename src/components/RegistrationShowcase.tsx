import React from 'react';
import { REGISTRATION_INFO } from '../data/campData';

interface RegistrationShowcaseProps {
  /** 是否顯示區塊頂部小標與大標（首頁顯示；報名專區獨立子頁可視需要保留或簡化） */
  showHeader?: boolean;
  ctaButtonId?: string;
}

export const RegistrationShowcase: React.FC<RegistrationShowcaseProps> = ({
  showHeader = true,
  ctaButtonId = 'open-registration-form-btn',
}) => {
  return (
    <div className="space-y-8 sm:space-y-10">
      {showHeader && (
        <div>
          <div className="tabular-digits text-[12px] font-medium tracking-[0.08em] text-[#64748B]">
            <span className="text-[#1D4ED8] font-bold">04</span> / REGISTRATION
          </div>
          <h2 className="heading-editorial text-[26px] sm:text-[34px] font-bold mt-2.5 leading-tight">
            {REGISTRATION_INFO.heading}
          </h2>
          <p className="text-[15px] text-[#334155] leading-[1.8] mt-2.5 max-w-3xl">
            {REGISTRATION_INFO.subtitle}
          </p>
        </div>
      )}

      {/* 第一層：雙軌對比資訊卡（桌機左右雙欄等高並排、手機單欄堆疊） */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {REGISTRATION_INFO.tracks.map((track) => {
          const isStudent = track.id === 'student';
          return (
            <article
              key={track.id}
              className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] overflow-hidden flex flex-col"
            >
              {/* 卡片頂端 4px 實色重點色條（高中生 #1D4ED8、高中教師 #1E3A8A） */}
              <div
                aria-hidden="true"
                className="h-[4px] w-full shrink-0"
                style={{ backgroundColor: track.accentColor }}
              />

              <div className="p-6 sm:p-8 flex-1 flex flex-col">
                {/* 身分標籤與加大加粗關鍵數值 */}
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
                  <div>
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-[4px] text-[12px] font-bold tracking-[0.04em] ${
                        isStudent
                          ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                          : 'bg-[#F1F5F9] text-[#1E3A8A]'
                      }`}
                    >
                      {track.label}
                    </span>
                    <div className="mt-3 flex items-baseline gap-2.5">
                      <span className="tabular-digits text-[32px] sm:text-[36px] font-black text-[#0F172A] leading-none tracking-[-0.02em]">
                        {track.metric}
                      </span>
                      <span className="text-[13px] font-medium text-[#64748B]">
                        {track.metricUnit}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 下方細線列（左側灰字標籤｜右側內文） */}
                <dl className="divide-y divide-[#E2E8F0] mt-2 flex-1">
                  {track.rows.map((row) => (
                    <div
                      key={row.label}
                      className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                    >
                      <dt className="sm:col-span-3 text-[13px] font-medium text-[#64748B]">
                        {row.label}
                      </dt>
                      <dd className="sm:col-span-9 text-[14.5px] text-[#334155] leading-[1.75] m-0">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          );
        })}
      </div>

      {/* 第二層：橫向三步驟報名流程條（桌機 3 欄橫排、手機垂直排列） */}
      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] p-5 sm:p-7">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4">
          {REGISTRATION_INFO.steps.map((step, idx) => (
            <div
              key={step.code}
              className="relative flex items-start gap-3.5 md:pr-6"
            >
              {/* 編號方塊（#EFF6FF 底色 + #1D4ED8 粗體數字） */}
              <div className="tabular-digits w-9 h-9 shrink-0 rounded-[4px] bg-[#EFF6FF] border border-[#DBEAFE] text-[#1D4ED8] text-[13px] font-bold flex items-center justify-center">
                {step.code}
              </div>

              <div className="min-w-0 flex-1">
                <div className="text-[15px] font-bold text-[#0F172A] leading-snug">
                  {step.title}
                </div>
                <p className="tabular-digits text-[13.5px] text-[#475569] leading-[1.7] mt-1">
                  {step.detail}
                </p>
              </div>

              {/* 桌機欄間細線箭頭連接 */}
              {idx < REGISTRATION_INFO.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden md:flex items-center justify-center absolute top-2 right-0 text-[#94A3B8] text-[16px] font-normal select-none"
                >
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 第三層：統一線上報名表單入口面板（深海軍藍 #1E3A8A + 右下硬邊錯位底框 #DBEAFE / #93C5FD） */}
      <div className="relative pr-[5px] pb-[5px] sm:pr-[8px] sm:pb-[8px]">
        <div className="relative">
          {/* 硬邊錯位幾何底層（手機 5px、桌機 8px） */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-[5px] translate-y-[5px] sm:translate-x-[8px] sm:translate-y-[8px] rounded-[8px] bg-[#DBEAFE] border border-[#93C5FD] pointer-events-none"
          />

          {/* 深海軍藍前景面板 + 極淡 40px 工程方格底紋 */}
          <div className="relative rounded-[8px] bg-[#1E3A8A] text-[#FFFFFF] overflow-hidden">
            <div
              aria-hidden="true"
              className="navy-engineering-grid pointer-events-none absolute inset-0"
            />

            <div className="relative z-10 p-6 sm:p-9 lg:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
              <div className="max-w-2xl">
                <span className="tabular-digits inline-flex items-center px-3 py-1 rounded-full bg-white/12 border border-white/25 text-[12px] font-bold text-[#FFFFFF] tracking-[0.04em]">
                  {REGISTRATION_INFO.deadlineBadge}
                </span>

                <h3 className="text-[22px] sm:text-[26px] font-bold text-[#FFFFFF] tracking-[-0.02em] mt-4 leading-snug">
                  {REGISTRATION_INFO.formPanelTitle}
                </h3>

                <p className="text-[14.5px] sm:text-[15px] text-white/90 leading-[1.8] mt-2">
                  {REGISTRATION_INFO.formPanelDescription}
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href={REGISTRATION_INFO.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={ctaButtonId}
                  className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-[6px] bg-[#FFFFFF] text-[#1E3A8A] font-bold text-[15.5px] border border-[#FFFFFF] hover:bg-[#EFF6FF] hover:border-[#EFF6FF] transition-colors no-underline w-full sm:w-auto"
                >
                  <span>{REGISTRATION_INFO.formCtaLabel}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-150 group-hover:translate-x-[2px]"
                  >
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
