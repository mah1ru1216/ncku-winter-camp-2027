import React from 'react';
import { Link } from 'react-router-dom';
import { SubpageHeader } from '../components/SubpageHeader';
import { SESSION_LECTURERS, SPEAKERS } from '../data/campData';
import { resolveAssetUrl } from '../utils/assetUrl';

export const SpeakersPage: React.FC = () => {
  return (
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="04"
        englishTitle="SPEAKERS"
        title="主講者介紹"
        description="認識帶領 2027 AI 運籌世代營的主講教授與專題課程師資。講者演講安排以正式公告為準。"
      />

      <div className="swiss-container py-12 sm:py-16 space-y-16">
        {/* 五位主講者詳細橫式條目（沿用現有白底工程學術排版） */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="tabular-digits text-[12px] tracking-[0.08em] text-[#64748B]">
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

          <div className="border-t border-b border-[#E2E8F0] divide-y divide-[#E2E8F0]">
            {SPEAKERS.map((speaker, idx) => {
              const avatarSrc = resolveAssetUrl(speaker.avatarUrl);
              return (
                <article
                  key={speaker.id}
                  className="py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-start"
                >
                  {/* 左側 1:1 鎖定比例頭像框（object-cover object-top） */}
                  <div className="sm:col-span-4 md:col-span-3 max-w-[220px] w-full">
                    <div
                      className={`w-full aspect-square rounded-[4px] bg-[#F1F5F9] overflow-hidden ${
                        avatarSrc
                          ? 'border border-[#E2E8F0]'
                          : 'border border-dashed border-[#94A3B8]'
                      }`}
                    >
                      {avatarSrc ? (
                        <img
                          src={avatarSrc}
                          alt={`${speaker.name} 頭像`}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full p-3 flex flex-col justify-between">
                          <div className="flex items-center justify-between tabular-digits text-[10px] text-[#64748B]">
                            <span>0{idx + 1}</span>
                            <span>1:1</span>
                          </div>
                          <div className="text-center tabular-digits text-[12px] text-[#475569]">
                            [ 教授頭像預留 / 1:1 ]
                          </div>
                          <div className="tabular-digits text-[10px] text-[#64748B] text-right">
                            OBJECT-TOP
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 右側完整履歷、信箱、連結、授課主題與訪談／研究案例摘述 */}
                  <div className="sm:col-span-8 md:col-span-9">
                    <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#1D4ED8]">
                      {speaker.code}
                    </div>

                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mt-1">
                      <h3 className="text-[22px] sm:text-[26px] font-bold text-[#0F172A]">
                        {speaker.name}
                      </h3>
                      <span className="text-[15px] sm:text-[16px] font-medium text-[#64748B]">
                        {speaker.englishName}
                      </span>
                    </div>

                    {/* 職稱與所屬單位 */}
                    <div className="mt-2 space-y-0.5">
                      {speaker.titleLines.map((line) => (
                        <div key={line} className="text-[14px] font-medium text-[#334155]">
                          {line}
                        </div>
                      ))}
                      <div className="text-[14px] font-semibold text-[#0F172A] pt-0.5">
                        {speaker.affiliation}
                      </div>
                    </div>

                    {/* 專業研究簡介 */}
                    <p className="text-[15px] text-[#334155] leading-[1.85] mt-4">
                      {speaker.shortBio}
                    </p>

                    {/* 信箱與外部教師資料連結 */}
                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2.5">
                      {speaker.email && (
                        <a
                          href={`mailto:${speaker.email}`}
                          className="link-editorial text-[14px] font-medium"
                        >
                          {speaker.email}
                        </a>
                      )}
                      {speaker.profileLinks.map((item) => (
                        <a
                          key={item.url}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-underline text-[14px]"
                        >
                          <span>{item.label}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>

                    {/* 訪談摘述／履歷摘述／研究案例卡片（白底工程學術風：#EFF6FF 冰藍點綴或 #F4F6F9 淺冷灰） */}
                    <div className="mt-6 p-5 sm:p-6 rounded-[6px] bg-[#EFF6FF] border border-[#DBEAFE]">
                      <div className="text-[16px] font-bold text-[#0F172A]">
                        {speaker.highlight.title}
                      </div>
                      <p className="text-[14.5px] text-[#334155] leading-[1.85] mt-2.5">
                        {speaker.highlight.content}
                      </p>
                      <div className="mt-3.5">
                        <a
                          href={speaker.highlight.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[14px] font-bold text-[#1D4ED8] border-b border-[#1D4ED8] hover:text-[#1E3A8A] hover:border-[#1E3A8A] pb-0.5 transition-colors no-underline"
                        >
                          <span>{speaker.highlight.link.label}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </div>

                    {/* 營隊授課主題條目 */}
                    <div className="mt-4 p-4 sm:p-5 rounded-[6px] bg-[#F4F6F9] border border-[#E2E8F0]">
                      <div className="tabular-digits text-[10px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                        LECTURE TOPIC · 營隊演講／授課主題
                      </div>
                      <div className="text-[15px] font-semibold text-[#0F172A] mt-1">
                        {speaker.topic}
                      </div>
                      <p className="text-[13.5px] text-[#475569] leading-[1.75] mt-1.5">
                        {speaker.extendedNote}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 課表場次授課教師補充列（如第二天 AI 與資管入門簡介：丁顥助理教授） */}
        {SESSION_LECTURERS.length > 0 && (
          <section>
            <div className="tabular-digits text-[12px] tracking-[0.08em] text-[#64748B] mb-2">
              SESSION FACULTY · 專題課程師資
            </div>
            <h2 className="heading-editorial text-[20px] sm:text-[24px] font-bold mb-6">
              課程場次引導師資
            </h2>

            <div className="border-t border-b border-[#E2E8F0] divide-y divide-[#E2E8F0]">
              {SESSION_LECTURERS.map((lecturer) => {
                const lecturerAvatarSrc = resolveAssetUrl(lecturer.avatarUrl);
                return (
                  <article
                    key={lecturer.name}
                    className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-start"
                  >
                    {/* 左側 1:1 鎖定比例頭像框（object-cover object-top） */}
                    <div className="sm:col-span-4 md:col-span-3 max-w-[200px] w-full">
                      <div
                        className={`w-full aspect-square rounded-[4px] bg-[#F1F5F9] overflow-hidden ${
                          lecturerAvatarSrc
                            ? 'border border-[#E2E8F0]'
                            : 'border border-dashed border-[#94A3B8]'
                        }`}
                      >
                        {lecturerAvatarSrc ? (
                          <img
                            src={lecturerAvatarSrc}
                            alt={`${lecturer.name} 頭像`}
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-2 text-center">
                            <span className="tabular-digits text-[11px] text-[#475569]">
                              [ 頭像預留 / 1:1 ]
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* 右側師資簡介與授課主題 */}
                    <div className="sm:col-span-8 md:col-span-9">
                      <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#1D4ED8]">
                        {lecturer.sessionTime}
                      </div>
                      <h3 className="text-[22px] sm:text-[24px] font-bold text-[#0F172A] mt-1">
                        {lecturer.name}
                      </h3>

                      <div className="mt-2 space-y-0.5">
                        <div className="text-[14px] font-medium text-[#334155]">
                          {lecturer.title}
                        </div>
                        <div className="text-[14px] font-semibold text-[#0F172A]">
                          {lecturer.affiliation}
                        </div>
                      </div>

                      <p className="text-[15px] text-[#334155] leading-[1.85] mt-4">
                        {lecturer.bio}
                      </p>

                      {lecturer.profileUrl && (
                        <div className="mt-4">
                          <a
                            href={lecturer.profileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            id="lecturer-ding-profile-link"
                            className="btn-underline text-[14px]"
                          >
                            <span>教師資料</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        </div>
                      )}

                      <div className="mt-5 p-4 sm:p-5 rounded-[6px] bg-[#F4F6F9] border border-[#E2E8F0]">
                        <div className="tabular-digits text-[10px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                          LECTURE TOPIC · 營隊授課主題
                        </div>
                        <div className="text-[15px] font-semibold text-[#0F172A] mt-1">
                          {lecturer.topic}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
