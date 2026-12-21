import React from 'react';
import { SubpageHeader } from '../components/SubpageHeader';
import { OFFICIAL_LINKS } from '../data/campData';

export const DepartmentsPage: React.FC = () => {
  return (
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="06"
        englishTitle="NCKU IIM & TCM"
        title="成大工資管與交管"
        description="認識共同籌辦 2027 AI 運籌世代營的兩大國立成功大學管理學院系所：工業與資訊管理學系暨資訊管理研究所（主辦單位）與交通管理科學系（協辦單位）。"
      />

      <div className="swiss-container py-12 sm:py-16 space-y-12 sm:space-y-16">
        {/* 白底細線雙欄對稱排版（手機版上下堆疊，#FFFFFF 底搭 1px #E2E8F0 邊框） */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* 左欄／上卡：主辦單位 — 成大工資管 */}
          <article className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
                <span className="inline-flex items-center px-2.5 py-1 bg-[#EFF6FF] border-l-[3px] border-[#1D4ED8] text-[12px] font-bold tracking-[0.06em] text-[#1D4ED8]">
                  主辦單位 · ORGANIZER
                </span>
                <span className="tabular-digits text-[12px] font-medium text-[#64748B]">
                  NCKU IIM
                </span>
              </div>

              <h2 className="heading-editorial text-[22px] sm:text-[25px] font-bold mt-5 leading-snug">
                <a
                  href={OFFICIAL_LINKS.iim}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0F172A] hover:text-[#1D4ED8] transition-colors no-underline inline-flex items-baseline gap-1.5"
                >
                  <span>國立成功大學工業與資訊管理學系暨資訊管理研究所</span>
                  <span className="text-[16px] text-[#1D4ED8]" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </h2>

              <p className="text-[15px] text-[#334155] leading-[1.85] mt-4">
                結合「工業管理」與「資訊管理」的系統決策訓練。在本營隊中，學員與教師將透過運籌學建模、社群策略實驗與 AI 資訊管理實例，探索兩大領域如何相輔相成解決複雜系統問題。
              </p>

              {/* 4:3 系所照片預留框 */}
              <div className="mt-6 w-full aspect-[4/3] rounded-[6px] border border-[#E2E8F0] bg-[#F1F5F9] p-3.5">
                <div className="w-full h-full rounded-[4px] border border-dashed border-[#94A3B8] flex flex-col items-center justify-center text-center p-4">
                  <span className="tabular-digits text-[12px] font-medium text-[#475569]">
                    [ 預留區：成大工資管系館／教學空間照片 / 比例 4:3 ]
                  </span>
                </div>
              </div>

              {/* 系所特色預留文字區 */}
              <div className="mt-6 border-t border-b border-[#E2E8F0] divide-y divide-[#E2E8F0]">
                <div className="py-4">
                  <div className="text-[14px] font-bold text-[#0F172A]">
                    工業管理與運籌決策
                  </div>
                  <p className="text-[13.5px] text-[#475569] leading-[1.75] mt-1">
                    [ 預留文字：作業研究、生產與服務系統最佳化、品質管理與決策分析核心特色簡介 ]
                  </p>
                </div>
                <div className="py-4">
                  <div className="text-[14px] font-bold text-[#0F172A]">
                    資訊管理與人工智慧
                  </div>
                  <p className="text-[13.5px] text-[#475569] leading-[1.75] mt-1">
                    [ 預留文字：資料科學、機器學習應用、企業資訊系統設計與數位決策核心特色簡介 ]
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-2">
              <a
                href={OFFICIAL_LINKS.iim}
                target="_blank"
                rel="noopener noreferrer"
                id="dept-iim-website-btn"
                className="btn-signal w-full sm:w-auto"
              >
                <span>前往系所網站 ↗</span>
              </a>
            </div>
          </article>

          {/* 右欄／下卡：協辦單位 — 成大交管 */}
          <article className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
                <span className="inline-flex items-center px-2.5 py-1 bg-[#F4F6F9] border-l-[3px] border-[#1E3A8A] text-[12px] font-bold tracking-[0.06em] text-[#1E3A8A]">
                  協辦單位 · CO-ORGANIZER
                </span>
                <span className="tabular-digits text-[12px] font-medium text-[#64748B]">
                  NCKU TCM
                </span>
              </div>

              <h2 className="heading-editorial text-[22px] sm:text-[25px] font-bold mt-5 leading-snug">
                <a
                  href={OFFICIAL_LINKS.tcm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0F172A] hover:text-[#1D4ED8] transition-colors no-underline inline-flex items-baseline gap-1.5"
                >
                  <span>國立成功大學交通管理科學系</span>
                  <span className="text-[16px] text-[#1D4ED8]" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </h2>

              <p className="text-[15px] text-[#334155] leading-[1.85] mt-4">
                結合作業研究、資料分析與運輸系統管理，涵蓋陸海空運輸規劃、電信網路與全球供應鏈物流。營隊第二天的「供應鏈介紹：啤酒遊戲」即展現物流資訊延遲與庫存決策的核心課題。
              </p>

              {/* 4:3 系所照片預留框 */}
              <div className="mt-6 w-full aspect-[4/3] rounded-[6px] border border-[#E2E8F0] bg-[#F1F5F9] p-3.5">
                <div className="w-full h-full rounded-[4px] border border-dashed border-[#94A3B8] flex flex-col items-center justify-center text-center p-4">
                  <span className="tabular-digits text-[12px] font-medium text-[#475569]">
                    [ 預留區：成大交管系館／課程活動照片 / 比例 4:3 ]
                  </span>
                </div>
              </div>

              {/* 系所特色預留文字區 */}
              <div className="mt-6 border-t border-b border-[#E2E8F0] divide-y divide-[#E2E8F0]">
                <div className="py-4">
                  <div className="text-[14px] font-bold text-[#0F172A]">
                    物流與供應鏈運籌
                  </div>
                  <p className="text-[13.5px] text-[#475569] leading-[1.75] mt-1">
                    [ 預留文字：全球運籌管理、倉儲配送最佳化與供應鏈韌性分析核心特色簡介 ]
                  </p>
                </div>
                <div className="py-4">
                  <div className="text-[14px] font-bold text-[#0F172A]">
                    智慧運輸與路網決策
                  </div>
                  <p className="text-[13.5px] text-[#475569] leading-[1.75] mt-1">
                    [ 預留文字：大眾運輸排班規劃、航空與海運管理、交通大數據分析核心特色簡介 ]
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-2">
              <a
                href={OFFICIAL_LINKS.tcm}
                target="_blank"
                rel="noopener noreferrer"
                id="dept-tcm-website-btn"
                className="btn-signal w-full sm:w-auto"
              >
                <span>前往系所網站 ↗</span>
              </a>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
};
