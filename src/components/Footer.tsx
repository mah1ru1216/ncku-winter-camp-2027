import React from 'react';
import { FOOTER_INFO, SITE_META } from '../data/campData';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#F8FAFC] border-t border-[#E2E8F0] mt-16 sm:mt-24">
      <div className="swiss-container py-12 sm:py-16">
        {/* 上半部：左欄主辦單位 ／ 右欄協辦單位 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 pb-10 border-b border-[#E2E8F0]">
          <div>
            <div className="tabular-digits text-[11px] font-medium tracking-[0.08em] text-[#64748B] uppercase mb-3">
              ORGANIZER · 主辦單位
            </div>
            <a
              href={FOOTER_INFO.organizer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[15px] sm:text-[16px] font-semibold text-[#0F172A] border-b border-[#CBD5E1] hover:text-[#1D4ED8] hover:border-[#1D4ED8] pb-0.5 transition-colors no-underline"
            >
              <span>{FOOTER_INFO.organizer.name}</span>
              <span className="tabular-digits text-[13px]" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>

          <div>
            <div className="tabular-digits text-[11px] font-medium tracking-[0.08em] text-[#64748B] uppercase mb-3">
              CO-ORGANIZERS · 協辦單位
            </div>
            <div className="flex flex-col items-start gap-2.5">
              {FOOTER_INFO.coOrganizers.map((org) => (
                <a
                  key={org.name}
                  href={org.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[15px] sm:text-[16px] font-semibold text-[#0F172A] border-b border-[#CBD5E1] hover:text-[#1D4ED8] hover:border-[#1D4ED8] pb-0.5 transition-colors no-underline"
                >
                  <span>{org.name}</span>
                  <span className="tabular-digits text-[13px]" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 下半部：對稱雙欄聯絡管道（僅保留電子信箱與 Instagram）＋ 版權資訊 */}
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <div className="tabular-digits text-[11px] font-medium tracking-[0.08em] text-[#64748B] mb-2.5">
                EMAIL · 電子信箱
              </div>
              <a
                href={FOOTER_INFO.contact.emailHref}
                id="footer-email-link"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#0F172A] hover:text-[#1D4ED8] transition-colors no-underline group"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-[#475569] group-hover:text-[#1D4ED8] transition-colors"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span className="border-b border-[#CBD5E1] group-hover:border-[#1D4ED8] pb-0.5">
                  {FOOTER_INFO.contact.email}
                </span>
              </a>
            </div>

            <div>
              <div className="tabular-digits text-[11px] font-medium tracking-[0.08em] text-[#64748B] mb-2.5">
                INSTAGRAM · 官方社群
              </div>
              <a
                href={FOOTER_INFO.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-instagram-link"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#0F172A] hover:text-[#1D4ED8] transition-colors no-underline group"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-[#475569] group-hover:text-[#1D4ED8] transition-colors"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span className="border-b border-[#CBD5E1] group-hover:border-[#1D4ED8] pb-0.5">
                  {FOOTER_INFO.contact.instagramHandle} ↗
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:text-right pr-0 sm:pr-16 lg:pr-16">
            <div className="tabular-digits text-[11px] font-medium tracking-[0.06em] text-[#475569]">
              {SITE_META.campCode} · {SITE_META.title}
            </div>
            <div className="text-[12px] text-[#64748B] mt-1">
              {FOOTER_INFO.contact.address}
            </div>
            <div className="text-[12px] text-[#64748B] mt-1">
              © 2026–2027 國立成功大學管理學院 AI 運籌世代營籌備團隊
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
