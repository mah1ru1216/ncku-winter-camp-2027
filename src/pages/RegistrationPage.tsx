import React from 'react';
import { Link } from 'react-router-dom';
import { SubpageHeader } from '../components/SubpageHeader';
import { FAQ_ITEMS, REGISTRATION_INFO } from '../data/campData';

export const RegistrationPage: React.FC = () => {
  return (
    <div>
      <SubpageHeader
        code="02"
        englishTitle="REGISTRATION"
        title="報名專區"
        description="高中生與高中教師報名資格、費用說明、兩階段錄取流程與線上報名表單入口。"
      />

      <div className="swiss-container py-12 sm:py-16 space-y-12 sm:space-y-16">
        {/* 目前報名狀態提示卡（實色深藍灰底 #162238 + 1px 訊號藍邊框） */}
        <section className="bg-[#162238] border border-[#2563EB] rounded-[8px] p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#2563EB]/35">
            <div>
              <div className="font-mono-tech text-[11px] tracking-[0.08em] text-[#3B82F6] uppercase">
                CURRENT STATUS · 報名開放狀態
              </div>
              <h2 className="heading-editorial text-[24px] sm:text-[30px] font-bold mt-1.5">
                {REGISTRATION_INFO.statusHeadline}
              </h2>
            </div>

            <span className="font-mono-tech text-[12px] px-3 py-1.5 rounded-[4px] bg-[#111315] border border-[#2563EB] text-[#F4F6F8]">
              2027.02.01 — 02.03
            </span>
          </div>

          <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <div className="flex items-baseline justify-between gap-3 mb-2.5">
                <h3 className="text-[19px] font-bold text-[#F4F6F8]">
                  {REGISTRATION_INFO.student.title}
                </h3>
                <span className="font-mono-tech text-[13px] text-[#3B82F6] font-semibold">
                  {REGISTRATION_INFO.student.feeLabel}
                </span>
              </div>
              <p className="text-[15px] text-[#C9D1D9] leading-[1.8]">
                {REGISTRATION_INFO.student.description}
              </p>

              {REGISTRATION_INFO.studentFormUrl ? (
                <div className="mt-6">
                  <a
                    href={REGISTRATION_INFO.studentFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-signal"
                  >
                    <span>前往外部報名表單 ↗</span>
                  </a>
                </div>
              ) : (
                <div className="mt-6 px-4 py-3 rounded-[4px] bg-[#111315] border border-[#2E333B] text-[13px] text-[#8B949E]">
                  線上報名表單尚未開放；正式報名起訖日期公告後，將於本頁開放填寫。
                </div>
              )}
            </div>

            <div className="md:border-l md:border-[#2563EB]/35 md:pl-12">
              <div className="flex items-baseline justify-between gap-3 mb-2.5">
                <h3 className="text-[19px] font-bold text-[#F4F6F8]">
                  {REGISTRATION_INFO.teacher.title}
                </h3>
                <span className="font-mono-tech text-[13px] text-[#C9D1D9]">
                  {REGISTRATION_INFO.teacher.feeLabel}
                </span>
              </div>
              <p className="text-[15px] text-[#C9D1D9] leading-[1.8]">
                {REGISTRATION_INFO.teacher.description}
              </p>

              {REGISTRATION_INFO.teacherFormUrl ? (
                <div className="mt-6">
                  <a
                    href={REGISTRATION_INFO.teacherFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-signal"
                  >
                    <span>教師報名表單 ↗</span>
                  </a>
                </div>
              ) : (
                <div className="mt-6 px-4 py-3 rounded-[4px] bg-[#111315] border border-[#2E333B] text-[13px] text-[#8B949E]">
                  教師觀摩與單場次參與之報名方式將另行公布。
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 高中生兩階段報名流程 */}
        <section>
          <div className="font-mono-tech text-[12px] tracking-[0.08em] text-[#8B949E] mb-2">
            PROCESS · 兩階段報名流程
          </div>
          <h2 className="heading-editorial text-[22px] sm:text-[26px] font-bold mb-6">
            高中生報名步驟說明
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 bg-[#1A1D21] border border-[#2E333B] rounded-[6px] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#2E333B]">
            {REGISTRATION_INFO.student.stages.map((stage) => (
              <div key={stage.step} className="p-6 sm:p-8">
                <div className="font-mono-tech text-[12px] text-[#3B82F6] font-semibold mb-2">
                  {stage.step}
                </div>
                <h3 className="text-[18px] font-bold text-[#F4F6F8]">{stage.title}</h3>
                <p className="text-[14.5px] text-[#C9D1D9] leading-[1.8] mt-2.5">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 嵌入式表單／外部表單預留框 */}
        <section>
          <div className="font-mono-tech text-[12px] tracking-[0.08em] text-[#8B949E] mb-2">
            FORM EMBED · 線上報名表單區
          </div>
          <h2 className="heading-editorial text-[22px] sm:text-[26px] font-bold mb-6">
            報名表單預留區
          </h2>

          {REGISTRATION_INFO.embedFormUrl ? (
            <div className="w-full rounded-[8px] border border-[#2E333B] bg-[#1A1D21] overflow-hidden">
              <iframe
                src={REGISTRATION_INFO.embedFormUrl}
                title="AI 運籌世代營線上報名表單"
                className="w-full min-h-[720px] border-0"
              />
            </div>
          ) : (
            <div className="w-full rounded-[8px] border border-[#2E333B] bg-[#1A1D21] p-6 sm:p-10">
              <div className="rounded-[4px] border border-dashed border-[#3E4550] py-14 px-6 text-center">
                <div className="font-mono-tech text-[13px] text-[#C9D1D9]">
                  [ 預留區：線上報名表單嵌入框（Google Forms iframe）或外部報名連結 ]
                </div>
                <p className="text-[13.5px] text-[#8B949E] mt-2.5 max-w-xl mx-auto leading-relaxed">
                  目前報名日期尚待正式公告。日後開放報名時，可於設定檔填入外部表單網址或嵌入連結。
                </p>
              </div>
            </div>
          )}
        </section>

        {/* 報名前重要須知摘錄 */}
        <section className="border-t border-[#2E333B] pt-10">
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
                className="p-5 rounded-[6px] bg-[#1A1D21] border border-[#2E333B]"
              >
                <div className="font-mono-tech text-[11px] text-[#3B82F6] mb-1.5">
                  {item.code}
                </div>
                <h3 className="text-[15px] font-bold text-[#F4F6F8]">{item.question}</h3>
                <p className="text-[13.5px] text-[#C9D1D9] leading-[1.75] mt-2">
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
