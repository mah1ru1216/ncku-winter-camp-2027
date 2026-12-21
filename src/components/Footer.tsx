import React from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_INFO, SITE_META } from '../data/campData';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#111315] border-t border-[#2E333B] mt-16 sm:mt-24">
      <div className="swiss-container py-12 sm:py-16">
        {/* 上半部：左欄主辦單位 ／ 右欄協辦單位 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 pb-10 border-b border-[#2E333B]">
          <div>
            <div className="font-mono-tech text-[11px] tracking-[0.08em] text-[#8B949E] uppercase mb-3">
              ORGANIZER · 主辦單位
            </div>
            <a
              href={FOOTER_INFO.organizer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[15px] sm:text-[16px] font-medium text-[#F4F6F8] border-b border-[#2E333B] hover:text-[#3B82F6] hover:border-[#3B82F6] pb-0.5 transition-colors no-underline"
            >
              <span>{FOOTER_INFO.organizer.name}</span>
              <span className="font-mono-tech text-[13px]" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>

          <div>
            <div className="font-mono-tech text-[11px] tracking-[0.08em] text-[#8B949E] uppercase mb-3">
              CO-ORGANIZERS · 協辦單位
            </div>
            <div className="flex flex-col items-start gap-2.5">
              {FOOTER_INFO.coOrganizers.map((org) => (
                <a
                  key={org.name}
                  href={org.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[15px] sm:text-[16px] font-medium text-[#F4F6F8] border-b border-[#2E333B] hover:text-[#3B82F6] hover:border-[#3B82F6] pb-0.5 transition-colors no-underline"
                >
                  <span>{org.name}</span>
                  <span className="font-mono-tech text-[13px]" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 下半部：預留 IG / FB 文字連結與負責人聯絡資訊欄位（不放文字版「回到頂端 ↑」） */}
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <div className="font-mono-tech text-[11px] tracking-[0.08em] text-[#8B949E] mb-2">
                CONTACT · 聯絡資訊預留欄
              </div>
              <div className="text-[13px] text-[#C9D1D9] space-y-1 leading-relaxed">
                <div>負責人：{FOOTER_INFO.contact.personPlaceholder}</div>
                <div className="font-mono-tech text-[12px] text-[#8B949E]">
                  信箱：{FOOTER_INFO.contact.emailPlaceholder}
                </div>
                <div className="font-mono-tech text-[12px] text-[#8B949E]">
                  電話：{FOOTER_INFO.contact.phonePlaceholder}
                </div>
              </div>
            </div>

            <div>
              <div className="font-mono-tech text-[11px] tracking-[0.08em] text-[#8B949E] mb-2">
                SOCIAL · 社群連結預留欄
              </div>
              <div className="flex flex-wrap items-center gap-5 text-[13px]">
                {FOOTER_INFO.socialLinks.map((social) =>
                  social.url ? (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-editorial font-mono-tech text-[12px]"
                    >
                      {social.label} ↗
                    </a>
                  ) : (
                    <Link
                      key={social.label}
                      to="/contact"
                      className="link-editorial font-mono-tech text-[12px] text-[#8B949E]"
                    >
                      {social.label} ↗
                    </Link>
                  )
                )}
              </div>
              <div className="text-[12px] text-[#8B949E] mt-3">
                {FOOTER_INFO.contact.address}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:text-right pr-0 sm:pr-16 lg:pr-16">
            <div className="font-mono-tech text-[11px] tracking-[0.06em] text-[#8B949E]">
              {SITE_META.campCode} · {SITE_META.title}
            </div>
            <div className="text-[12px] text-[#8B949E] mt-1">
              © 2026–2027 國立成功大學管理學院 AI 運籌世代營籌備團隊
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
