import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeroCarouselLightbox } from '../components/HeroCarouselLightbox';
import { ScheduleAccordion } from '../components/ScheduleAccordion';
import { SpeakerCard } from '../components/SpeakerCard';
import {
  DAILY_OVERVIEW,
  FAQ_ITEMS,
  KEY_FACTS,
  PERSPECTIVES,
  REGISTRATION_INFO,
  SITE_META,
  SPEAKERS,
} from '../data/campData';

export const HomePage: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const scrollToProgram = () => {
    const target = document.getElementById('program');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-[#FFFFFF]">
      {/* 1. Hero 主視覺區：純白畫布，桌機左右不對稱雙欄，手機上下堆疊 */}
      <section className="w-full bg-[#FFFFFF]">
        <div className="swiss-container pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* 左側：文案與主次行動按鈕 */}
            <div className="lg:col-span-5">
              <div className="font-mono-tech text-[12px] sm:text-[13px] font-semibold tracking-[0.08em] text-[#1D4ED8] uppercase">
                {SITE_META.campCode}
              </div>

              <h1 className="heading-editorial text-[44px] sm:text-[56px] xl:text-[64px] font-black leading-[1.08] mt-3.5">
                <span className="block">{SITE_META.titleLines[0]}</span>
                <span className="block mt-1">{SITE_META.titleLines[1]}</span>
              </h1>

              <p className="text-[20px] sm:text-[22px] font-bold text-[#334155] tracking-[-0.01em] leading-snug mt-6">
                {SITE_META.heroQuestion}
              </p>

              <p className="text-[15px] sm:text-[16px] text-[#334155] leading-[1.8] mt-3.5">
                {SITE_META.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  id="hero-explore-schedule-btn"
                  onClick={scrollToProgram}
                  className="btn-signal"
                >
                  <span>探索三日行程</span>
                  <span className="font-mono-tech" aria-hidden="true">
                    ↓
                  </span>
                </button>

                <Link
                  to="/registration"
                  id="hero-registration-method-link"
                  className="btn-underline"
                >
                  <span>報名方式</span>
                  <span className="font-mono-tech" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </div>
            </div>

            {/* 右側：去年活動照片輪播區（4:3 鎖定比例、3 張真實活動照片、無左下角傾斜日期標籤） */}
            <div className="lg:col-span-7">
              <HeroCarouselLightbox />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 關鍵資訊橫幅：滿版實色深海軍藍 #1E3A8A，純白文字 #FFFFFF，欄間細白線 rgba(255,255,255,0.22) */}
      <section aria-label="營隊關鍵資訊" className="w-full bg-[#1E3A8A] text-[#FFFFFF]">
        <div className="swiss-container px-0 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {KEY_FACTS.map((fact, idx) => {
              const mobileRightBorder = idx % 2 === 0 ? 'border-r border-white/[0.22]' : '';
              const mobileBottomBorder =
                idx < 2 ? 'border-b lg:border-b-0 border-white/[0.22]' : '';
              const desktopRightBorder = idx < 3 ? 'lg:border-r lg:border-white/[0.22]' : '';

              return (
                <div
                  key={fact.code}
                  className={`px-5 sm:px-6 py-5 sm:py-6 ${mobileRightBorder} ${mobileBottomBorder} ${desktopRightBorder}`}
                >
                  <div className="text-[12px] text-white/85 font-medium tracking-[0.02em]">
                    {fact.label}
                  </div>
                  <div className="text-[15px] sm:text-[17px] font-bold text-[#FFFFFF] mt-1.5 leading-snug font-sans">
                    {fact.value}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. 01 / EXPERIENCE — 同一場遊戲，兩種學習視角 */}
      <section id="experience" className="w-full bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="swiss-container py-16 sm:py-24">
          <div className="mb-10 sm:mb-12">
            <div className="font-mono-tech text-[12px] tracking-[0.08em] text-[#64748B]">
              <span className="text-[#1D4ED8] font-semibold">01</span> / EXPERIENCE
            </div>
            <h2 className="heading-editorial text-[26px] sm:text-[34px] font-bold mt-2.5 leading-tight">
              同一場遊戲，兩種學習視角
            </h2>
          </div>

          {/* 兩張並排視角卡片：高中生極淡冰藍底 #EFF6FF（1px #DBEAFE 邊框）、高中教師極淺冷灰底 #F4F6F9（1px #E2E8F0 邊框） */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PERSPECTIVES.map((item) => {
              const isStudent = item.id === 'students';
              return (
                <div
                  key={item.id}
                  className={`p-6 sm:p-9 rounded-[6px] ${
                    isStudent
                      ? 'bg-[#EFF6FF] border border-[#DBEAFE]'
                      : 'bg-[#F4F6F9] border border-[#E2E8F0]'
                  }`}
                >
                  <div
                    className={`font-mono-tech text-[11px] font-medium tracking-[0.08em] mb-2.5 ${
                      isStudent ? 'text-[#1D4ED8]' : 'text-[#64748B]'
                    }`}
                  >
                    {item.tag}
                  </div>
                  <h3 className="text-[19px] sm:text-[21px] font-bold text-[#0F172A] tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] text-[#334155] leading-[1.8] mt-3.5">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 下方接：三天的課程怎麼進行？（維持在白底上，以 1px #E2E8F0 上下細線分隔） */}
          <div className="mt-14 sm:mt-20">
            <h3 className="heading-editorial text-[20px] sm:text-[23px] font-bold mb-6">
              三天的課程怎麼進行？
            </h3>

            <div className="bg-[#FFFFFF] border-t border-b border-[#E2E8F0] divide-y divide-[#E2E8F0]">
              {DAILY_OVERVIEW.map((row) => (
                <div
                  key={row.dateCode}
                  className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
                >
                  <div className="md:col-span-4">
                    <div className="font-mono-tech text-[11px] tracking-[0.08em] text-[#64748B] mb-1">
                      {row.dateCode}
                    </div>
                    <div className="text-[17px] sm:text-[18px] font-bold text-[#0F172A]">
                      {row.dayLabel}
                    </div>
                  </div>
                  <div className="md:col-span-8 text-[15px] text-[#334155] leading-[1.8]">
                    {row.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 02 / PROGRAM — 從決策遊戲到成果發表（手風琴折疊課表） */}
      <section id="program" className="w-full bg-[#FFFFFF] border-b border-[#E2E8F0] scroll-mt-16">
        <div className="swiss-container py-16 sm:py-24">
          <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <div className="font-mono-tech text-[12px] tracking-[0.08em] text-[#64748B]">
                <span className="text-[#1D4ED8] font-semibold">02</span> / PROGRAM
              </div>
              <h2 className="heading-editorial text-[26px] sm:text-[34px] font-bold mt-2.5 leading-tight">
                從決策遊戲到成果發表
              </h2>
              <p className="text-[14px] text-[#64748B] mt-2">
                點選日期查看詳細時間。講師與活動安排以正式公告為準。
              </p>
            </div>

            <Link to="/program" className="btn-underline text-[14px] self-start sm:self-auto">
              <span>獨立時間表檢視</span>
              <span className="font-mono-tech" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>

          <ScheduleAccordion expandAllByDefault={false} />
        </div>
      </section>

      {/* 5. 03 / SPEAKERS — 認識五位主講者（桌機單排 5 欄等高網格，1:1 教授頭像） */}
      <section id="speakers" className="w-full bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="swiss-container py-16 sm:py-24">
          <div className="mb-10 sm:mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono-tech text-[12px] tracking-[0.08em] text-[#64748B]">
                <span className="text-[#1D4ED8] font-semibold">03</span> / SPEAKERS
              </div>
              <h2 className="heading-editorial text-[26px] sm:text-[34px] font-bold mt-2.5 leading-tight">
                認識五位主講者
              </h2>
            </div>

            <Link
              to="/speakers"
              id="home-speakers-detail-link"
              className="btn-underline text-[14px] sm:text-[15px]"
            >
              <span>查看主講者介紹</span>
              <span className="font-mono-tech" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {SPEAKERS.map((speaker, idx) => (
              <SpeakerCard
                key={speaker.id}
                speaker={speaker}
                indexNumber={`0${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. 04 / REGISTRATION — 報名資訊大區塊（實色深海軍藍 #1E3A8A 大圓角重點面板、純白文字、純白反轉按鈕） */}
      <section id="registration" className="w-full bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="swiss-container py-16 sm:py-24">
          <div className="bg-[#1E3A8A] text-[#FFFFFF] rounded-[12px] p-6 sm:p-10 lg:p-12">
            <div className="pb-8 border-b border-white/[0.22]">
              <div className="font-mono-tech text-[12px] tracking-[0.08em] text-white/80">
                <span className="text-[#FFFFFF] font-semibold">04</span> / REGISTRATION
              </div>
              <h2 className="text-[28px] sm:text-[36px] font-bold text-[#FFFFFF] tracking-[-0.02em] mt-2.5 leading-tight">
                {REGISTRATION_INFO.statusHeadline}
              </h2>
            </div>

            <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {/* 左欄：高中生 */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-3 mb-3">
                    <h3 className="text-[20px] sm:text-[22px] font-bold text-[#FFFFFF]">
                      {REGISTRATION_INFO.student.title}
                    </h3>
                    <span className="font-mono-tech text-[13px] text-[#EFF6FF] font-semibold">
                      {REGISTRATION_INFO.student.feeLabel}
                    </span>
                  </div>
                  <p className="text-[15px] text-white/90 leading-[1.8]">
                    {REGISTRATION_INFO.student.description}
                  </p>
                </div>

                <div className="mt-7">
                  {REGISTRATION_INFO.studentFormUrl ? (
                    <a
                      href={REGISTRATION_INFO.studentFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      id="home-open-registration-form-btn"
                      className="btn-navy-inverse"
                    >
                      <span>{REGISTRATION_INFO.student.ctaLabel}</span>
                    </a>
                  ) : (
                    <Link
                      to="/registration"
                      id="home-open-registration-form-btn"
                      className="btn-navy-inverse"
                    >
                      <span>{REGISTRATION_INFO.student.ctaLabel}</span>
                    </Link>
                  )}
                </div>
              </div>

              {/* 右欄：高中教師 */}
              <div className="md:border-l md:border-white/[0.22] md:pl-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-3 mb-3">
                    <h3 className="text-[20px] sm:text-[22px] font-bold text-[#FFFFFF]">
                      {REGISTRATION_INFO.teacher.title}
                    </h3>
                    <span className="font-mono-tech text-[13px] text-[#EFF6FF] font-semibold">
                      {REGISTRATION_INFO.teacher.feeLabel}
                    </span>
                  </div>
                  <p className="text-[15px] text-white/90 leading-[1.8]">
                    {REGISTRATION_INFO.teacher.description}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.22] font-mono-tech text-[12px] text-white/80">
                  TEACHER TRACK · 全程參與或單場次觀摩皆可（報名方式另行公布）
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 05 / FAQ — 常見問題（白底配 1px #E2E8F0 細線手風琴，展開中的問題標題變為 #1D4ED8） */}
      <section id="faq" className="w-full bg-[#FFFFFF]">
        <div className="swiss-container pt-16 pb-8 sm:pt-24 sm:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="font-mono-tech text-[12px] tracking-[0.08em] text-[#64748B]">
                <span className="text-[#1D4ED8] font-semibold">05</span> / FAQ
              </div>
              <h2 className="heading-editorial text-[26px] sm:text-[34px] font-bold mt-2.5 leading-tight">
                常見問題
              </h2>
              <p className="text-[14px] text-[#64748B] leading-relaxed mt-3">
                彙整報名前最常詢問的餐食、住宿與報到資訊。若有其他疑問，歡迎前往聯絡我們分頁查詢。
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-b border-[#E2E8F0] divide-y divide-[#E2E8F0]">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        id={`faq-toggle-${faq.id}`}
                        onClick={() => toggleFaq(faq.id)}
                        aria-expanded={isOpen}
                        className="w-full py-5 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer group"
                      >
                        <div className="flex items-baseline gap-3.5">
                          <span
                            className={`font-mono-tech text-[12px] transition-colors ${
                              isOpen
                                ? 'text-[#1D4ED8] font-semibold'
                                : 'text-[#64748B] group-hover:text-[#1D4ED8]'
                            }`}
                          >
                            {faq.code}
                          </span>
                          <span
                            className={`text-[16px] sm:text-[17px] font-semibold transition-colors ${
                              isOpen
                                ? 'text-[#1D4ED8]'
                                : 'text-[#0F172A] group-hover:text-[#1D4ED8]'
                            }`}
                          >
                            {faq.question}
                          </span>
                        </div>
                        <span
                          className={`font-mono-tech text-[16px] shrink-0 transition-colors ${
                            isOpen
                              ? 'text-[#1D4ED8]'
                              : 'text-[#64748B] group-hover:text-[#1D4ED8]'
                          }`}
                          aria-hidden="true"
                        >
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-6 pl-0 sm:pl-9 pr-4 text-[15px] text-[#334155] leading-[1.8]">
                          <p>{faq.answer}</p>
                          {faq.internalLink && (
                            <div className="mt-3">
                              <Link to={faq.internalLink.path} className="btn-underline text-[14px]">
                                {faq.internalLink.label}
                              </Link>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
