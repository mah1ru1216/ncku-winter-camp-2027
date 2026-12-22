import React from 'react';
import { Link } from 'react-router-dom';
import { RegistrationShowcase } from '../components/RegistrationShowcase';
import { SubpageHeader } from '../components/SubpageHeader';
import { FAQ_ITEMS, REGISTRATION_INFO } from '../data/campData';

export const RegistrationPage: React.FC = () => {
  return (
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="02"
        englishTitle="REGISTRATION"
        title="報名專區"
        description={REGISTRATION_INFO.subtitle}
      />

      {/* 報名資訊與表單主體（3/12 黏性索引欄 + 9/12 統一建築報名帳冊） */}
      <section className="w-full bg-[#FFFFFF] border-b border-[#DCE3EE]">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-3 pt-12 pb-4 lg:py-16 lg:pr-8 lg:border-r lg:border-[#DCE3EE]">
              <div className="lg:sticky lg:top-28 space-y-4">
                <div className="tabular-digits text-[11px] font-bold tracking-[0.1em] text-[#1D4ED8] uppercase">
                  UNIFIED APPLICATION
                </div>
                <h2 className="type-section-title">
                  {REGISTRATION_INFO.heading}
                </h2>
                <p className="text-[13.5px] text-[#5B677A] leading-[1.8]">
                  {REGISTRATION_INFO.subtitle}
                </p>
              </div>
            </div>

            <div className="lg:col-span-9 pb-14 lg:py-16 lg:pl-12">
              <RegistrationShowcase
                showHeader={false}
                ctaButtonId="reg-page-open-form-btn"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 報名前重要須知摘錄（3/12 黏性索引欄 + 9/12 三欄細線須知列） */}
      <section className="w-full bg-[#F7F8FA]">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-3 pt-12 pb-4 lg:py-16 lg:pr-8 lg:border-r lg:border-[#DCE3EE]">
              <div className="lg:sticky lg:top-28 space-y-4">
                <div className="tabular-digits text-[11px] font-bold tracking-[0.1em] text-[#5B677A] uppercase">
                  BEFORE YOU APPLY
                </div>
                <h2 className="type-section-title">
                  餐食、住宿與報到須知
                </h2>
                <Link to="/program" className="btn-underline text-[14px]">
                  <span>查看完整三日時間表</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-9 pb-16 lg:py-16 lg:pl-12">
              <div className="grid grid-cols-1 md:grid-cols-3 border border-[#DCE3EE] rounded-[4px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#DCE3EE] bg-[#FFFFFF]">
                {FAQ_ITEMS.slice(0, 3).map((item) => (
                  <div key={item.id} className="p-6 sm:p-7 flex flex-col">
                    <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#1D4ED8] pb-3 border-b border-[#DCE3EE]">
                      {item.code}
                    </div>
                    <h3 className="text-[16px] font-bold text-[#0B1220] mt-4 leading-snug">
                      {item.question}
                    </h3>
                    <p className="text-[14px] text-[#334155] leading-[1.8] mt-2.5">
                      {item.answer}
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
