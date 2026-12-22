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
      {/* 1. 全新展覽封面式 Hero：頂部座標索引列 ＋ 12 欄雙翼展開（左純白海報排版 ／ 右冷灰畫廊縮圖膠捲） */}
      <section className="w-full bg-[#FFFFFF] border-b border-[#DCE3EE]">
        {/* 頂部座標索引列 */}
        <div className="border-b border-[#DCE3EE] bg-[#F7F8FA]">
          <div className="swiss-container py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-bold">
            <span className="tabular-digits tracking-[0.1em] text-[#1D4ED8] uppercase">
              {SITE_META.campCode}
            </span>
            <span className="tabular-digits text-[#5B677A] tracking-[0.04em]">
              2027.02.01 — 02.03 · 台南 · 成功大學
            </span>
          </div>
        </div>

        {/* 12 欄雙翼主展開 */}
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* 左翼 6/12：巨幅展覽海報排版 */}
            <div className="lg:col-span-6 py-12 sm:py-16 lg:py-20 lg:pr-12 lg:border-r lg:border-[#DCE3EE] flex flex-col justify-between">
              <div>
                <h1 className="type-display">
                  <span className="block">{SITE_META.titleLines[0]}</span>
                  <span className="block mt-1">{SITE_META.titleLines[1]}</span>
                </h1>

                <div aria-hidden="true" className="w-16 h-[4px] bg-[#0F296B] my-7" />

                <p className="text-[20px] sm:text-[23px] font-bold text-[#0B1220] tracking-[-0.015em] leading-snug">
                  {SITE_META.heroQuestion}
                </p>

                <p className="text-[15.5px] sm:text-[16.5px] text-[#334155] leading-[1.85] mt-3.5 max-w-[490px]">
                  {SITE_META.heroDescription}
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-[#DCE3EE] flex flex-wrap items-center gap-3.5">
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

            {/* 右翼 6/12：畫廊 4:3 相框＋縮圖膠捲索引條 */}
            <div className="lg:col-span-6 py-8 sm:py-12 lg:py-14 lg:pl-12 bg-[#FFFFFF] flex items-center">
              <HeroCarouselLightbox />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 關鍵資訊帳冊橫幅：深海軍藍 #0F296B 無縫接軌 Hero 底緣 */}
      <section aria-label="營隊關鍵資訊" className="w-full bg-[#0F296B] text-[#FFFFFF]">
        <div className="swiss-container px-0 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {KEY_FACTS.map((fact, idx) => {
              const mobileRightBorder = idx % 2 === 0 ? 'border-r border-white/20' : '';
              const mobileBottomBorder = idx < 2 ? 'border-b lg:border-b-0 border-white/20' : '';
              const desktopRightBorder = idx < 3 ? 'lg:border-r lg:border-white/20' : '';

              return (
                <div
                  key={fact.code}
                  className={`px-5 sm:px-6 py-5 sm:py-6 ${mobileRightBorder} ${mobileBottomBorder} ${desktopRightBorder}`}
                >
                  <div className="tabular-digits text-[11px] font-bold tracking-[0.06em] text-white/75 uppercase">
                    {fact.label}
                  </div>
                  <div className="tabular-digits text-[15.5px] sm:text-[17.5px] font-bold text-[#FFFFFF] mt-1.5 leading-snug">
                    {fact.value}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. 01 / EXPERIENCE — 左 3/12 黏滯敘事索引欄 ＋ 右 9/12 無縫細線建築 Bento */}
      <section id="experience" className="w-full bg-[#FFFFFF] border-b border-[#DCE3EE]">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* 左 3/12 黏滯章節側欄 */}
            <div className="lg:col-span-3 py-12 lg:py-20 lg:pr-8 lg:border-r lg:border-[#DCE3EE]">
              <div className="lg:sticky lg:top-24">
                <div className="tabular-digits text-[12px] font-black tracking-[0.1em] text-[#1D4ED8]">
                  01 / EXPERIENCE
                </div>
                <h2 className="type-section-title mt-3">
                  同一場遊戲，兩種學習視角
                </h2>
                <div aria-hidden="true" className="w-10 h-[3px] bg-[#0F296B] my-5" />
                <Link to="/experience" className="btn-underline text-[13.5px]">
                  <span>完整營隊內容</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            {/* 右 9/12 無縫細線建築 Bento（雙視角 ＋ 三日進程帳冊） */}
            <div className="lg:col-span-9 pb-14 lg:py-20 lg:pl-12">
              <div className="border border-[#DCE3EE] rounded-[4px] overflow-hidden bg-[#FFFFFF]">
                {/* 上層：高中生 vs 高中教師 雙軌帳冊 */}
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#DCE3EE]">
                  {PERSPECTIVES.map((item) => {
                    const isStudent = item.id === 'students';
                    return (
                      <article
                        key={item.id}
                        className={`p-6 sm:p-8 flex flex-col ${
                          isStudent ? 'bg-[#EFF6FF]/60' : 'bg-[#FFFFFF]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#DCE3EE]">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-[3px] text-[11.5px] font-bold tracking-[0.06em] ${
                              isStudent
                                ? 'bg-[#1D4ED8] text-[#FFFFFF]'
                                : 'bg-[#0F296B] text-[#FFFFFF]'
                            }`}
                          >
                            {isStudent ? '高中生視角' : '高中教師視角'}
                          </span>
                          <span className="tabular-digits text-[10.5px] font-bold text-[#5B677A]">
                            {isStudent ? 'TRACK A' : 'TRACK B'}
                          </span>
                        </div>
                        <h3 className="text-[20px] font-black text-[#0B1220] tracking-[-0.015em] mt-4">
                          {item.title}
                        </h3>
                        <p className="text-[15px] text-[#334155] leading-[1.85] mt-3">
                          {item.description}
                        </p>
                      </article>
                    );
                  })}
                </div>

                {/* 中間標題帶 */}
                <div className="px-6 sm:px-8 py-4 bg-[#F7F8FA] border-t border-b border-[#DCE3EE] flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-[16px] sm:text-[17px] font-black text-[#0B1220]">
                    三天的課程怎麼進行？
                  </h3>
                  <Link to="/program" className="btn-underline text-[13px]">
                    <span>對照三日時間表 ↗</span>
                  </Link>
                </div>

                {/* 下層：Day 01 / Day 02 / Day 03 三欄無縫時間軸帳冊 */}
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DCE3EE] bg-[#FFFFFF]">
                  {DAILY_OVERVIEW.map((row, idx) => {
                    const datePart = row.dateCode.split('·')[1]?.trim() ?? '';
                    return (
                      <article key={row.dateCode} className="p-6 flex flex-col">
                        <div className="flex items-baseline justify-between gap-2 mb-3">
                          <span className="tabular-digits text-[13px] font-black text-[#1D4ED8]">
                            DAY 0{idx + 1}
                          </span>
                          <span className="tabular-digits text-[11.5px] font-semibold text-[#5B677A]">
                            2027.{datePart}
                          </span>
                        </div>
                        <h4 className="text-[16.5px] font-bold text-[#0B1220] leading-snug">
                          {row.dayLabel}
                        </h4>
                        <p className="text-[14px] text-[#334155] leading-[1.8] mt-2.5">
                          {row.description}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 02 / PROGRAM — 左 3/12 黏滯側欄 ＋ 右 9/12 瑞士鐵道時刻表（底色 #F7F8FA） */}
      <section id="program" className="w-full bg-[#F7F8FA] border-b border-[#DCE3EE] scroll-mt-16">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-3 py-12 lg:py-20 lg:pr-8 lg:border-r lg:border-[#DCE3EE]">
              <div className="lg:sticky lg:top-24">
                <div className="tabular-digits text-[12px] font-black tracking-[0.1em] text-[#1D4ED8]">
                  02 / PROGRAM
                </div>
                <h2 className="type-section-title mt-3">
                  從決策遊戲到成果發表
                </h2>
                <p className="text-[14px] text-[#5B677A] leading-[1.75] mt-3.5">
                  點選日期查看詳細時間。講師與活動安排以正式公告為準。
                </p>
                <div className="mt-6">
                  <Link to="/program" className="btn-underline text-[13.5px]">
                    <span>獨立時間表檢視</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-9 pb-14 lg:py-20 lg:pl-12">
              <ScheduleAccordion expandAllByDefault={false} />
            </div>
          </div>
        </div>
      </section>

      {/* 5. 03 / SPEAKERS — 左 3/12 黏滯側欄 ＋ 右 9/12 專刊人像格線（底色 #FFFFFF） */}
      <section id="speakers" className="w-full bg-[#FFFFFF] border-b border-[#DCE3EE]">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-3 py-12 lg:py-20 lg:pr-8 lg:border-r lg:border-[#DCE3EE]">
              <div className="lg:sticky lg:top-24">
                <div className="tabular-digits text-[12px] font-black tracking-[0.1em] text-[#1D4ED8]">
                  03 / SPEAKERS
                </div>
                <h2 className="type-section-title mt-3">
                  認識五位主講者
                </h2>
                <div aria-hidden="true" className="w-10 h-[3px] bg-[#0F296B] my-5" />
                <Link
                  to="/speakers"
                  id="home-speakers-detail-link"
                  className="btn-underline text-[14px]"
                >
                  <span>查看主講者介紹</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-9 pb-14 lg:py-20 lg:pl-12">
              <div className="flex flex-wrap justify-center gap-5 items-stretch">
                {SPEAKERS.map((speaker, idx) => (
                  <div
                    key={speaker.id}
                    className="w-full sm:w-[calc(50%-0.625rem)] xl:w-[calc(33.333%-0.84rem)] flex"
                  >
                    <div className="w-full">
                      <SpeakerCard speaker={speaker} indexNumber={`0${idx + 1}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. 04 / REGISTRATION — 左 3/12 黏滯側欄 ＋ 右 9/12 一體化報名檔案（底色 #F7F8FA） */}
      <section id="registration" className="w-full bg-[#F7F8FA] border-b border-[#DCE3EE]">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-3 py-12 lg:py-20 lg:pr-8 lg:border-r lg:border-[#DCE3EE]">
              <div className="lg:sticky lg:top-24">
                <div className="tabular-digits text-[12px] font-black tracking-[0.1em] text-[#1D4ED8]">
                  {REGISTRATION_INFO.sectionCode}
                </div>
                <h2 className="type-section-title mt-3">
                  {REGISTRATION_INFO.heading}
                </h2>
                <p className="text-[14px] text-[#5B677A] leading-[1.8] mt-3.5">
                  {REGISTRATION_INFO.subtitle}
                </p>
              </div>
            </div>

            <div className="lg:col-span-9 pb-14 lg:py-20 lg:pl-12">
              <RegistrationShowcase
                showHeader={false}
                ctaButtonId="home-open-registration-form-btn"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. 05 / FAQ — 左 3/12 黏滯側欄 ＋ 右 9/12 細線展開帳冊（底色 #FFFFFF） */}
      <section id="faq" className="w-full bg-[#FFFFFF]">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-3 py-12 lg:py-20 lg:pr-8 lg:border-r lg:border-[#DCE3EE]">
              <div className="lg:sticky lg:top-24">
                <div className="tabular-digits text-[12px] font-black tracking-[0.1em] text-[#1D4ED8]">
                  05 / FAQ
                </div>
                <h2 className="type-section-title mt-3">
                  常見問題
                </h2>
                <p className="text-[14px] text-[#5B677A] leading-[1.8] mt-3.5">
                  其他問題歡迎透過
                  <a
                    href={FOOTER_INFO.contact.emailHref}
                    className="text-[#1D4ED8] hover:text-[#0F296B] underline underline-offset-4 mx-1 font-bold"
                  >
                    信箱
                  </a>
                  或
                  <a
                    href={FOOTER_INFO.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1D4ED8] hover:text-[#0F296B] underline underline-offset-4 mx-1 font-bold"
                  >
                    Instagram
                  </a>
                  聯繫。
                </p>
              </div>
            </div>

            <div className="lg:col-span-9 pb-14 lg:py-20 lg:pl-12">
              <div className="border-t border-[#0B1220] border-b border-b-[#DCE3EE] divide-y divide-[#DCE3EE]">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        id={`faq-toggle-${faq.id}`}
                        onClick={() => toggleFaq(faq.id)}
                        aria-expanded={isOpen}
                        className="w-full min-h-[64px] py-5 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer group"
                      >
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`tabular-digits text-[12px] font-black transition-colors ${
                              isOpen
                                ? 'text-[#1D4ED8]'
                                : 'text-[#94A3B8] group-hover:text-[#1D4ED8]'
                            }`}
                          >
                            {faq.code}
                          </span>
                          <span
                            className={`text-[16px] sm:text-[17.5px] font-bold transition-colors ${
                              isOpen
                                ? 'text-[#1D4ED8]'
                                : 'text-[#0B1220] group-hover:text-[#1D4ED8]'
                            }`}
                          >
                            {faq.question}
                          </span>
                        </div>
                        <span
                          className={`w-7 h-7 rounded-[4px] border flex items-center justify-center text-[14px] font-bold shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-[#1D4ED8] border-[#1D4ED8] text-[#FFFFFF]'
                              : 'bg-[#FFFFFF] border-[#CBD5E1] text-[#0B1220] group-hover:border-[#1D4ED8] group-hover:text-[#1D4ED8]'
                          }`}
                          aria-hidden="true"
                        >
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>

                      <div className="accordion-content" data-open={isOpen}>
                        <div className="accordion-inner">
                          <div className="pb-6 pl-0 sm:pl-10 pr-4 text-[15px] text-[#334155] leading-[1.85]">
                            <p>{faq.answer}</p>
                            {faq.internalLink && (
                              <div className="mt-3.5">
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
