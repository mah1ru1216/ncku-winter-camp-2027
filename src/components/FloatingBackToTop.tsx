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
      className="fixed bottom-6 right-6 z-30 h-11 px-3.5 min-w-[44px] rounded-[4px] bg-[#1A1D21] border border-[#3E4550] text-[#F4F6F8] hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors flex items-center justify-center gap-1.5 cursor-pointer select-none"
    >
      <span className="font-mono-tech text-[12px] font-semibold tracking-[0.04em] leading-none">
        ↑ TOP
      </span>
    </button>
  );
};
