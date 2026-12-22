import React from 'react';

export const FloatingBackToTop: React.FC = () => {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      id="floating-back-to-top"
      onClick={handleScrollTop}
      aria-label="平滑捲動回到頁面頂端"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-30 min-h-[44px] min-w-[44px] px-3.5 rounded-[4px] bg-[#FFFFFF] border border-[#0F296B]/30 text-[#0F296B] shadow-[0_2px_6px_rgba(11,18,32,0.08)] hover:bg-[#0F296B] hover:border-[#0F296B] hover:text-[#FFFFFF] active:translate-y-[1px] transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer select-none"
    >
      <span className="tabular-digits text-[12px] font-bold tracking-[0.05em] leading-none">
        ↑ TOP
      </span>
    </button>
  );
};
