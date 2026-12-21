import React from 'react';
import { SubpageHeader } from '../components/SubpageHeader';
import { FOOTER_INFO } from '../data/campData';

export const NckuIimPage: React.FC = () => {
  return (
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="06"
        englishTitle="NCKU IIM"
        title="成大工資管"
        description="主辦單位｜國立成功大學工業與資訊管理學系暨資訊管理研究所（Department of Industrial and Information Management）。"
      />

      <div className="swiss-container py-12 sm:py-16 space-y-12 sm:space-y-16">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* 左側：系所簡介與工管／資管雙軌定位預留版位 */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="font-mono-tech text-[11px] font-semibold tracking-[0.08em] text-[#1D4ED8] uppercase">
                ORGANIZER DEPARTMENT · 系所簡介架構
              </div>
              <h2 className="heading-editorial text-[24px] sm:text-[28px] font-bold mt-1.5">
                結合工業管理與資訊管理的系統決策訓練
              </h2>
              <p className="text-[15px] text-[#334155] leading-[1.85] mt-3.5">
                在本營隊中，學員與教師將透過運籌學建模、社群策略實驗與 AI 資訊管理實例，認識「工業管理」與「資訊管理」兩大領域如何相輔相成解決複雜系統問題。以下為系所特色與課程地圖預留區塊：
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 bg-[#F4F6F9] border border-[#E2E8F0] rounded-[6px] overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
              <div className="p-6">
                <div className="font-mono-tech text-[11px] font-semibold text-[#1D4ED8] mb-2">
                  PILLAR 01
                </div>
                <h3 className="text-[17px] font-bold text-[#0F172A]">工業管理與運籌決策</h3>
                <p className="text-[13.5px] text-[#475569] leading-[1.75] mt-2">
                  [ 預留文字：作業研究、生產與服務系統最佳化、品質管理與決策分析核心課程簡介 ]
                </p>
              </div>

              <div className="p-6">
                <div className="font-mono-tech text-[11px] font-semibold text-[#1D4ED8] mb-2">
                  PILLAR 02
                </div>
                <h3 className="text-[17px] font-bold text-[#0F172A]">資訊管理與人工智慧</h3>
                <p className="text-[13.5px] text-[#475569] leading-[1.75] mt-2">
                  [ 預留文字：資料科學、機器學習應用、企業資訊系統設計與數位決策核心課程簡介 ]
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={FOOTER_INFO.organizer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-signal"
              >
                <span>前往成大工資管系官方網站 ↗</span>
              </a>
            </div>
          </div>

          {/* 右側：4:3 鎖定比例系館／實驗室照片預留框 */}
          <div className="lg:col-span-5">
            <div className="w-full aspect-[4/3] rounded-[8px] border border-[#E2E8F0] bg-[#F1F5F9] p-4">
              <div className="w-full h-full rounded-[4px] border border-dashed border-[#94A3B8] flex flex-col items-center justify-center text-center p-5">
                <span className="font-mono-tech text-[12px] text-[#475569]">
                  [ 預留區：成大工資管系館／教學空間照片 / 比例 4:3 ]
                </span>
                <span className="text-[12.5px] text-[#64748B] mt-2">
                  鎖定 4:3 比例，替換照片不跑版
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 升學與學習資源預留表格 */}
        <section className="border-t border-[#E2E8F0] pt-10">
          <div className="font-mono-tech text-[11px] tracking-[0.08em] text-[#64748B] mb-2">
            CURRICULUM &amp; ADMISSIONS · 學習地圖與升學參考預留區
          </div>
          <div className="border border-[#E2E8F0] rounded-[6px] divide-y divide-[#E2E8F0] bg-[#F4F6F9]">
            <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-3 font-bold text-[#0F172A] text-[15px]">
                大學部修課方向
              </div>
              <div className="md:col-span-9 text-[14px] text-[#475569]">
                [ 預留欄位：大一至大四核心必修與跨領域選修架構說明 ]
              </div>
            </div>
            <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-3 font-bold text-[#0F172A] text-[15px]">
                高中生探索建議
              </div>
              <div className="md:col-span-9 text-[14px] text-[#475569]">
                [ 預留欄位：適合對數理邏輯、程式設計、系統流程改善有興趣的學生修習準備方向 ]
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
