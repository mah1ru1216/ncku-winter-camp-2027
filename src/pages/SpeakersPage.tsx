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

      {/* 五位主講者：桌機 2 欄詳版卡片網格（第 5 位自動置中平衡） */}
      <section className="w-full bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="swiss-container py-14 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <div className="tabular-digits text-[12px] font-medium tracking-[0.08em] text-[#64748B]">
                KEYNOTE &amp; FEATURED FACULTY · 五位主講者
              </div>
              <h2 className="heading-editorial text-[24px] sm:text-[30px] font-bold mt-2">
                主講教授陣容
              </h2>
            </div>

            <Link to="/program" className="btn-underline text-[14px]">
              <span>查看各場次授課時間</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6 lg:gap-8 items-stretch">
            {SPEAKERS.map((speaker, idx) => {
              const avatarSrc = resolveAssetUrl(speaker.avatarUrl);
              return (
                <article
                  key={speaker.id}
                  className="w-full xl:w-[calc(50%-1rem)] bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    {/* 頂部：1:1 鎖定頭像 + 姓名職稱與單位 */}
                    <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-start pb-5 border-b border-[#E2E8F0]">
                      <div className="w-32 sm:w-36 aspect-square shrink-0 rounded-[6px] bg-[#F1F5F9] overflow-hidden border border-[#E2E8F0]">
                        {avatarSrc ? (
                          <img
                            src={avatarSrc}
                            alt={`${speaker.name} 頭像`}
                            style={
                              speaker.avatarPosition
                                ? { objectPosition: speaker.avatarPosition }
                                : undefined
                            }
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full p-2.5 flex flex-col justify-between border border-dashed border-[#94A3B8]">
                            <span className="tabular-digits text-[10px] text-[#64748B]">
                              0{idx + 1}
                            </span>
                            <span className="text-center tabular-digits text-[11px] text-[#475569]">
                              [ 頭像 / 1:1 ]
                            </span>
                            <span className="tabular-digits text-[10px] text-[#64748B] text-right">
                              1:1
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#1D4ED8]">
                          {speaker.code}
                        </div>
                        <h3 className="text-[21px] sm:text-[23px] font-bold text-[#0F172A] mt-1 leading-snug">
                          {speaker.name}
                        </h3>
                        <div className="text-[14px] font-medium text-[#64748B] mt-0.5">
                          {speaker.englishName}
                        </div>

                        <div className="mt-2.5 space-y-0.5">
                          {speaker.titleLines.map((line) => (
                            <div key={line} className="text-[13px] font-medium text-[#334155]">
                              {line}
                            </div>
                          ))}
                          <div className="text-[13.5px] font-bold text-[#0F172A] pt-0.5">
                            {speaker.affiliation}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 專業研究簡介 */}
                    <p className="text-[14.5px] text-[#334155] leading-[1.85] mt-5">
                      {speaker.shortBio}
                    </p>

                    {/* 信箱與外部教師資料連結 */}
                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                      {speaker.email && (
                        <a
                          href={`mailto:${speaker.email}`}
                          className="link-editorial text-[13.5px] font-medium"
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
                          className="btn-underline text-[13.5px]"
                        >
                          <span>{item.label}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>

                    {/* 訪談摘述／履歷摘述／研究案例卡片 */}
                    <div className="mt-5 p-4 sm:p-5 rounded-[6px] bg-[#EFF6FF] border border-[#DBEAFE]">
                      <div className="text-[15px] font-bold text-[#0F172A]">
                        {speaker.highlight.title}
                      </div>
                      <p className="text-[14px] text-[#334155] leading-[1.8] mt-2">
                        {speaker.highlight.content}
                      </p>
                      <div className="mt-3">
                        <a
                          href={speaker.highlight.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[#1D4ED8] border-b border-[#1D4ED8] hover:text-[#1E3A8A] hover:border-[#1E3A8A] pb-0.5 transition-colors no-underline"
                        >
                          <span>{speaker.highlight.link.label}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* 底部對齊：營隊授課主題條目 */}
                  <div className="mt-4 p-4 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="tabular-digits text-[10px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                      LECTURE TOPIC · 營隊演講／授課主題
                    </div>
                    <div className="text-[14.5px] font-semibold text-[#0F172A] mt-1">
                      {speaker.topic}
                    </div>
                    <p className="text-[13px] text-[#475569] leading-[1.7] mt-1">
                      {speaker.extendedNote}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 課表場次引導師資（丁顥助理教授）：底色 #F8FAFC */}
      {SESSION_LECTURERS.length > 0 && (
        <section className="w-full bg-[#F8FAFC]">
          <div className="swiss-container py-14 sm:py-20">
            <div className="mb-8">
              <div className="tabular-digits text-[12px] font-medium tracking-[0.08em] text-[#64748B]">
                SESSION FACULTY · 專題課程師資
              </div>
              <h2 className="heading-editorial text-[22px] sm:text-[26px] font-bold mt-2">
                課程場次引導師資
              </h2>
            </div>

            <div className="space-y-6">
              {SESSION_LECTURERS.map((lecturer) => {
                const lecturerAvatarSrc = resolveAssetUrl(lecturer.avatarUrl);
                return (
                  <article
                    key={lecturer.name}
                    className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-start"
                  >
                    <div className="sm:col-span-4 md:col-span-3 max-w-[180px] w-full">
                      <div
                        className={`w-full aspect-square rounded-[6px] bg-[#F1F5F9] overflow-hidden ${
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

                    <div className="sm:col-span-8 md:col-span-9">
                      <div className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#1D4ED8]">
                        {lecturer.sessionTime}
                      </div>
                      <h3 className="text-[22px] font-bold text-[#0F172A] mt-1">
                        {lecturer.name}
                      </h3>

                      <div className="mt-2 space-y-0.5">
                        <div className="text-[14px] font-medium text-[#334155]">
                          {lecturer.title}
                        </div>
                        <div className="text-[14px] font-bold text-[#0F172A]">
                          {lecturer.affiliation}
                        </div>
                      </div>

                      <p className="text-[14.5px] text-[#334155] leading-[1.85] mt-4">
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

                      <div className="mt-5 p-4 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0]">
                        <div className="tabular-digits text-[10px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                          LECTURE TOPIC · 營隊授課主題
                        </div>
                        <div className="text-[14.5px] font-semibold text-[#0F172A] mt-1">
                          {lecturer.topic}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
