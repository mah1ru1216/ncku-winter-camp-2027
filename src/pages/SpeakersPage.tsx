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

      {/* 五位主講者：3/12 黏性索引欄 + 9/12 建築期刊式講者檔案卡 */}
      <section className="w-full bg-[#FFFFFF] border-b border-[#DCE3EE]">
        <div className="swiss-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <aside className="lg:col-span-3 pt-12 pb-4 lg:py-16 lg:pr-8 lg:border-r lg:border-[#DCE3EE]">
              <div className="lg:sticky lg:top-28 space-y-6">
                <div>
                  <div className="tabular-digits text-[11px] font-bold tracking-[0.1em] text-[#1D4ED8] uppercase">
                    KEYNOTE &amp; FEATURED FACULTY · 五位主講者
                  </div>
                  <h2 className="type-section-title mt-3">主講教授陣容</h2>
                </div>

                {/* 講者快速索引清單 */}
                <nav aria-label="主講者索引" className="hidden lg:block border-t border-[#DCE3EE] pt-4">
                  <ul className="list-none m-0 p-0 divide-y divide-[#DCE3EE]">
                    {SPEAKERS.map((speaker, idx) => (
                      <li key={speaker.id}>
                        <button
                          type="button"
                          onClick={() => {
                            const prefersReducedMotion = window.matchMedia(
                              '(prefers-reduced-motion: reduce)',
                            ).matches;
                            document
                              .getElementById(`speaker-dossier-${speaker.id}`)
                              ?.scrollIntoView({
                                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                                block: 'start',
                              });
                          }}
                          className="w-full py-2.5 flex items-baseline gap-3 text-left text-[13.5px] text-[#334155] hover:text-[#1D4ED8] transition-colors bg-transparent border-0 cursor-pointer"
                        >
                          <span className="tabular-digits text-[11px] font-bold text-[#1D4ED8]">
                            0{idx + 1}
                          </span>
                          <span className="font-bold">{speaker.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="pt-2">
                  <Link to="/program" className="btn-underline text-[14px]">
                    <span>查看各場次授課時間</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-9 pb-14 lg:py-16 lg:pl-12 space-y-10">
              {SPEAKERS.map((speaker, idx) => {
                const avatarSrc = resolveAssetUrl(speaker.avatarUrl);
                return (
                  <article
                    key={speaker.id}
                    id={`speaker-dossier-${speaker.id}`}
                    className="scroll-mt-28 bg-[#FFFFFF] border border-[#DCE3EE] border-t-2 border-t-[#0B1220] rounded-[4px] overflow-hidden"
                  >
                    {/* 檔案編號頂部資訊條 */}
                    <div className="px-6 py-3 bg-[#F7F8FA] border-b border-[#DCE3EE] flex flex-wrap items-center justify-between gap-2">
                      <span className="tabular-digits text-[11.5px] font-bold tracking-[0.08em] text-[#1D4ED8]">
                        {speaker.code}
                      </span>
                      <span className="text-[12.5px] font-bold text-[#5B677A]">
                        {speaker.affiliation}
                      </span>
                    </div>

                    <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
                      {/* 左欄：鎖定 1:1 教授頭像（object-cover object-top + 保留自訂對位） */}
                      <div className="md:col-span-4 max-w-[240px] w-full">
                        <div className="w-full aspect-square rounded-[4px] bg-[#F1F4F8] overflow-hidden border border-[#DCE3EE]">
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
                            <div className="w-full h-full p-3 flex flex-col justify-between border border-dashed border-[#94A3B8]">
                              <span className="tabular-digits text-[10px] text-[#5B677A]">
                                0{idx + 1}
                              </span>
                              <span className="text-center tabular-digits text-[11px] text-[#475569]">
                                [ 頭像 / 1:1 ]
                              </span>
                              <span className="tabular-digits text-[10px] text-[#5B677A] text-right">
                                1:1
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* 右欄：完整職稱、簡介、連結與訪談摘述 */}
                      <div className="md:col-span-8 min-w-0">
                        <div className="pb-4 border-b border-[#DCE3EE]">
                          <h3 className="text-[22px] sm:text-[25px] font-black text-[#0B1220] leading-snug tracking-[-0.02em]">
                            {speaker.name}
                          </h3>
                          <div className="text-[14px] font-medium text-[#5B677A] mt-0.5">
                            {speaker.englishName}
                          </div>

                          <div className="mt-3 space-y-0.5">
                            {speaker.titleLines.map((line) => (
                              <div key={line} className="text-[13.5px] font-medium text-[#334155]">
                                {line}
                              </div>
                            ))}
                            <div className="text-[14px] font-bold text-[#0B1220] pt-0.5">
                              {speaker.affiliation}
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
                        <div className="mt-5 p-4 sm:p-5 rounded-[4px] bg-[#EFF6FF] border-l-[3px] border-[#1D4ED8] border-y border-r border-y-[#BFDBFE] border-r-[#BFDBFE]">
                          <div className="text-[15px] font-bold text-[#0B1220]">
                            {speaker.highlight.title}
                          </div>
                          <p className="text-[14px] text-[#334155] leading-[1.82] mt-2">
                            {speaker.highlight.content}
                          </p>
                          <div className="mt-3">
                            <a
                              href={speaker.highlight.link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[#1D4ED8] border-b border-[#1D4ED8] hover:text-[#0F296B] hover:border-[#0F296B] pb-0.5 transition-colors no-underline"
                            >
                              <span>{speaker.highlight.link.label}</span>
                              <span aria-hidden="true">↗</span>
                            </a>
                          </div>
                        </div>

                        {/* 營隊授課主題條目 */}
                        <div className="mt-4 p-4 rounded-[4px] bg-[#F7F8FA] border border-[#DCE3EE]">
                          <div className="tabular-digits text-[10.5px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                            LECTURE TOPIC · 營隊演講／授課主題
                          </div>
                          <div className="text-[14.5px] font-bold text-[#0B1220] mt-1">
                            {speaker.topic}
                          </div>
                          <p className="text-[13px] text-[#5B677A] leading-[1.72] mt-1">
                            {speaker.extendedNote}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 課表場次引導師資（丁顥助理教授）：3/12 黏性索引欄 + 9/12 建築檔案卡 */}
      {SESSION_LECTURERS.length > 0 && (
        <section className="w-full bg-[#F7F8FA]">
          <div className="swiss-container">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-3 pt-12 pb-4 lg:py-16 lg:pr-8 lg:border-r lg:border-[#DCE3EE]">
                <div className="lg:sticky lg:top-28">
                  <div className="tabular-digits text-[11px] font-bold tracking-[0.1em] text-[#5B677A] uppercase">
                    SESSION FACULTY · 專題課程師資
                  </div>
                  <h2 className="type-section-title mt-3">課程場次引導師資</h2>
                </div>
              </div>

              <div className="lg:col-span-9 pb-16 lg:py-16 lg:pl-12 space-y-6">
                {SESSION_LECTURERS.map((lecturer) => {
                  const lecturerAvatarSrc = resolveAssetUrl(lecturer.avatarUrl);
                  return (
                    <article
                      key={lecturer.name}
                      className="bg-[#FFFFFF] border border-[#DCE3EE] border-t-2 border-t-[#0F296B] rounded-[4px] overflow-hidden"
                    >
                      <div className="px-6 py-3 bg-[#F7F8FA] border-b border-[#DCE3EE] flex flex-wrap items-center justify-between gap-2">
                        <span className="tabular-digits text-[11.5px] font-bold tracking-[0.08em] text-[#1D4ED8]">
                          {lecturer.sessionTime}
                        </span>
                        <span className="text-[12.5px] font-bold text-[#5B677A]">
                          {lecturer.affiliation}
                        </span>
                      </div>

                      <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
                        <div className="md:col-span-4 max-w-[220px] w-full">
                          <div
                            className={`w-full aspect-square rounded-[4px] bg-[#F1F4F8] overflow-hidden ${
                              lecturerAvatarSrc
                                ? 'border border-[#DCE3EE]'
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

                        <div className="md:col-span-8 min-w-0">
                          <div className="pb-4 border-b border-[#DCE3EE]">
                            <h3 className="text-[22px] sm:text-[24px] font-black text-[#0B1220] tracking-[-0.02em]">
                              {lecturer.name}
                            </h3>
                            <div className="mt-2 space-y-0.5">
                              <div className="text-[14px] font-medium text-[#334155]">
                                {lecturer.title}
                              </div>
                              <div className="text-[14px] font-bold text-[#0B1220]">
                                {lecturer.affiliation}
                              </div>
                            </div>
                          </div>

                          <p className="text-[14.5px] text-[#334155] leading-[1.85] mt-5">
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

                          <div className="mt-5 p-4 rounded-[4px] bg-[#F7F8FA] border border-[#DCE3EE]">
                            <div className="tabular-digits text-[10.5px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                              LECTURE TOPIC · 營隊授課主題
                            </div>
                            <div className="text-[14.5px] font-bold text-[#0B1220] mt-1">
                              {lecturer.topic}
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
