import React from 'react';
import { SubpageHeader } from '../components/SubpageHeader';
import { FOOTER_INFO } from '../data/campData';

export const NckuTcmPage: React.FC = () => {
  const tcmUrl = FOOTER_INFO.coOrganizers[0]?.url || 'https://www.tcm.ncku.edu.tw/';

  return (
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="07"
        englishTitle="NCKU TCM"
        title="成大交管"
        description="協辦單位｜國立成功大學交通管理科學系（Department of Transportation and Communication Management Science）。"
      />

      <div className="swiss-container py-12 sm:py-16 space-y-12 sm:space-y-16">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* 左側：系所簡介與領域預留版位 */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="font-mono-tech text-[11px] font-semibold tracking-[0.08em] text-[#1D4ED8] uppercase">
                CO-ORGANIZER DEPARTMENT · 系所簡介架構
              </div>
              <h2 className="heading-editorial text-[24px] sm:text-[28px] font-bold mt-1.5">
                從運輸網路、物流供應鏈到智慧移動決策
              </h2>
              <p className="text-[15px] text-[#334155] leading-[1.85] mt-3.5">
                交通管理科學系結合作業研究、資料分析與運輸系統管理，涵蓋陸海空運輸規劃、電信網路與全球供應鏈物流。營隊第二天的「供應鏈介紹：啤酒遊戲」即展現物流資訊延遲與庫存決策的核心課題。以下為系所介紹預留區塊：
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 bg-[#F4F6F9] border border-[#E2E8F0] rounded-[6px] overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
              <div className="p-6">
                <div className="font-mono-tech text-[11px] font-semibold text-[#1D4ED8] mb-2">
                  DOMAIN 01
                </div>
                <h3 className="text-[17px] font-bold text-[#0F172A]">物流與供應鏈運籌</h3>
                <p className="text-[13.5px] text-[#475569] leading-[1.75] mt-2">
                  [ 預留文字：全球運籌管理、倉儲配送最佳化與供應鏈韌性分析課程簡介 ]
                </p>
              </div>

              <div className="p-6">
                <div className="font-mono-tech text-[11px] font-semibold text-[#1D4ED8] mb-2">
                  DOMAIN 02
                </div>
                <h3 className="text-[17px] font-bold text-[#0F172A]">智慧運輸與路網決策</h3>
                <p className="text-[13.5px] text-[#475569] leading-[1.75] mt-2">
                  [ 預留文字：大眾運輸排班規劃、航空與海運管理、交通大數據分析課程簡介 ]
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={tcmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-signal"
              >
                <span>前往成大交管系官方網站 ↗</span>
              </a>
            </div>
          </div>

          {/* 右側：4:3 鎖定比例照片預留框 */}
          <div className="lg:col-span-5">
            <div className="w-full aspect-[4/3] rounded-[8px] border border-[#E2E8F0] bg-[#F1F5F9] p-4">
              <div className="w-full h-full rounded-[4px] border border-dashed border-[#94A3B8] flex flex-col items-center justify-center text-center p-5">
                <span className="font-mono-tech text-[12px] text-[#475569]">
                  [ 預留區：成大交管系館／課程活動照片 / 比例 4:3 ]
                </span>
                <span className="text-[12.5px] text-[#64748B] mt-2">
                  鎖定 4:3 比例，替換照片不跑版
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 系所學習資源預留表格 */}
        <section className="border-t border-[#E2E8F0] pt-10">
          <div className="font-mono-tech text-[11px] tracking-[0.08em] text-[#64748B] mb-2">
            CURRICULUM &amp; CAREERS · 專業領域與未來發展預留區
          </div>
          <div className="border border-[#E2E8F0] rounded-[6px] divide-y divide-[#E2E8F0] bg-[#F4F6F9]">
            <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-3 font-bold text-[#0F172A] text-[15px]">
                專業學群結構
              </div>
              <div className="md:col-span-9 text-[14px] text-[#475569]">
                [ 預留欄位：旅客運輸、物流管理、電信管理與運輸科技核心課程群組說明 ]
              </div>
            </div>
            <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-3 font-bold text-[#0F172A] text-[15px]">
                畢業發展方向
              </div>
              <div className="md:col-span-9 text-[14px] text-[#475569]">
                [ 預留欄位：科技製造業供應鏈管理、航空海運產業、智慧交通顧問與研究進修方向 ]
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
