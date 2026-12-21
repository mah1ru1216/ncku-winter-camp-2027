import React from 'react';
import { SubpageHeader } from '../components/SubpageHeader';
import { FOOTER_INFO } from '../data/campData';

export const ContactPage: React.FC = () => {
  return (
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="08"
        englishTitle="CONTACT"
        title="聯絡我們"
        description="營隊官方信箱與 Instagram 聯絡管道、主辦與協辦單位連結，以及成功大學光復校區報到交通參考資訊。"
      />

      <div className="swiss-container py-12 sm:py-16 space-y-12 sm:space-y-16">
        {/* 對稱平衡雙欄聯絡卡片（僅保留電子信箱與 Instagram，手機版上下堆疊） */}
        <section>
          <div className="tabular-digits text-[12px] font-medium tracking-[0.08em] text-[#64748B] mb-4">
            CONTACT CHANNELS · 官方聯絡管道
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 左卡：電子信箱 */}
            <a
              href={FOOTER_INFO.contact.emailHref}
              id="contact-email-card"
              className="group bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#1D4ED8] rounded-[8px] p-6 sm:p-8 flex items-start gap-4 transition-colors no-underline"
            >
              <div className="w-11 h-11 shrink-0 rounded-[6px] bg-[#EFF6FF] border border-[#DBEAFE] text-[#1D4ED8] flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#64748B] uppercase">
                  EMAIL · 電子信箱
                </div>
                <div className="text-[17px] sm:text-[19px] font-bold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors mt-1.5 break-all">
                  {FOOTER_INFO.contact.email}
                </div>
                <p className="text-[13.5px] text-[#475569] mt-2 leading-relaxed">
                  報名資格、課表安排或團體相關疑問，歡迎直接來信聯繫籌備團隊。
                </p>
              </div>
            </a>

            {/* 右卡：Instagram */}
            <a
              href={FOOTER_INFO.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="contact-instagram-card"
              className="group bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#1D4ED8] rounded-[8px] p-6 sm:p-8 flex items-start gap-4 transition-colors no-underline"
            >
              <div className="w-11 h-11 shrink-0 rounded-[6px] bg-[#EFF6FF] border border-[#DBEAFE] text-[#1D4ED8] flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#64748B] uppercase">
                  INSTAGRAM · 官方帳號
                </div>
                <div className="text-[17px] sm:text-[19px] font-bold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors mt-1.5 inline-flex items-center gap-1.5">
                  <span>{FOOTER_INFO.contact.instagramHandle}</span>
                  <span className="text-[15px]" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <p className="text-[13.5px] text-[#475569] mt-2 leading-relaxed">
                  追蹤官方 Instagram 掌握最新報名公告、課程預告與活動花絮。
                </p>
              </div>
            </a>
          </div>
        </section>

        {/* 主辦／協辦單位與活動地點交通資訊 */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-4 border-t border-[#E2E8F0]">
          {/* 左欄：主辦與協辦單位 */}
          <div className="lg:col-span-5">
            <div className="bg-[#F4F6F9] border border-[#E2E8F0] rounded-[6px] p-6 space-y-5 h-full">
              <div>
                <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#1D4ED8] mb-2">
                  ORGANIZER · 主辦單位
                </div>
                <a
                  href={FOOTER_INFO.organizer.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-editorial text-[15px] font-semibold"
                >
                  {FOOTER_INFO.organizer.name} ↗
                </a>
              </div>

              <div className="border-t border-[#E2E8F0] pt-5">
                <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#64748B] mb-2.5">
                  CO-ORGANIZERS · 協辦單位
                </div>
                <div className="flex flex-col items-start gap-2.5">
                  {FOOTER_INFO.coOrganizers.map((org) => (
                    <a
                      key={org.name}
                      href={org.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-editorial text-[15px] font-semibold"
                    >
                      {org.name} ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 右欄：活動地點與交通指引 */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[6px] p-6">
              <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase mb-2">
                VENUE &amp; ACCESS · 活動地點與交通指引
              </div>
              <h2 className="text-[19px] font-bold text-[#0F172A]">
                國立成功大學光復校區 · 管理學院
              </h2>
              <p className="text-[14px] text-[#334155] mt-2 leading-relaxed">
                地址：{FOOTER_INFO.contact.address}
              </p>

              <div className="mt-4 pt-4 border-t border-[#E2E8F0] space-y-2 text-[13.5px] text-[#334155] leading-[1.75]">
                <div>
                  <strong className="text-[#0F172A]">臺鐵抵達：</strong>
                  自臺南火車站（後站出口）出站後，沿大學路步行即可抵達成功大學光復校區校門口。
                </div>
                <div>
                  <strong className="text-[#0F172A]">報到提醒：</strong>
                  第三天（02.03 週三）08:00–08:30 於光復校區校門口報到；三日確切教室與集合動線依錄取後行前通知信為準。
                </div>
              </div>
            </div>

            {/* 16:9 校區地圖預留框 */}
            <div className="w-full aspect-[16/9] rounded-[8px] border border-[#E2E8F0] bg-[#F1F5F9] p-4">
              <div className="w-full h-full rounded-[4px] border border-dashed border-[#94A3B8] flex flex-col items-center justify-center text-center p-5">
                <span className="tabular-digits text-[12px] sm:text-[13px] text-[#475569]">
                  [ 預留區：成大光復校區與管理學院動線地圖 / 建議比例 16:9 ]
                </span>
                <span className="text-[12.5px] text-[#64748B] mt-2">
                  日後可置入校區平面圖檔或嵌入式地圖
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
