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
    <div className="w-full space-y-3">
      {/* 主展示相框：鎖定 4:3 比例、俐落建築邊框、左下角 -2 度深海軍藍日期貼標 */}
      <div className="relative pb-2">
        <div className="relative w-full aspect-[4/3] rounded-[4px] border border-[#CBD5E1] bg-[#E6ECF4] overflow-hidden group/frame">
          {/* 內側四角 L 型取景角標 */}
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
              <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center bg-[#E6ECF4]">
                <div className="text-[15px] font-bold text-[#0B1220]">
                  2026 去年活動照片預留區
                </div>
                <div className="tabular-digits text-[12px] text-[#475569] mt-2">
                  建議比例 4:3 · 支援多張輪播切換
                </div>
              </div>
            )}
          </button>

          {/* 右上角大圖放大提示膠囊 */}
          <span
            aria-hidden="true"
            className="pointer-events-none tabular-digits absolute top-3.5 right-3.5 z-20 px-2.5 py-1 rounded-[3px] bg-[#0B1220]/75 text-[#FFFFFF] text-[11px] font-bold tracking-[0.04em]"
          >
            {currentSlide.indexLabel} · 放大
          </span>
        </div>

        {/* 左下角略微傾斜（-2 度）實色深海軍藍日期貼標 */}
        <div
          aria-label="活動日期 2027.02.01 — 02.03"
          className="absolute -bottom-1 left-3 sm:left-4 z-30 -rotate-2 bg-[#0F296B] text-[#FFFFFF] border-2 border-[#FFFFFF] rounded-[4px] px-3.5 py-1.5 select-none pointer-events-none"
        >
          <span className="tabular-digits text-[12px] sm:text-[13px] font-bold tracking-[0.05em]">
            2027.02.01 — 02.03
          </span>
        </div>
      </div>

      {/* 下方建築縮圖膠捲索引條（3 張縮圖＋左右切換鍵，點選即時切換） */}
      <div className="grid grid-cols-12 gap-2 items-stretch">
        <button
          type="button"
          id="hero-carousel-prev"
          onClick={goPrev}
          aria-label="上一張活動照片"
          className="col-span-2 sm:col-span-1 min-h-[48px] rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] text-[#0B1220] hover:text-[#1D4ED8] flex items-center justify-center font-bold text-[16px] transition-colors cursor-pointer"
        >
          ‹
        </button>

        <div
          className="col-span-8 sm:col-span-10 grid grid-cols-3 gap-2"
          role="tablist"
          aria-label="選擇活動照片"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isCurrent = idx === activeIndex;
            const thumbSrc = resolveAssetUrl(slide.imageUrl);
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`切換至第 ${idx + 1} 張活動照片`}
                onClick={() => setActiveIndex(idx)}
                className={`relative h-[52px] sm:h-[58px] rounded-[4px] overflow-hidden border-2 transition-all cursor-pointer p-0 bg-[#E6ECF4] ${
                  isCurrent
                    ? 'border-[#1D4ED8] opacity-100'
                    : 'border-[#DCE3EE] opacity-65 hover:opacity-100 hover:border-[#94A3B8]'
                }`}
              >
                {thumbSrc ? (
                  <img
                    src={thumbSrc}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="tabular-digits text-[11px] font-bold text-[#475569]">
                    0{idx + 1}
                  </span>
                )}
                <span
                  className={`tabular-digits absolute bottom-1 right-1 px-1.5 py-0.5 rounded-[2px] text-[10px] font-bold leading-none ${
                    isCurrent
                      ? 'bg-[#1D4ED8] text-[#FFFFFF]'
                      : 'bg-[#0B1220]/70 text-[#FFFFFF]'
                  }`}
                >
                  0{idx + 1}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          id="hero-carousel-next"
          onClick={goNext}
          aria-label="下一張活動照片"
          className="col-span-2 sm:col-span-1 min-h-[48px] rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] text-[#0B1220] hover:text-[#1D4ED8] flex items-center justify-center font-bold text-[16px] transition-colors cursor-pointer"
        >
          ›
        </button>
      </div>

      {/* 點擊檢視大圖燈箱 */}
      {lightboxOpen && (
        <div
          id="hero-photo-lightbox-modal"
          role="dialog"
          aria-modal="true"
          aria-label="2026 去年活動照片大圖檢視"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[70] bg-[#0B1220]/70 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#FFFFFF] border border-[#DCE3EE] rounded-[6px] overflow-hidden"
          >
            <div className="px-5 py-3.5 bg-[#F7F8FA] border-b border-[#DCE3EE] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="tabular-digits text-[12px] text-[#1D4ED8] font-bold shrink-0">
                  {currentSlide.indexLabel}
                </span>
                <span className="text-[14px] font-bold text-[#0B1220] truncate">
                  {currentSlide.caption}
                </span>
              </div>

              <button
                type="button"
                id="hero-lightbox-close"
                onClick={() => setLightboxOpen(false)}
                aria-label="關閉大圖檢視"
                className="w-11 h-11 shrink-0 rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#0F296B] hover:bg-[#0F296B] text-[#0B1220] hover:text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer text-[14px] font-bold"
              >
                ✕
              </button>
            </div>

            <div className="w-full aspect-[4/3] bg-[#F1F4F8] flex items-center justify-center p-3 sm:p-6">
              {currentImageSrc ? (
                <img
                  src={currentImageSrc}
                  alt={currentSlide.caption}
                  className="w-full h-full object-contain rounded-[4px]"
                />
              ) : (
                <div className="w-full h-full rounded-[4px] border border-dashed border-[#94A3B8] flex flex-col items-center justify-center text-center p-6">
                  <div className="text-[15px] font-bold text-[#0B1220]">
                    2026 去年活動照片預留區
                  </div>
                </div>
              )}
            </div>

            <div className="px-5 py-3 bg-[#F7F8FA] border-t border-[#DCE3EE] flex items-center justify-between gap-4">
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
                        : 'w-2 bg-[#CBD5E1] hover:bg-[#5B677A]'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  className="min-h-[40px] px-3.5 rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] text-[12.5px] font-bold text-[#0B1220] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                >
                  ← 上一張
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="min-h-[40px] px-3.5 rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] text-[12.5px] font-bold text-[#0B1220] hover:text-[#1D4ED8] transition-colors cursor-pointer"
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
