import React from 'react';
import { REGISTRATION_INFO } from '../data/campData';

interface RegistrationShowcaseProps {
  showHeader?: boolean;
  ctaButtonId?: string;
}

export const RegistrationShowcase: React.FC<RegistrationShowcaseProps> = ({
  showHeader = true,
  ctaButtonId = 'open-registration-form-btn',
}) => {
  return (
    <div className="space-y-8">
      {showHeader && (
        <div>
          <div className="tabular-digits text-[12px] font-bold tracking-[0.08em] text-[#1D4ED8]">
            {REGISTRATION_INFO.sectionCode}
          </div>
          <h2 className="type-section-title mt-2">
            {REGISTRATION_INFO.heading}
          </h2>
          <p className="text-[15px] text-[#334155] leading-[1.8] mt-2.5 max-w-3xl">
            {REGISTRATION_INFO.subtitle}
          </p>
        </div>
      )}

      {/* 建築帳冊式雙軌對比（零間隙 1px 中線分割，消除浮動盒子感） */}
      <div className="border border-[#DCE3EE] rounded-[4px] overflow-hidden bg-[#FFFFFF]">
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#DCE3EE]">
          {REGISTRATION_INFO.tracks.map((track) => {
            const isStudent = track.id === 'student';
            return (
              <article key={track.id} className="flex flex-col bg-[#FFFFFF]">
                {/* 頂部 4px 結構色條 */}
                <div
                  aria-hidden="true"
                  className={`h-[4px] w-full shrink-0 ${
                    isStudent ? 'bg-[#1D4ED8]' : 'bg-[#0F296B]'
                  }`}
                />

                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#DCE3EE]">
                    <div>
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-[3px] text-[12px] font-bold tracking-[0.06em] ${
                          isStudent
                            ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                            : 'bg-[#0F296B] text-[#FFFFFF]'
                        }`}
                      >
                        {track.label}
                      </span>
                      <div className="mt-4 flex items-baseline gap-2.5">
                        <span className="tabular-digits text-[34px] sm:text-[40px] font-black text-[#0B1220] leading-none tracking-[-0.03em]">
                          {track.metric}
                        </span>
                        <span className="text-[13px] font-semibold text-[#5B677A]">
                          {track.metricUnit}
                        </span>
                      </div>
                    </div>
                  </div>

                  <dl className="divide-y divide-[#DCE3EE] mt-2 flex-1">
                    {track.rows.map((row) => (
                      <div
                        key={row.label}
                        className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                      >
                        <dt className="sm:col-span-3 text-[12.5px] font-bold text-[#5B677A]">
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

        {/* 中層：無縫接軌的三步驟報名流程橫條 */}
        <div className="border-t border-[#DCE3EE] bg-[#F7F8FA] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DCE3EE]">
          {REGISTRATION_INFO.steps.map((step) => (
            <div key={step.code} className="p-5 sm:p-6 flex items-start gap-3.5">
              <div className="tabular-digits w-9 h-9 shrink-0 rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] text-[#1D4ED8] text-[13px] font-black flex items-center justify-center">
                {step.code}
              </div>
              <div className="min-w-0">
                <div className="text-[15px] font-bold text-[#0B1220] leading-snug">
                  {step.title}
                </div>
                <p className="tabular-digits text-[13px] text-[#5B677A] leading-[1.7] mt-1">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 底層：深海軍藍統一線上報名表單行動欄（含極淡建築方格與高對比白鈕） */}
        <div className="relative bg-[#0F296B] text-[#FFFFFF] border-t border-[#0F296B] overflow-hidden">
          <div
            aria-hidden="true"
            className="navy-blueprint-grid pointer-events-none absolute inset-0"
          />

          <div className="relative z-10 p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <span className="tabular-digits inline-flex items-center px-3 py-1 rounded-[3px] bg-white/12 border border-white/25 text-[11.5px] font-bold text-[#FFFFFF] tracking-[0.06em]">
                {REGISTRATION_INFO.deadlineBadge}
              </span>
              <h3 className="text-[22px] sm:text-[26px] font-black text-[#FFFFFF] tracking-[-0.02em] mt-3.5 leading-snug">
                {REGISTRATION_INFO.formPanelTitle}
              </h3>
              <p className="text-[14.5px] text-white/90 leading-[1.8] mt-1.5">
                {REGISTRATION_INFO.formPanelDescription}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={REGISTRATION_INFO.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                id={ctaButtonId}
                className="btn-navy-inverse group w-full sm:w-auto"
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
  );
};
