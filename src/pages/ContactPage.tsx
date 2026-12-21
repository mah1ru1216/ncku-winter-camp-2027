import React from 'react';
import { SubpageHeader } from '../components/SubpageHeader';
import { FOOTER_INFO } from '../data/campData';

export const ContactPage: React.FC = () => {
  return (
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="09"
        englishTitle="CONTACT"
        title="聯絡我們"
        description="營隊籌備團隊聯絡管道、主辦與協辦系所連結，以及成功大學光復校區報到交通參考資訊。"
      />

      <div className="swiss-container py-12 sm:py-16 space-y-12 sm:space-y-16">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* 左欄：聯絡窗口與主辦協辦單位 */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#F4F6F9] border border-[#E2E8F0] rounded-[6px] divide-y divide-[#E2E8F0]">
              <div className="p-6">
                <div className="font-mono-tech text-[11px] font-semibold tracking-[0.08em] text-[#1D4ED8] uppercase mb-2">
                  CAMP COORDINATOR · 營隊聯絡負責人
                </div>
                <div className="text-[16px] font-bold text-[#0F172A]">
                  {FOOTER_INFO.contact.personPlaceholder}
                </div>
                <div className="text-[13px] text-[#64748B] mt-1">
                  服務時間：{FOOTER_INFO.contact.officeHoursPlaceholder}
                </div>
              </div>

              <div className="p-6 space-y-2.5">
                <div className="font-mono-tech text-[11px] tracking-[0.08em] text-[#64748B] uppercase">
                  DIRECT CHANNELS · 信箱與電話預留欄
                </div>
                <div className="font-mono-tech text-[13.5px] text-[#334155]">
                  EMAIL · {FOOTER_INFO.contact.emailPlaceholder}
                </div>
                <div className="font-mono-tech text-[13.5px] text-[#334155]">
                  PHONE · {FOOTER_INFO.contact.phonePlaceholder}
                </div>
              </div>

              <div className="p-6 space-y-3">
                <div className="font-mono-tech text-[11px] tracking-[0.08em] text-[#64748B] uppercase">
                  SOCIAL MEDIA · 官方社群連結預留欄
                </div>
                <div className="flex flex-wrap gap-6 text-[14px]">
                  {FOOTER_INFO.socialLinks.map((social) =>
                    social.url ? (
                      <a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-underline text-[14px]"
                      >
                        {social.label} ↗
                      </a>
                    ) : (
                      <span
                        key={social.label}
                        className="font-mono-tech text-[13px] text-[#475569] border-b border-[#CBD5E1] pb-0.5"
                      >
                        {social.label}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* 主辦與協辦系所清單 */}
            <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[6px] p-6 space-y-4">
              <div>
                <div className="font-mono-tech text-[11px] text-[#64748B] mb-1.5">主辦單位</div>
                <a
                  href={FOOTER_INFO.organizer.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-editorial text-[15px] font-medium"
                >
                  {FOOTER_INFO.organizer.name} ↗
                </a>
              </div>

              <div className="border-t border-[#E2E8F0] pt-4">
                <div className="font-mono-tech text-[11px] text-[#64748B] mb-2">協辦單位</div>
                <div className="flex flex-col items-start gap-2">
                  {FOOTER_INFO.coOrganizers.map((org) => (
                    <a
                      key={org.name}
                      href={org.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-editorial text-[15px] font-medium"
                    >
                      {org.name} ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 右欄：活動地點與校區地圖預留框 */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#F4F6F9] border border-[#E2E8F0] rounded-[6px] p-6">
              <div className="font-mono-tech text-[11px] font-semibold tracking-[0.08em] text-[#1D4ED8] uppercase mb-2">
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
                <span className="font-mono-tech text-[12px] sm:text-[13px] text-[#475569]">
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
