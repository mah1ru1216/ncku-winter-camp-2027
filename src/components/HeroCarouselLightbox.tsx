import React, { useCallback, useEffect, useState } from 'react';
import { HERO_SLIDES } from '../data/campData';
import { resolveAssetUrl } from '../utils/assetUrl';

export const HeroCarouselLightbox: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const total = HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[activeIndex];
  const currentImageSrc = resolveAssetUrl(currentSlide.imageUrl);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // 燈箱開啟時支援左右方向鍵切換與 Esc 關閉
  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (event.key === 'ArrowLeft') goPrev();
      if (event.key === 'ArrowRight') goNext();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, goPrev, goNext]);

  return (
    /* 外層預留右下錯位偏移與左下貼標空間（手機 6px、桌機 12px），絕不產生水平捲軸 */
    <div className="relative pr-[6px] pb-[14px] sm:pr-[12px] sm:pb-[18px]">
      <div className="relative w-full aspect-[4/3]">
        {/* 硬邊錯位幾何底層：純實色 #DBEAFE + 1px #93C5FD 細框，無模糊陰影 */}
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-[6px] translate-y-[6px] sm:translate-x-[12px] sm:translate-y-[12px] rounded-[8px] bg-[#DBEAFE] border border-[#93C5FD] pointer-events-none"
        />

        {/* 前景相框本體：#E6ECF4 冷石板灰底 + 1px solid #94A3B8 實線外框 + 8px 圓角 */}
        <div className="relative w-full h-full rounded-[8px] border border-[#94A3B8] bg-[#E6ECF4] overflow-hidden group/frame">
          {/* 內側四角 L 型細線取景角標（長 14px、寬 2px、#1D4ED8） */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 z-20 w-[14px] h-[14px] border-t-2 border-l-2 border-[#1D4ED8]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 z-20 w-[14px] h-[14px] border-t-2 border-r-2 border-[#1D4ED8]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 z-20 w-[14px] h-[14px] border-b-2 border-l-2 border-[#1D4ED8]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 z-20 w-[14px] h-[14px] border-b-2 border-r-2 border-[#1D4ED8]"
          />

          {/* 點擊主圖區開啟大圖檢視燈箱 */}
          <button
            type="button"
            id="hero-photo-lightbox-trigger"
            onClick={() => setLightboxOpen(true)}
            aria-label={`檢視大圖：${currentSlide.caption}`}
            className="w-full h-full block text-left p-0 m-0 bg-transparent border-0 cursor-zoom-in relative overflow-hidden"
          >
            {currentImageSrc ? (
              HERO_SLIDES.map((slide, idx) => {
                const slideSrc = resolveAssetUrl(slide.imageUrl);
                if (!slideSrc) return null;
                const isCurrent = idx === activeIndex;
                return (
                  <img
                    key={slide.id}
                    src={slideSrc}
                    alt={slide.caption}
                    loading="eager"
                    decoding="async"
                    className={`w-full h-full object-cover transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isCurrent
                        ? 'relative z-[1] opacity-100 group-hover/frame:scale-[1.015]'
                        : 'absolute inset-0 z-0 opacity-0 pointer-events-none'
                    }`}
                  />
                );
              })
            ) : (
              /* 未置入真實照片時之備援佔位區 */
              <div className="w-full h-full p-6 sm:p-8 flex flex-col items-center justify-center text-center bg-[#E6ECF4]">
                <div className="text-[15px] sm:text-[17px] font-bold text-[#0F172A]">
                  2026 去年活動照片預留區
                </div>
                <div className="tabular-digits text-[12px] sm:text-[13px] text-[#475569] mt-2">
                  建議比例 4:3 · 支援多張輪播切換
                </div>
              </div>
            )}
          </button>

          {/* 右下角極簡輪播控制列（避開左下角日期貼標，左右按鈕 >=36px 明確好點） */}
          <div
            className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1 px-2 py-1 rounded-[6px] bg-[#FFFFFF] border border-[#CBD5E1] shadow-[0_1px_3px_rgba(15,23,42,0.1)]"
            aria-label="活動照片輪播控制項"
          >
            <button
              type="button"
              id="hero-carousel-prev"
              onClick={goPrev}
              aria-label="上一張活動照片"
              className="w-8 h-8 rounded-[4px] flex items-center justify-center text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors cursor-pointer text-[15px] font-bold leading-none"
            >
              ‹
            </button>

            <div className="flex items-center gap-1.5 px-1" role="tablist" aria-label="切換照片">
              {HERO_SLIDES.map((slide, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`切換至第 ${idx + 1} 張活動照片`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      isCurrent
                        ? 'w-5 bg-[#1D4ED8]'
                        : 'w-2 bg-[#CBD5E1] hover:bg-[#64748B]'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              id="hero-carousel-next"
              onClick={goNext}
              aria-label="下一張活動照片"
              className="w-8 h-8 rounded-[4px] flex items-center justify-center text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors cursor-pointer text-[15px] font-bold leading-none"
            >
              ›
            </button>
          </div>
        </div>

        {/* 相框左下角略微傾斜（-2 度）實色深海軍藍日期貼標：2027.02.01 — 02.03（無光暈） */}
        <div
          aria-label="活動日期 2027.02.01 — 02.03"
          className="absolute -bottom-3 left-3 sm:left-4 z-30 -rotate-2 bg-[#1E3A8A] text-[#FFFFFF] border-2 border-[#FFFFFF] rounded-[6px] px-3.5 py-1.5 select-none pointer-events-none"
        >
          <span className="tabular-digits text-[12px] sm:text-[13px] font-bold tracking-[0.05em]">
            2027.02.01 — 02.03
          </span>
        </div>
      </div>

      {/* 點擊檢視大圖燈箱（純實色白底工程風，無毛玻璃、無發光陰影） */}
      {lightboxOpen && (
        <div
          id="hero-photo-lightbox-modal"
          role="dialog"
          aria-modal="true"
          aria-label="2026 去年活動照片大圖檢視"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[70] bg-[#0F172A]/65 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] overflow-hidden"
          >
            {/* 燈箱頂欄 */}
            <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="tabular-digits text-[12px] text-[#1D4ED8] font-bold shrink-0">
                  {currentSlide.indexLabel}
                </span>
                <span className="text-[13.5px] font-semibold text-[#0F172A] truncate">
                  {currentSlide.caption}
                </span>
              </div>

              <button
                type="button"
                id="hero-lightbox-close"
                onClick={() => setLightboxOpen(false)}
                aria-label="關閉大圖檢視"
                className="w-11 h-11 shrink-0 rounded-[6px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] text-[#0F172A] hover:text-[#1D4ED8] flex items-center justify-center transition-colors cursor-pointer text-[14px] font-bold"
              >
                ✕
              </button>
            </div>

            {/* 燈箱 4:3 主檢視區 */}
            <div className="w-full aspect-[4/3] bg-[#F1F5F9] flex items-center justify-center p-3 sm:p-6">
              {currentImageSrc ? (
                <img
                  src={currentImageSrc}
                  alt={currentSlide.caption}
                  className="w-full h-full object-contain rounded-[4px]"
                />
              ) : (
                <div className="w-full h-full rounded-[4px] border border-dashed border-[#94A3B8] flex flex-col items-center justify-center text-center p-6">
                  <div className="text-[15px] font-bold text-[#0F172A]">
                    2026 去年活動照片預留區
                  </div>
                  <div className="tabular-digits text-[13px] text-[#475569] mt-2">
                    建議比例 4:3 · 支援多張輪播切換
                  </div>
                </div>
              )}
            </div>

            {/* 燈箱底欄切換控制 */}
            <div className="px-5 py-3 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`切換至第 ${idx + 1} 張`}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-6 bg-[#1D4ED8]'
                        : 'w-2 bg-[#CBD5E1] hover:bg-[#64748B]'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  className="min-h-[40px] px-3.5 rounded-[6px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] text-[12.5px] font-bold text-[#0F172A] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                >
                  ← 上一張
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="min-h-[40px] px-3.5 rounded-[6px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] text-[12.5px] font-bold text-[#0F172A] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                >
                  下一張 →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
