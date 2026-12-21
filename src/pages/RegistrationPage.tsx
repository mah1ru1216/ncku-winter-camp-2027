import React from 'react';
import { Link } from 'react-router-dom';
import { SubpageHeader } from '../components/SubpageHeader';
import { FAQ_ITEMS, REGISTRATION_INFO } from '../data/campData';

export const RegistrationPage: React.FC = () => {
  return (
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="02"
        englishTitle="REGISTRATION"
        title="報名專區"
        description="高中生與高中教師報名資格、費用說明、兩階段錄取流程與線上報名表單入口。"
      />

      <div className="swiss-container py-12 sm:py-16 space-y-12 sm:space-y-16">
        {/* 目前報名狀態提示卡（實色深海軍藍 #1E3A8A 重點面板 + 純白文字） */}
        <section className="bg-[#1E3A8A] text-[#FFFFFF] rounded-[12px] p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.22]">
            <div>
              <div className="font-mono-tech text-[11px] tracking-[0.08em] text-[#EFF6FF] uppercase">
                CURRENT STATUS · 報名開放狀態
              </div>
              <h2 className="text-[24px] sm:text-[30px] font-bold text-[#FFFFFF] tracking-[-0.02em] mt-1.5">
                {REGISTRATION_INFO.statusHeadline}
              </h2>
            </div>

            <span className="font-mono-tech text-[12px] font-semibold px-3 py-1.5 rounded-[4px] bg-white/10 border border-white/30 text-[#FFFFFF]">
              2027.02.01 — 02.03
            </span>
          </div>

          <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <div className="flex items-baseline justify-between gap-3 mb-2.5">
                <h3 className="text-[19px] font-bold text-[#FFFFFF]">
                  {REGISTRATION_INFO.student.title}
                </h3>
                <span className="font-mono-tech text-[13px] text-[#EFF6FF] font-semibold">
                  {REGISTRATION_INFO.student.feeLabel}
                </span>
              </div>
              <p className="text-[15px] text-white/90 leading-[1.8]">
                {REGISTRATION_INFO.student.description}
              </p>

              {REGISTRATION_INFO.studentFormUrl ? (
                <div className="mt-6">
                  <a
                    href={REGISTRATION_INFO.studentFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-navy-inverse"
                  >
                    <span>前往外部報名表單 ↗</span>
                  </a>
                </div>
              ) : (
                <div className="mt-6 px-4 py-3 rounded-[4px] bg-white/10 border border-white/25 text-[13px] text-white/90">
                  線上報名表單尚未開放；正式報名起訖日期公告後，將於本頁開放填寫。
                </div>
              )}
            </div>

            <div className="md:border-l md:border-white/[0.22] md:pl-12">
              <div className="flex items-baseline justify-between gap-3 mb-2.5">
                <h3 className="text-[19px] font-bold text-[#FFFFFF]">
                  {REGISTRATION_INFO.teacher.title}
                </h3>
                <span className="font-mono-tech text-[13px] text-[#EFF6FF] font-semibold">
                  {REGISTRATION_INFO.teacher.feeLabel}
                </span>
              </div>
              <p className="text-[15px] text-white/90 leading-[1.8]">
                {REGISTRATION_INFO.teacher.description}
              </p>

              {REGISTRATION_INFO.teacherFormUrl ? (
                <div className="mt-6">
                  <a
                    href={REGISTRATION_INFO.teacherFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-navy-inverse"
                  >
                    <span>教師報名表單 ↗</span>
                  </a>
                </div>
              ) : (
                <div className="mt-6 px-4 py-3 rounded-[4px] bg-white/10 border border-white/25 text-[13px] text-white/90">
                  教師觀摩與單場次參與之報名方式將另行公布。
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 高中生兩階段報名流程 */}
        <section>
          <div className="font-mono-tech text-[12px] tracking-[0.08em] text-[#64748B] mb-2">
            PROCESS · 兩階段報名流程
          </div>
          <h2 className="heading-editorial text-[22px] sm:text-[26px] font-bold mb-6">
            高中生報名步驟說明
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 bg-[#F4F6F9] border border-[#E2E8F0] rounded-[6px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]">
            {REGISTRATION_INFO.student.stages.map((stage) => (
              <div key={stage.step} className="p-6 sm:p-8">
                <div className="font-mono-tech text-[12px] text-[#1D4ED8] font-semibold mb-2">
                  {stage.step}
                </div>
                <h3 className="text-[18px] font-bold text-[#0F172A]">{stage.title}</h3>
                <p className="text-[14.5px] text-[#334155] leading-[1.8] mt-2.5">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 嵌入式表單／外部表單預留框 */}
        <section>
          <div className="font-mono-tech text-[12px] tracking-[0.08em] text-[#64748B] mb-2">
            FORM EMBED · 線上報名表單區
          </div>
          <h2 className="heading-editorial text-[22px] sm:text-[26px] font-bold mb-6">
            報名表單預留區
          </h2>

          {REGISTRATION_INFO.embedFormUrl ? (
            <div className="w-full rounded-[8px] border border-[#E2E8F0] bg-[#FFFFFF] overflow-hidden">
              <iframe
                src={REGISTRATION_INFO.embedFormUrl}
                title="AI 運籌世代營線上報名表單"
                className="w-full min-h-[720px] border-0"
              />
            </div>
          ) : (
            <div className="w-full rounded-[8px] border border-[#E2E8F0] bg-[#F1F5F9] p-6 sm:p-10">
              <div className="rounded-[4px] border border-dashed border-[#94A3B8] py-14 px-6 text-center">
                <div className="font-mono-tech text-[13px] font-medium text-[#475569]">
                  [ 預留區：線上報名表單嵌入框（Google Forms iframe）或外部報名連結 ]
                </div>
                <p className="text-[13.5px] text-[#475569] mt-2.5 max-w-xl mx-auto leading-relaxed">
                  目前報名日期尚待正式公告。日後開放報名時，可於設定檔填入外部表單網址或嵌入連結。
                </p>
              </div>
            </div>
          )}
        </section>

        {/* 報名前重要須知摘錄 */}
        <section className="border-t border-[#E2E8F0] pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
            <h2 className="heading-editorial text-[20px] sm:text-[22px] font-bold">
              餐食、住宿與報到須知
            </h2>
            <Link to="/program" className="btn-underline text-[14px]">
              查看完整三日時間表 ↗
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FAQ_ITEMS.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-[6px] bg-[#F4F6F9] border border-[#E2E8F0]"
              >
                <div className="font-mono-tech text-[11px] font-semibold text-[#1D4ED8] mb-1.5">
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
