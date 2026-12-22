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
    <section className="relative w-full border-b border-[#DCE3EE] bg-[#F7F8FA] overflow-hidden">
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-70"
      />

      <div className="relative z-10 swiss-container">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* 左側 3/12 建築索引欄（桌機右緣 1px 細線切分） */}
          <div className="lg:col-span-3 pt-10 pb-4 lg:py-14 lg:pr-8 lg:border-r lg:border-[#DCE3EE] flex flex-row lg:flex-col justify-between items-baseline lg:items-start gap-4">
            <div className="flex items-center gap-2 text-[12px] font-bold">
              <Link
                to="/"
                className="tabular-digits text-[#5B677A] hover:text-[#1D4ED8] transition-colors no-underline"
              >
                HOME
              </Link>
              <span className="text-[#CBD5E1]" aria-hidden="true">
                /
              </span>
              <span className="tabular-digits text-[#1D4ED8] tracking-[0.06em]">
                {englishTitle}
              </span>
            </div>

            <div
              aria-hidden="true"
              className="tabular-digits text-[40px] sm:text-[52px] lg:text-[64px] font-black leading-none tracking-[-0.04em] text-[#0F296B]/15 select-none"
            >
              {code}
            </div>
          </div>

          {/* 右側 9/12 標題與導言欄 */}
          <div className="lg:col-span-9 pb-10 lg:py-14 lg:pl-12">
            <h1 className="type-page-title">{title}</h1>
            <p className="text-[15.5px] sm:text-[16.5px] text-[#334155] leading-[1.85] mt-3.5 max-w-3xl">
              {description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
