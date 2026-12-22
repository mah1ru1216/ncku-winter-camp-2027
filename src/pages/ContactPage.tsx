import React, { useEffect, useState } from 'react';
import { SubpageHeader } from '../components/SubpageHeader';
import { FOOTER_INFO } from '../data/campData';
import { resolveAssetUrl } from '../utils/assetUrl';

export const ContactPage: React.FC = () => {
  const [mapLightboxOpen, setMapLightboxOpen] = useState(false);
  const campusMapSrc = resolveAssetUrl('images/campus-map.png');

  // Esc 鍵關閉地圖放大燈箱 + 開啟期間鎖定背景捲動
  useEffect(() => {
    if (!mapLightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMapLightboxOpen(false);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mapLightboxOpen]);

  return (
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="08"
        englishTitle="CONTACT"
        title="聯絡我們"
        description="營隊官方信箱與 Instagram 聯絡管道、主辦與協辦單位連結，以及國立成功大學光復校區與管理學院動線地圖。"
      />

      <section className="w-full bg-[#FFFFFF]">
        <div className="swiss-container">
          {/* 4/12 左側緊湊建築名錄 + 8/12 右側大尺度矩形動線地圖（中軸 1px 細線切分） */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* 左欄（4/12）：聯絡資訊（僅信箱與 IG，無過大圓框）、交通與主協辦 */}
            <div className="lg:col-span-4 py-12 lg:py-16 lg:pr-8 lg:border-r lg:border-[#DCE3EE] space-y-6">
              {/* 官方聯絡管道（44px 俐落方圓角圖示框，無巨大圓框） */}
              <div className="bg-[#FFFFFF] border border-[#DCE3EE] rounded-[4px] overflow-hidden divide-y divide-[#DCE3EE]">
                <div className="px-5 py-3 bg-[#F7F8FA]">
                  <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                    CONTACT CHANNELS · 官方聯絡管道
                  </div>
                </div>

                {/* 電子信箱 */}
                <a
                  href={FOOTER_INFO.contact.emailHref}
                  id="contact-email-card"
                  className="group p-5 flex items-center gap-4 hover:bg-[#F7F8FA] transition-colors no-underline"
                >
                  <div className="w-11 h-11 shrink-0 rounded-[4px] bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] flex items-center justify-center">
                    <svg
                      width="18"
                      height="18"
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
                    <div className="tabular-digits text-[11px] font-bold tracking-[0.06em] text-[#5B677A]">
                      電子信箱
                    </div>
                    <div className="text-[15px] font-bold text-[#0B1220] group-hover:text-[#1D4ED8] transition-colors mt-0.5 break-all">
                      {FOOTER_INFO.contact.email}
                    </div>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href={FOOTER_INFO.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-instagram-card"
                  className="group p-5 flex items-center gap-4 hover:bg-[#F7F8FA] transition-colors no-underline"
                >
                  <div className="w-11 h-11 shrink-0 rounded-[4px] bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] flex items-center justify-center">
                    <svg
                      width="18"
                      height="18"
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
                    <div className="tabular-digits text-[11px] font-bold tracking-[0.06em] text-[#5B677A]">
                      Instagram
                    </div>
                    <div className="text-[15px] font-bold text-[#0B1220] group-hover:text-[#1D4ED8] transition-colors mt-0.5 inline-flex items-center gap-1">
                      <span>{FOOTER_INFO.contact.instagramHandle}</span>
                      <span className="text-[14px]" aria-hidden="true">
                        ↗
                      </span>
                    </div>
                  </div>
                </a>
              </div>

              {/* 活動地點與報到交通資訊 */}
              <div className="bg-[#FFFFFF] border border-[#DCE3EE] rounded-[4px] p-5">
                <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase mb-2">
                  VENUE &amp; ACCESS · 活動地點與交通
                </div>
                <h2 className="text-[17px] font-bold text-[#0B1220]">
                  國立成功大學光復校區 · 管理學院
                </h2>
                <p className="text-[13.5px] text-[#334155] mt-1.5 leading-relaxed">
                  {FOOTER_INFO.contact.address}
                </p>

                <div className="mt-4 pt-4 border-t border-[#DCE3EE] space-y-2.5 text-[13.5px] text-[#334155] leading-[1.78]">
                  <div>
                    <strong className="text-[#0B1220]">臺鐵抵達：</strong>
                    自臺南火車站（後站出口）出站後，沿大學路步行即可抵達光復校區校門口。
                  </div>
                  <div>
                    <strong className="text-[#0B1220]">報到提醒：</strong>
                    第三天（02.03 週三）08:00–08:30 於光復校區校門口報到；確切教室依錄取後行前通知信為準。
                  </div>
                </div>
              </div>

              {/* 主辦與協辦單位 */}
              <div className="bg-[#F7F8FA] border border-[#DCE3EE] rounded-[4px] p-5 space-y-4">
                <div>
                  <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#5B677A] mb-1.5">
                    主辦單位
                  </div>
                  <a
                    href={FOOTER_INFO.organizer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-editorial text-[14px] font-semibold"
                  >
                    {FOOTER_INFO.organizer.name} ↗
                  </a>
                </div>

                <div className="border-t border-[#DCE3EE] pt-4">
                  <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#5B677A] mb-2">
                    協辦單位
                  </div>
                  <div className="flex flex-col items-start gap-2">
                    {FOOTER_INFO.coOrganizers.map((org) => (
                      <a
                        key={org.name}
                        href={org.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-editorial text-[14px] font-semibold"
                      >
                        {org.name} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 右欄（8/12）：成大光復校區與管理學院動線地圖（矩形相框 4:3、object-contain、點擊放大燈箱） */}
            <div className="lg:col-span-8 pb-16 lg:py-16 lg:pl-10">
              <div className="bg-[#FFFFFF] border border-[#DCE3EE] rounded-[4px] overflow-hidden">
                <div className="px-5 sm:px-6 py-4 bg-[#F7F8FA] border-b border-[#DCE3EE] flex items-center justify-between gap-3">
                  <div>
                    <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                      CAMPUS MAP · 校區動線地圖
                    </div>
                    <h2 className="text-[16.5px] font-bold text-[#0B1220] mt-0.5">
                      成大光復校區與管理學院動線地圖
                    </h2>
                  </div>

                  <button
                    type="button"
                    id="contact-map-zoom-btn"
                    onClick={() => setMapLightboxOpen(true)}
                    className="shrink-0 min-h-[44px] px-4 rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] text-[13px] font-bold text-[#0B1220] transition-colors cursor-pointer"
                  >
                    放大檢視 ↗
                  </button>
                </div>

                {/* 鎖定 4:3 矩形容器 + object-contain 完整顯示地圖不裁邊 */}
                <button
                  type="button"
                  id="contact-map-trigger"
                  onClick={() => setMapLightboxOpen(true)}
                  aria-label="點擊放大檢視成大光復校區與管理學院動線地圖"
                  className="w-full aspect-[4/3] block p-3 sm:p-5 bg-[#FFFFFF] border-0 cursor-zoom-in group"
                >
                  <img
                    src={campusMapSrc}
                    alt="國立成功大學光復校區與管理學院動線地圖"
                    className="w-full h-full object-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
                  />
                </button>

                <div className="px-5 sm:px-6 py-3.5 bg-[#F7F8FA] border-t border-[#DCE3EE] flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#5B677A]">
                  <span>紅圈標示處為光復校區「管理學院」所在位置</span>
                  <span className="tabular-digits text-[#334155] font-medium">
                    點擊圖片可放大檢視細節
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 地圖點擊放大檢視燈箱（Lightbox） */}
      {mapLightboxOpen && (
        <div
          id="contact-map-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="成大光復校區與管理學院動線地圖大圖檢視"
          onClick={() => setMapLightboxOpen(false)}
          className="fixed inset-0 z-[70] bg-[#0B1220]/70 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#FFFFFF] border border-[#DCE3EE] rounded-[4px] overflow-hidden flex flex-col max-h-[92vh]"
          >
            <div className="px-5 py-3.5 bg-[#F7F8FA] border-b border-[#DCE3EE] flex items-center justify-between gap-4 shrink-0">
              <span className="text-[14.5px] font-bold text-[#0B1220]">
                成大光復校區與管理學院動線地圖
              </span>
              <button
                type="button"
                id="contact-map-lightbox-close"
                onClick={() => setMapLightboxOpen(false)}
                aria-label="關閉地圖大圖檢視"
                className="w-11 h-11 rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] text-[#0B1220] hover:text-[#1D4ED8] flex items-center justify-center transition-colors cursor-pointer font-bold text-[14px]"
              >
                ✕
              </button>
            </div>

            <div className="p-4 sm:p-6 bg-[#FFFFFF] overflow-auto flex items-center justify-center">
              <img
                src={campusMapSrc}
                alt="國立成功大學光復校區與管理學院動線地圖（放大檢視）"
                className="w-full max-h-[78vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
