import React from 'react';
import { Link } from 'react-router-dom';

interface SubpageHeaderProps {
  code: string;
  englishTitle: string;
  title: string;
  description: string;
}

export const SubpageHeader: React.FC<SubpageHeaderProps> = ({
  code,
  englishTitle,
  title,
  description,
}) => {
  return (
    <section className="relative w-full border-b border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden">
      {/* 與首頁呼應的極淡 40px 工程座標方格底紋 */}
      <div
        aria-hidden="true"
        className="hero-engineering-grid pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 swiss-container py-12 sm:py-16">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Link
            to="/"
            className="tabular-digits text-[12px] font-medium text-[#64748B] hover:text-[#1D4ED8] transition-colors no-underline"
          >
            HOME
          </Link>
          <span className="text-[#CBD5E1]" aria-hidden="true">
            /
          </span>
          <span className="inline-flex items-center px-2.5 py-1 bg-[#EFF6FF] border-l-[3px] border-[#1D4ED8] text-[#1D4ED8] text-[12px] font-bold tracking-[0.08em] tabular-digits uppercase">
            {code} · {englishTitle}
          </span>
        </div>

        <h1 className="heading-editorial text-[30px] sm:text-[40px] font-black leading-tight tracking-[-0.025em]">
          {title}
        </h1>
        <p className="text-[15px] sm:text-[16px] text-[#334155] leading-[1.8] mt-3 max-w-3xl">
          {description}
        </p>
      </div>
    </section>
  );
};
