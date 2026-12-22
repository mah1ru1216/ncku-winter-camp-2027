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

      <div className="swiss-container py-14 sm:py-20 space-y-14 sm:space-y-16">
        {/* 三層清楚結構：雙軌對比資訊卡 → 橫向三步驟報名流程條 → 深海軍藍統一表單入口面板 */}
        <RegistrationShowcase
          showHeader={false}
          ctaButtonId="reg-page-open-form-btn"
        />

        {/* 報名前重要須知摘錄 */}
        <section className="border-t border-[#E2E8F0] pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
            <h2 className="heading-editorial text-[20px] sm:text-[22px] font-bold">
              餐食、住宿與報到須知
            </h2>
            <Link to="/program" className="btn-underline text-[14px]">
              查看完整三日時間表 ↗
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FAQ_ITEMS.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0]"
              >
                <div className="tabular-digits text-[11px] font-bold text-[#1D4ED8] mb-1.5">
                  {item.code}
                </div>
                <h3 className="text-[15px] font-bold text-[#0F172A]">{item.question}</h3>
                <p className="text-[13.5px] text-[#334155] leading-[1.75] mt-2">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
