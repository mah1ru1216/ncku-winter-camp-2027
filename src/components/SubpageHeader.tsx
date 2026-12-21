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
    <section className="w-full border-b border-[#E2E8F0] bg-[#F4F6F9]">
      <div className="swiss-container py-12 sm:py-16">
        <div className="flex items-center gap-2 font-mono-tech text-[12px] text-[#64748B] mb-4">
          <Link
            to="/"
            className="hover:text-[#1D4ED8] transition-colors no-underline text-[#475569] font-medium"
          >
            HOME
          </Link>
          <span>/</span>
          <span className="text-[#1D4ED8] font-semibold">
            {code} · {englishTitle}
          </span>
        </div>

        <h1 className="heading-editorial text-[30px] sm:text-[40px] font-extrabold leading-tight">
          {title}
        </h1>
        <p className="text-[15px] sm:text-[16px] text-[#334155] leading-[1.8] mt-3 max-w-3xl">
          {description}
        </p>
      </div>
    </section>
  );
};
