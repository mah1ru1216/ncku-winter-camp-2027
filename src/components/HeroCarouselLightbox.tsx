import React, { useCallback, useEffect, useState } from 'react';
import { HERO_SLIDES, SITE_META } from '../data/campData';

export const HeroCarouselLightbox: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const total = HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[activeIndex];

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
    <div className="relative pb-3">
      {/* 固定 4:3 比例相框容器：1px 實線外框、8px 小圓角 */}
      <div className="relative w-full aspect-[4/3] rounded-[8px] border border-[#2E333B] bg-[#1A1D21] overflow-hidden">
        {/* 點擊主圖區開啟大圖檢視燈箱 */}
        <button
          type="button"
          id="hero-photo-lightbox-trigger"
          onClick={() => setLightboxOpen(true)}
          aria-label={`檢視大圖：${currentSlide.caption}`}
          className="w-full h-full block text-left p-0 m-0 bg-transparent border-0 cursor-zoom-in group"
        >
          {currentSlide.imageUrl ? (
            <img
              src={currentSlide.imageUrl}
              alt={currentSlide.caption}
              className="w-full h-full object-cover"
            />
          ) : (
            /* 未置入真實照片前：素雅深灰底 (#1A1D21) + 細虛線框標示用途與比例 */
            <div className="w-full h-full p-3.5 sm:p-5 flex flex-col">
              <div className="relative flex-1 rounded-[4px] border border-dashed border-[#3E4550] group-hover:border-[#8B949E] transition-colors flex flex-col justify-between p-4 sm:p-6">
                {/* 頂部工程標記列 */}
                <div className="flex items-center justify-between gap-2 text-[#8B949E] font-mono-tech text-[11px]">
                  <span>ARCHIVE FRAME · RATIO 4:3</span>
                  <span>{currentSlide.indexLabel}</span>
                </div>

                {/* 中央指定預留文案 */}
                <div className="my-auto py-4 text-center px-2">
                  <div className="font-mono-tech text-[12px] sm:text-[13px] text-[#C9D1D9] tracking-[0.02em] leading-relaxed">
                    [ 預留區：2026 去年活動照片 / 建議比例 4:3 / 支援輪播 ]
                  </div>
                  <div className="text-[12px] sm:text-[13px] text-[#8B949E] mt-2">
                    {currentSlide.caption}
                  </div>
                  <div className="inline-block mt-3 font-mono-tech text-[11px] text-[#8B949E] border-b border-[#2E333B] group-hover:text-[#F4F6F8] group-hover:border-[#3B82F6] transition-colors pb-0.5">
                    CLICK TO INSPECT · 點擊開啟大圖預覽
                  </div>
                </div>

                {/* 底部佔位比例尺刻度（避免與左下角貼標與右下角輪播鈕重疊） */}
                <div className="flex items-center justify-between text-[#8B949E]/70 font-mono-tech text-[10px]">
                  <span className="invisible sm:visible">OBJECT-FIT: COVER</span>
                  <span className="invisible">CONTROLS</span>
                </div>
              </div>
            </div>
          )}
        </button>

        {/* 右下角俐落輪播控制列（實色 #111315 + 1px 細線邊框） */}
        <div
          className="absolute bottom-3 right-3 z-10 inline-flex items-center bg-[#111315] border border-[#2E333B] rounded-[4px] overflow-hidden"
          aria-label="活動照片輪播控制項"
        >
          <button
            type="button"
            id="hero-carousel-prev"
            onClick={goPrev}
            aria-label="上一張活動照片"
            className="w-8 h-8 flex items-center justify-center text-[#C9D1D9] hover:bg-[#1A1D21] hover:text-[#F4F6F8] transition-colors border-r border-[#2E333B] cursor-pointer font-mono-tech text-[13px]"
          >
            ←
          </button>
          <span className="px-2.5 font-mono-tech text-[11px] text-[#C9D1D9] select-none">
            {currentSlide.indexLabel}
          </span>
          <button
            type="button"
            id="hero-carousel-next"
            onClick={goNext}
            aria-label="下一張活動照片"
            className="w-8 h-8 flex items-center justify-center text-[#C9D1D9] hover:bg-[#1A1D21] hover:text-[#F4F6F8] transition-colors border-l border-[#2E333B] cursor-pointer font-mono-tech text-[13px]"
          >
            →
          </button>
        </div>
      </div>

      {/* 相框左下角壓疊略微傾斜（-2 度）實色工程藍日期貼標（俐落無光暈） */}
      <div
        className="absolute bottom-0 left-3 sm:-left-2.5 z-20 -rotate-2 bg-[#2563EB] text-[#F4F6F8] border border-[#111315] rounded-[4px] px-3.5 py-1.5 select-none"
        aria-label={`活動日期 ${SITE_META.dateBadge}`}
      >
        <span className="font-mono-tech text-[12px] sm:text-[13px] font-semibold tracking-[0.04em]">
          {SITE_META.dateBadge}
        </span>
      </div>

      {/* 點擊檢視大圖燈箱（純實色深炭灰，無毛玻璃、無發光陰影） */}
      {lightboxOpen && (
        <div
          id="hero-photo-lightbox-modal"
          role="dialog"
          aria-modal="true"
          aria-label="2026 去年活動照片大圖檢視"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[70] bg-black/85 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#111315] border border-[#2E333B] rounded-[8px] overflow-hidden"
          >
            {/* 燈箱頂欄 */}
            <div className="px-5 py-3.5 bg-[#1A1D21] border-b border-[#2E333B] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-[12px] text-[#3B82F6] font-semibold">
                  {currentSlide.indexLabel}
                </span>
                <span className="text-[13px] text-[#C9D1D9] truncate">
                  {currentSlide.caption}
                </span>
              </div>

              <button
                type="button"
                id="hero-lightbox-close"
                onClick={() => setLightboxOpen(false)}
                aria-label="關閉大圖檢視"
                className="w-8 h-8 rounded-[4px] bg-[#111315] border border-[#2E333B] hover:border-[#3B82F6] text-[#C9D1D9] hover:text-[#F4F6F8] flex items-center justify-center transition-colors cursor-pointer font-mono-tech text-[13px]"
              >
                ✕
              </button>
            </div>

            {/* 燈箱 4:3 主檢視區 */}
            <div className="w-full aspect-[4/3] bg-[#1A1D21] flex items-center justify-center p-5 sm:p-8">
              {currentSlide.imageUrl ? (
                <img
                  src={currentSlide.imageUrl}
                  alt={currentSlide.caption}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full rounded-[4px] border border-dashed border-[#3E4550] flex flex-col items-center justify-center text-center p-6">
                  <div className="font-mono-tech text-[13px] sm:text-[15px] text-[#F4F6F8]">
                    [ 預留區：2026 去年活動照片 / 建議比例 4:3 / 支援輪播 ]
                  </div>
                  <div className="text-[13px] sm:text-[14px] text-[#8B949E] mt-2.5">
                    {currentSlide.caption}
                  </div>
                  <div className="font-mono-tech text-[11px] text-[#8B949E] mt-4">
                    日後於 src/data/campData.ts 填入 imageUrl 即可顯示高解析度真實活動照片
                  </div>
                </div>
              )}
            </div>

            {/* 燈箱底欄切換控制 */}
            <div className="px-5 py-3 bg-[#1A1D21] border-t border-[#2E333B] flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`切換至第 ${idx + 1} 張`}
                    className={`h-2 rounded-[2px] transition-colors cursor-pointer ${
                      idx === activeIndex
                        ? 'w-6 bg-[#2563EB]'
                        : 'w-2 bg-[#2E333B] hover:bg-[#8B949E]'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  className="px-3 py-1.5 rounded-[4px] bg-[#111315] border border-[#2E333B] hover:border-[#3B82F6] text-[12px] font-mono-tech text-[#C9D1D9] hover:text-[#F4F6F8] transition-colors cursor-pointer"
                >
                  ← PREV
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="px-3 py-1.5 rounded-[4px] bg-[#111315] border border-[#2E333B] hover:border-[#3B82F6] text-[12px] font-mono-tech text-[#C9D1D9] hover:text-[#F4F6F8] transition-colors cursor-pointer"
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
