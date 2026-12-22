import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeroCarouselLightbox } from '../components/HeroCarouselLightbox';
import { RegistrationShowcase } from '../components/RegistrationShowcase';
import { ScheduleAccordion } from '../components/ScheduleAccordion';
import { SpeakerCard } from '../components/SpeakerCard';
import {
  DAILY_OVERVIEW,
  FAQ_ITEMS,
  FOOTER_INFO,
  KEY_FACTS,
  PERSPECTIVES,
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
      {/* 1. Hero 主視覺區：極淡冷灰白 #F8FAFC + 40px 工程座標方格底紋 */}
      <section className="relative w-full bg-[#F8FAFC] overflow-hidden border-b border-[#E2E8F0]">
        <div
          aria-hidden="true"
          className="hero-engineering-grid pointer-events-none absolute inset-0"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden lg:block absolute top-8 right-10 text-[#0F172A]/15 text-[18px] font-normal leading-none"
        >
          +
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden lg:block absolute bottom-10 right-10 text-[#0F172A]/15 text-[18px] font-normal leading-none"
        >
          +
        </div>

        <div className="relative z-10 swiss-container py-12 sm:py-16 lg:py-16 lg:min-h-[75vh] flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center px-3 py-1.5 bg-[#EFF6FF] border-l-[3px] border-[#1D4ED8] text-[#1D4ED8] text-[12px] sm:text-[13px] font-bold tracking-[0.08em] tabular-digits uppercase">
                {SITE_META.campCode}
              </div>

              <h1 className="type-display mt-5">
                <span className="block">{SITE_META.titleLines[0]}</span>
                <span className="block mt-1">{SITE_META.titleLines[1]}</span>
              </h1>

              <div aria-hidden="true" className="w-[48px] h-[3px] bg-[#1D4ED8] my-6" />

              <p className="text-[20px] sm:text-[22px] font-bold text-[#1E293B] tracking-[-0.01em] leading-snug">
                {SITE_META.heroQuestion}
              </p>

              <p className="text-[15px] sm:text-[16px] text-[#334155] leading-[1.85] mt-3.5 max-w-[460px]">
                {SITE_META.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  id="hero-explore-schedule-btn"
                  onClick={scrollToProgram}
                  className="btn-signal group"
                >
                  <span>探索三日行程</span>
                  <span
                    className="inline-block transition-transform duration-150 group-hover:translate-y-[2px]"
                    aria-hidden="true"
                  >
                    ↓
                  </span>
                </button>

                <Link
                  to="/registration"
                  id="hero-registration-method-link"
                  className="btn-secondary-outline"
                >
                  <span>報名方式</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeroCarouselLightbox />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 關鍵資訊橫幅：滿版實色深海軍藍 #1E3A8A */}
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
                  <div className="tabular-digits text-[15px] sm:text-[17px] font-bold text-[#FFFFFF] mt-1.5 leading-snug">
                    {fact.value}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. 01 / EXPERIENCE — 底色 #FFFFFF */}
      <section id="experience" className="w-full bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="swiss-container py-16 sm:py-24">
          <div className="mb-10 sm:mb-12">
            <div className="tabular-digits text-[12px] font-medium tracking-[0.08em] text-[#64748B]">
              <span className="text-[#1D4ED8] font-bold">01</span> / EXPERIENCE
            </div>
            <h2 className="heading-editorial text-[26px] sm:text-[34px] font-bold mt-2.5 leading-tight">
              同一場遊戲，兩種學習視角
            </h2>
          </div>

          {/* 雙軌視角卡片：#FFFFFF 底、1px #E2E8F0 邊框、8px 圓角、頂端 4px 實色重點條、1px 細線分隔內文 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {PERSPECTIVES.map((item) => {
              const isStudent = item.id === 'students';
              return (
                <article
                  key={item.id}
                  className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] overflow-hidden flex flex-col"
                >
                  <div
                    aria-hidden="true"
                    className={`h-[4px] w-full shrink-0 ${
                      isStudent ? 'bg-[#1D4ED8]' : 'bg-[#1E3A8A]'
                    }`}
                  />
                  <div className="p-6 sm:p-8 flex-1 flex flex-col">
                    <div className="pb-4 border-b border-[#E2E8F0]">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-[4px] text-[12px] font-bold tracking-[0.04em] ${
                          isStudent
                            ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                            : 'bg-[#F1F5F9] text-[#1E3A8A]'
                        }`}
                      >
                        {isStudent ? '高中生視角' : '高中教師視角'}
                      </span>
                      <h3 className="text-[20px] sm:text-[22px] font-bold text-[#0F172A] tracking-[-0.01em] mt-3">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-[15px] text-[#334155] leading-[1.85] pt-4">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 三天的課程怎麼進行？：升級為桌機 3 欄並排進程卡片（頂部水平細線串連 Day 01–03） */}
          <div className="mt-16 sm:mt-20">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <h3 className="heading-editorial text-[20px] sm:text-[24px] font-bold">
                三天的課程怎麼進行？
              </h3>
              <Link to="/program" className="btn-underline text-[14px]">
                <span>查看完整三日時間表</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="relative">
              {/* 桌機頂部水平串連細線 */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-[22px] left-8 right-8 h-[1px] bg-[#CBD5E1]"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                {DAILY_OVERVIEW.map((row, idx) => {
                  const dayNum = `Day 0${idx + 1}`;
                  const datePart = row.dateCode.split('·')[1]?.trim() ?? '';
                  return (
                    <article
                      key={row.dateCode}
                      className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-6 flex flex-col"
                    >
                      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
                        <span className="tabular-digits inline-flex items-center px-2.5 py-1 rounded-[4px] bg-[#EFF6FF] border border-[#DBEAFE] text-[#1D4ED8] text-[12px] font-bold tracking-[0.04em]">
                          {dayNum}
                        </span>
                        <span className="tabular-digits text-[12px] font-medium text-[#64748B]">
                          2027.{datePart}
                        </span>
                      </div>

                      <h4 className="text-[17px] sm:text-[18px] font-bold text-[#0F172A] mt-4 leading-snug">
                        {row.dayLabel}
                      </h4>
                      <p className="text-[14.5px] text-[#334155] leading-[1.8] mt-2.5 flex-1">
                        {row.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 02 / PROGRAM — 底色 #F8FAFC */}
      <section id="program" className="w-full bg-[#F8FAFC] border-b border-[#E2E8F0] scroll-mt-16">
        <div className="swiss-container py-16 sm:py-24">
          <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <div className="tabular-digits text-[12px] font-medium tracking-[0.08em] text-[#64748B]">
                <span className="text-[#1D4ED8] font-bold">02</span> / PROGRAM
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
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <ScheduleAccordion expandAllByDefault={false} />
        </div>
      </section>

      {/* 5. 03 / SPEAKERS — 底色 #FFFFFF，3 + 2 置中對稱卡片網格 */}
      <section id="speakers" className="w-full bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="swiss-container py-16 sm:py-24">
          <div className="mb-10 sm:mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="tabular-digits text-[12px] font-medium tracking-[0.08em] text-[#64748B]">
                <span className="text-[#1D4ED8] font-bold">03</span> / SPEAKERS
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
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* 3 + 2 置中對稱卡片網格（桌機每列最多 3 張、第二列 2 張置中；平板 2 欄；手機 1 欄） */}
          <div className="flex flex-wrap justify-center gap-6 items-stretch">
            {SPEAKERS.map((speaker, idx) => (
              <div
                key={speaker.id}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] flex"
              >
                <div className="w-full">
                  <SpeakerCard speaker={speaker} indexNumber={`0${idx + 1}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 04 / REGISTRATION — 底色 #F8FAFC，三層結構報名資訊與統一線上表單 */}
      <section id="registration" className="w-full bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="swiss-container py-16 sm:py-24">
          <RegistrationShowcase
            showHeader={true}
            ctaButtonId="home-open-registration-form-btn"
          />
        </div>
      </section>

      {/* 7. 05 / FAQ — 底色 #FFFFFF，編輯風不對稱雙欄（左 4/12、右 8/12） */}
      <section id="faq" className="w-full bg-[#FFFFFF]">
        <div className="swiss-container py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="tabular-digits text-[12px] font-medium tracking-[0.08em] text-[#64748B]">
                <span className="text-[#1D4ED8] font-bold">05</span> / FAQ
              </div>
              <h2 className="heading-editorial text-[26px] sm:text-[34px] font-bold mt-2.5 leading-tight">
                常見問題
              </h2>
              <p className="text-[14.5px] text-[#475569] leading-[1.8] mt-3">
                其他問題歡迎透過
                <a
                  href={FOOTER_INFO.contact.emailHref}
                  className="text-[#1D4ED8] hover:text-[#1E3A8A] underline underline-offset-4 mx-1 font-medium"
                >
                  信箱
                </a>
                或
                <a
                  href={FOOTER_INFO.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1D4ED8] hover:text-[#1E3A8A] underline underline-offset-4 mx-1 font-medium"
                >
                  Instagram
                </a>
                聯繫。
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
                        className="w-full min-h-[60px] py-5 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer group"
                      >
                        <div className="flex items-baseline gap-3.5">
                          <span
                            className={`tabular-digits text-[12px] transition-colors ${
                              isOpen
                                ? 'text-[#1D4ED8] font-bold'
                                : 'text-[#64748B] font-medium group-hover:text-[#1D4ED8]'
                            }`}
                          >
                            {faq.code}
                          </span>
                          <span
                            className={`text-[16px] sm:text-[17px] font-bold transition-colors ${
                              isOpen
                                ? 'text-[#1D4ED8]'
                                : 'text-[#0F172A] group-hover:text-[#1D4ED8]'
                            }`}
                          >
                            {faq.question}
                          </span>
                        </div>
                        <span
                          className={`text-[18px] font-bold shrink-0 transition-colors ${
                            isOpen
                              ? 'text-[#1D4ED8]'
                              : 'text-[#64748B] group-hover:text-[#1D4ED8]'
                          }`}
                          aria-hidden="true"
                        >
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>

                      <div className="accordion-content" data-open={isOpen}>
                        <div className="accordion-inner">
                          <div className="pb-6 pl-0 sm:pl-9 pr-4 text-[15px] text-[#334155] leading-[1.8]">
                            <p>{faq.answer}</p>
                            {faq.internalLink && (
                              <div className="mt-3">
                                <Link
                                  to={faq.internalLink.path}
                                  className="btn-underline text-[14px]"
                                >
                                  {faq.internalLink.label}
                                </Link>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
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
