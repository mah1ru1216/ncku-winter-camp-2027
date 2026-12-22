import React from 'react';
import { SubpageHeader } from '../components/SubpageHeader';
import { OFFICIAL_LINKS } from '../data/campData';
import { resolveAssetUrl } from '../utils/assetUrl';

export const DepartmentsPage: React.FC = () => {
  const iimPhotoSrc = resolveAssetUrl('images/dept-iim.png');
  const tcmPhotoSrc = resolveAssetUrl('images/dept-tcm.png');

  return (
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="06"
        englishTitle="NCKU IIM & TCM"
        title="成大工資管與交管"
        description="認識共同籌辦 2027 AI 運籌世代營的兩大國立成功大學管理學院系所：工業與資訊管理學系暨資訊管理研究所（主辦單位）與交通管理科學系（協辦單位）。"
      />

      <section className="w-full bg-[#FFFFFF]">
        <div className="swiss-container py-12 sm:py-16">
          {/* 50/50 零間隙建築雙系所檔案帳冊（中軸 1px 細線切分、底部按鈕切齊） */}
          <div className="grid grid-cols-1 lg:grid-cols-2 border border-[#DCE3EE] rounded-[4px] overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-[#DCE3EE] bg-[#FFFFFF]">
            {/* 左欄／上卡：主辦單位 — 成大工資管 */}
            <article className="flex flex-col bg-[#FFFFFF]">
              <div className="h-[4px] w-full bg-[#0F296B] shrink-0" aria-hidden="true" />

              <div className="px-6 sm:px-9 py-4 bg-[#F7F8FA] border-b border-[#DCE3EE] flex items-center justify-between gap-3">
                <span className="inline-flex items-center px-2.5 py-1 rounded-[2px] bg-[#0F296B] text-[12px] font-bold tracking-[0.06em] text-[#FFFFFF]">
                  主辦單位
                </span>
                <span className="tabular-digits text-[12px] font-bold tracking-[0.08em] text-[#5B677A]">
                  NCKU IIM
                </span>
              </div>

              <div className="p-6 sm:p-9 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="type-card-title text-[21px] sm:text-[24px] leading-snug">
                    <a
                      href={OFFICIAL_LINKS.iim}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0B1220] hover:text-[#1D4ED8] transition-colors no-underline inline-flex items-baseline gap-1.5"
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

                  {/* 4:3 系所館舍照片（寬幅拼圖以 object-contain 完整顯示不裁字） */}
                  <div className="mt-6 w-full aspect-[4/3] rounded-[4px] border border-[#DCE3EE] bg-[#FFFFFF] overflow-hidden flex items-center justify-center">
                    <img
                      src={iimPhotoSrc}
                      alt="國立成功大學工業與資訊管理學系暨資訊管理研究所系館"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* 系所特色說明 */}
                  <div className="mt-6 border-t border-b border-[#DCE3EE] divide-y divide-[#DCE3EE]">
                    <div className="py-4">
                      <div className="text-[14.5px] font-bold text-[#0B1220]">
                        工業管理與運籌決策
                      </div>
                      <p className="text-[14px] text-[#334155] leading-[1.82] mt-1.5">
                        用數學模型與模擬比較生產排程、資源分配及庫存策略，找出符合時間與成本限制的做法。
                      </p>
                    </div>
                    <div className="py-4">
                      <div className="text-[14.5px] font-bold text-[#0B1220]">
                        資訊管理與人工智慧
                      </div>
                      <p className="text-[14px] text-[#334155] leading-[1.82] mt-1.5">
                        透過程式設計、資料分析與資訊系統，把分散的訂單、庫存與銷售紀錄整理成決策依據。
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-2">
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
              </div>
            </article>

            {/* 右欄／下卡：協辦單位 — 成大交管 */}
            <article className="flex flex-col bg-[#FFFFFF]">
              <div className="h-[4px] w-full bg-[#1D4ED8] shrink-0" aria-hidden="true" />

              <div className="px-6 sm:px-9 py-4 bg-[#F7F8FA] border-b border-[#DCE3EE] flex items-center justify-between gap-3">
                <span className="inline-flex items-center px-2.5 py-1 rounded-[2px] bg-[#1D4ED8] text-[12px] font-bold tracking-[0.06em] text-[#FFFFFF]">
                  協辦單位
                </span>
                <span className="tabular-digits text-[12px] font-bold tracking-[0.08em] text-[#5B677A]">
                  NCKU TCM
                </span>
              </div>

              <div className="p-6 sm:p-9 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="type-card-title text-[21px] sm:text-[24px] leading-snug">
                    <a
                      href={OFFICIAL_LINKS.tcm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0B1220] hover:text-[#1D4ED8] transition-colors no-underline inline-flex items-baseline gap-1.5"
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

                  {/* 4:3 系所館舍照片 */}
                  <div className="mt-6 w-full aspect-[4/3] rounded-[4px] border border-[#DCE3EE] bg-[#F1F4F8] overflow-hidden">
                    <img
                      src={tcmPhotoSrc}
                      alt="國立成功大學交通管理科學系系館"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* 系所特色說明 */}
                  <div className="mt-6 border-t border-b border-[#DCE3EE] divide-y divide-[#DCE3EE]">
                    <div className="py-4">
                      <div className="text-[14.5px] font-bold text-[#0B1220]">
                        物流與供應鏈運籌
                      </div>
                      <p className="text-[14px] text-[#334155] leading-[1.82] mt-1.5">
                        在載重、時間與成本限制下安排配送路線。遇到臨時訂單時，思考如何重新配置車輛。
                      </p>
                    </div>
                    <div className="py-4">
                      <div className="text-[14.5px] font-bold text-[#0B1220]">
                        智慧運輸與路網決策
                      </div>
                      <p className="text-[14px] text-[#334155] leading-[1.82] mt-1.5">
                        分析旅次需求與轉乘行為，比較不同路線、班距與票價對乘客的影響。
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-2">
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
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};
