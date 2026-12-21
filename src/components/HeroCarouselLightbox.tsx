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
    <div className="relative">
      {/* 固定 4:3 比例相框容器：淺冷灰底 #F1F5F9、8px 小圓角、已移除左下角傾斜日期標籤 */}
      <div className="relative w-full aspect-[4/3] rounded-[8px] border border-[#E2E8F0] bg-[#F1F5F9] overflow-hidden">
        {/* 點擊主圖區開啟大圖檢視燈箱 */}
        <button
          type="button"
          id="hero-photo-lightbox-trigger"
          onClick={() => setLightboxOpen(true)}
          aria-label={`檢視大圖：${currentSlide.caption}`}
          className="w-full h-full block text-left p-0 m-0 bg-transparent border-0 cursor-zoom-in group relative"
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
                  className={`w-full h-full object-cover ${
                    isCurrent
                      ? ' relative z-[1] opacity-100'
                      : 'absolute inset-0 z-0 opacity-0 pointer-events-none'
                  }`}
                />
              );
            })
          ) : (
            /* 未置入真實照片時之備援預留框：淺冷灰底 (#F1F5F9) + 1px 虛線框 (#94A3B8) + #475569 文字 */
            <div className="w-full h-full p-3.5 sm:p-5 flex flex-col bg-[#F1F5F9]">
              <div className="relative flex-1 rounded-[4px] border border-dashed border-[#94A3B8] group-hover:border-[#1D4ED8] transition-colors flex flex-col justify-between p-4 sm:p-6">
                <div className="flex items-center justify-between gap-2 text-[#64748B] font-mono-tech text-[11px]">
                  <span>ARCHIVE FRAME · RATIO 4:3</span>
                  <span>{currentSlide.indexLabel}</span>
                </div>

                <div className="my-auto py-4 text-center px-2">
                  <div className="font-mono-tech text-[12px] sm:text-[13px] text-[#475569] tracking-[0.02em] leading-relaxed">
                    [ 預留區：2026 去年活動照片 / 建議比例 4:3 / 支援輪播 ]
                  </div>
                  <div className="text-[12px] sm:text-[13px] text-[#475569] mt-2">
                    {currentSlide.caption}
                  </div>
                  <div className="inline-block mt-3 font-mono-tech text-[11px] text-[#475569] border-b border-[#CBD5E1] group-hover:text-[#1D4ED8] group-hover:border-[#1D4ED8] transition-colors pb-0.5">
                    CLICK TO INSPECT · 點擊開啟大圖預覽
                  </div>
                </div>

                <div className="flex items-center justify-between text-[#64748B] font-mono-tech text-[10px]">
                  <span>OBJECT-FIT: COVER</span>
                  <span className="invisible">CONTROLS</span>
                </div>
              </div>
            </div>
          )}
        </button>

        {/* 右下角俐落輪播控制列（實色純白 #FFFFFF + 1px #CBD5E1 邊框 + #0F172A 高對比文字） */}
        <div
          className="absolute bottom-3 right-3 z-10 inline-flex items-center bg-[#FFFFFF] border border-[#CBD5E1] rounded-[4px] shadow-[0_1px_3px_rgba(15,23,42,0.12)] overflow-hidden"
          aria-label="活動照片輪播控制項"
        >
          <button
            type="button"
            id="hero-carousel-prev"
            onClick={goPrev}
            aria-label="上一張活動照片"
            className="w-8 h-8 flex items-center justify-center text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors border-r border-[#CBD5E1] cursor-pointer font-mono-tech text-[13px]"
          >
            ←
          </button>
          <span className="px-2.5 font-mono-tech text-[11px] font-semibold text-[#0F172A] select-none">
            {currentSlide.indexLabel}
          </span>
          <button
            type="button"
            id="hero-carousel-next"
            onClick={goNext}
            aria-label="下一張活動照片"
            className="w-8 h-8 flex items-center justify-center text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] transition-colors border-l border-[#CBD5E1] cursor-pointer font-mono-tech text-[13px]"
          >
            →
          </button>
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
          className="fixed inset-0 z-[70] bg-[#0F172A]/60 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] overflow-hidden"
          >
            {/* 燈箱頂欄 */}
            <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono-tech text-[12px] text-[#1D4ED8] font-semibold shrink-0">
                  {currentSlide.indexLabel}
                </span>
                <span className="text-[13.5px] font-medium text-[#0F172A] truncate">
                  {currentSlide.caption}
                </span>
              </div>

              <button
                type="button"
                id="hero-lightbox-close"
                onClick={() => setLightboxOpen(false)}
                aria-label="關閉大圖檢視"
                className="w-8 h-8 shrink-0 rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] text-[#0F172A] hover:text-[#1D4ED8] flex items-center justify-center transition-colors cursor-pointer font-mono-tech text-[13px]"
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
                  <div className="font-mono-tech text-[13px] sm:text-[15px] text-[#475569]">
                    [ 預留區：2026 去年活動照片 / 建議比例 4:3 / 支援輪播 ]
                  </div>
                  <div className="text-[13px] sm:text-[14px] text-[#64748B] mt-2.5">
                    {currentSlide.caption}
                  </div>
                </div>
              )}
            </div>

            {/* 燈箱底欄切換控制 */}
            <div className="px-5 py-3 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`切換至第 ${idx + 1} 張`}
                    className={`h-2 rounded-[2px] transition-colors cursor-pointer ${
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
                  className="px-3 py-1.5 rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] text-[12px] font-mono-tech font-medium text-[#0F172A] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                >
                  ← PREV
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="px-3 py-1.5 rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] text-[12px] font-mono-tech font-medium text-[#0F172A] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                >
                  NEXT →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
