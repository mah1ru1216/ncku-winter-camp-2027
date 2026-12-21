import React from 'react';
import { Link } from 'react-router-dom';
import { SubpageHeader } from '../components/SubpageHeader';
import { SESSION_LECTURERS, SPEAKERS } from '../data/campData';

export const SpeakersPage: React.FC = () => {
  return (
    <div>
      <SubpageHeader
        code="04"
        englishTitle="SPEAKERS"
        title="主講者介紹"
        description="認識帶領 2027 AI 運籌世代營的主講教授與專題課程師資。講者完整學經歷與演講摘要以正式公告為準。"
      />

      <div className="swiss-container py-12 sm:py-16 space-y-16">
        {/* 五位主講者詳細橫式條目 */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="font-mono-tech text-[12px] tracking-[0.08em] text-[#8B949E]">
                KEYNOTE &amp; FEATURED FACULTY · 五位主講者
              </div>
              <h2 className="heading-editorial text-[24px] sm:text-[30px] font-bold mt-1.5">
                主講教授陣容
              </h2>
            </div>

            <Link to="/program" className="btn-underline text-[14px]">
              查看各場次授課時間 ↗
            </Link>
          </div>

          <div className="border-t border-b border-[#2E333B] divide-y divide-[#2E333B]">
            {SPEAKERS.map((speaker, idx) => (
              <article
                key={speaker.id}
                className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-start"
              >
                {/* 左側 1:1 鎖定比例頭像預留框 */}
                <div className="sm:col-span-4 md:col-span-3 max-w-[220px] w-full">
                  <div className="w-full aspect-square rounded-[4px] bg-[#1A1D21] border border-[#2E333B] overflow-hidden">
                    {speaker.avatarUrl ? (
                      <img
                        src={speaker.avatarUrl}
                        alt={`${speaker.name} 頭像`}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full p-3 flex flex-col justify-between">
                        <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#8B949E]">
                          <span>0{idx + 1}</span>
                          <span>1:1</span>
                        </div>
                        <div className="text-center font-mono-tech text-[12px] text-[#8B949E]">
                          [ 教授頭像預留 / 1:1 ]
                        </div>
                        <div className="font-mono-tech text-[10px] text-[#8B949E]/60 text-right">
                          OBJECT-TOP
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* 右側詳細履歷與講題預留區 */}
                <div className="sm:col-span-8 md:col-span-9">
                  <div className="font-mono-tech text-[11px] tracking-[0.08em] text-[#3B82F6]">
                    {speaker.code}
                  </div>
                  <h3 className="text-[22px] sm:text-[25px] font-bold text-[#F4F6F8] mt-1">
                    {speaker.name}
                  </h3>
                  <div className="text-[14px] text-[#8B949E] mt-1">
                    {speaker.affiliation}
                  </div>

                  <div className="mt-5 p-4 sm:p-5 rounded-[6px] bg-[#1A1D21] border border-[#2E333B]">
                    <div className="font-mono-tech text-[10px] tracking-[0.08em] text-[#8B949E] uppercase">
                      LECTURE TOPIC · 演講／授課主題
                    </div>
                    <div className="text-[15px] sm:text-[16px] font-semibold text-[#F4F6F8] mt-1">
                      {speaker.topic}
                    </div>
                    <p className="text-[13.5px] text-[#C9D1D9] leading-[1.75] mt-2">
                      {speaker.extendedNote}
                    </p>
                  </div>

                  <p className="text-[14px] text-[#8B949E] leading-[1.8] mt-4">
                    {speaker.shortBio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 課表場次授課教師補充列（如第二天 AI 與資管入門簡介：丁顥助理教授） */}
        {SESSION_LECTURERS.length > 0 && (
          <section>
            <div className="font-mono-tech text-[12px] tracking-[0.08em] text-[#8B949E] mb-2">
              SESSION FACULTY · 專題課程師資
            </div>
            <h2 className="heading-editorial text-[20px] sm:text-[24px] font-bold mb-6">
              課程場次引導師資
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SESSION_LECTURERS.map((lecturer) => (
                <div
                  key={lecturer.name}
                  className="p-5 sm:p-6 rounded-[6px] bg-[#1A1D21] border border-[#2E333B] flex flex-col sm:flex-row gap-5 items-start"
                >
                  <div className="w-24 aspect-square shrink-0 rounded-[4px] bg-[#111315] border border-[#2E333B] flex items-center justify-center p-2 text-center">
                    <span className="font-mono-tech text-[10px] text-[#8B949E] leading-snug">
                      [ 頭像預留 / 1:1 ]
                    </span>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[11px] text-[#3B82F6]">
                      {lecturer.sessionTime}
                    </div>
                    <h3 className="text-[18px] font-bold text-[#F4F6F8] mt-1">
                      {lecturer.name}
                    </h3>
                    <div className="text-[13px] text-[#8B949E] mt-0.5">
                      {lecturer.affiliation}
                    </div>
                    <div className="text-[14px] text-[#C9D1D9] font-medium mt-2.5">
                      授課主題：{lecturer.topic}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
