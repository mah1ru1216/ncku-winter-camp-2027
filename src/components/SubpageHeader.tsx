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
    <section className="w-full border-b border-[#2E333B] bg-[#1A1D21]">
      <div className="swiss-container py-12 sm:py-16">
        <div className="flex items-center gap-2 font-mono-tech text-[12px] text-[#8B949E] mb-4">
          <Link to="/" className="hover:text-[#F4F6F8] transition-colors no-underline text-[#8B949E]">
            HOME
          </Link>
          <span>/</span>
          <span className="text-[#3B82F6]">
            {code} · {englishTitle}
          </span>
        </div>

        <h1 className="heading-editorial text-[30px] sm:text-[40px] font-extrabold leading-tight">
          {title}
        </h1>
        <p className="text-[15px] sm:text-[16px] text-[#C9D1D9] leading-[1.8] mt-3 max-w-3xl">
          {description}
        </p>
      </div>
    </section>
  );
};
