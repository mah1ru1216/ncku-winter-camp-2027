import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SubpageHeader } from '../components/SubpageHeader';
import {
  COURSE_VIDEOS,
  YOUTUBE_PLAYLIST_URL,
  type CourseVideo,
} from '../data/campData';
import { resolveAssetUrl } from '../utils/assetUrl';

interface ArchivePhotoSlot {
  id: string;
  code: string;
  title: string;
  imageUrl: string;
}

const ARCHIVE_2026_PHOTOS: ArchivePhotoSlot[] = [
  { id: 'a01', code: '2026-01', title: '開幕與運籌學專題演講實況', imageUrl: '' },
  { id: 'a02', code: '2026-02', title: '實驗博弈課堂互動與策略推演', imageUrl: '' },
  { id: 'a03', code: '2026-03', title: '供應鏈啤酒遊戲分組模擬', imageUrl: '' },
  { id: 'a04', code: '2026-04', title: '高中教師觀摩交流座談', imageUrl: '' },
  { id: 'a05', code: '2026-05', title: '小組決策提案討論與助教輔導', imageUrl: '' },
  { id: 'a06', code: '2026-06', title: '成果發表講評與結業頒獎合照', imageUrl: '' },
];

interface VideoEmbedCardProps {
  video: CourseVideo;
}

const VideoEmbedCard: React.FC<VideoEmbedCardProps> = ({ video }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  const thumbnailUrl = video.youtubeId
    ? `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`
    : '';
  const embedUrl = video.youtubeId
    ? `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`
    : '';

  return (
    <article className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] overflow-hidden flex flex-col">
      {/* 固定 16:9 比例嵌入式影片容器（支援封面點擊後載入 iframe，兼顧效能與站內播放） */}
      <div className="relative w-full aspect-video bg-[#F1F5F9] border-b border-[#E2E8F0] overflow-hidden">
        {isPlaying && embedUrl ? (
          <iframe
            src={embedUrl}
            title={`${video.code}：${video.title}`}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            id={`play-${video.id}`}
            onClick={() => setIsPlaying(true)}
            aria-label={`播放 ${video.code}：${video.title}`}
            className="relative w-full h-full block p-0 m-0 border-0 bg-[#F1F5F9] cursor-pointer group text-left"
          >
            {thumbnailUrl && !thumbFailed ? (
              <>
                <img
                  src={thumbnailUrl}
                  alt={`${video.title} 影片封面`}
                  onError={() => setThumbFailed(true)}
                  className="w-full h-full object-cover"
                />
                {/* 極輕量暗角僅確保中央播放鈕與時長標籤高對比可讀 */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#0F172A]/25 group-hover:bg-[#0F172A]/35 transition-colors"
                />
              </>
            ) : (
              /* 無法載入封面時之素淨工程佔位框 */
              <div className="w-full h-full p-4 flex items-center justify-center bg-[#F1F5F9]">
                <div className="w-full h-full rounded-[4px] border border-dashed border-[#94A3B8] flex flex-col items-center justify-center text-center p-4">
                  <span className="tabular-digits text-[12px] font-bold text-[#475569]">
                    {video.code} · {video.duration}
                  </span>
                  <span className="text-[12px] text-[#64748B] mt-1">
                    點擊載入嵌入式影片播放器（16:9）
                  </span>
                </div>
              </div>
            )}

            {/* 中央極簡實色播放按鈕（無光暈、無彈跳放大） */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="w-14 h-10 rounded-[6px] bg-[#1D4ED8] group-hover:bg-[#1E3A8A] text-[#FFFFFF] flex items-center justify-center transition-colors">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <polygon points="7 4 20 12 7 20 7 4" />
                </svg>
              </span>
            </div>

            {/* 右下角等寬數字時長標籤 */}
            <span className="tabular-digits absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-[4px] bg-[#0F172A]/85 text-[#FFFFFF] text-[11px] font-bold tracking-[0.04em]">
              {video.duration}
            </span>
          </button>
        )}
      </div>

      {/* 容器下方乾淨左對齊文字區 */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between text-left">
        <div>
          <div className="tabular-digits text-[12px] font-bold tracking-[0.06em] text-[#1D4ED8]">
            {video.code}　／　{video.duration}
          </div>
          <h3 className="text-[18px] sm:text-[19px] font-bold text-[#0F172A] mt-2 leading-snug">
            {video.title}
          </h3>
          <p className="text-[14px] text-[#334155] leading-[1.8] mt-2.5">
            {video.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
          <a
            href={video.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            id={`youtube-link-${video.id}`}
            className="btn-underline text-[13.5px]"
          >
            <span>於 YouTube 開啟</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
};

export const Archive2026Page: React.FC = () => {
  const [selectedSlot, setSelectedSlot] = useState<ArchivePhotoSlot | null>(null);

  return (
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="07"
        englishTitle="ARCHIVE 2026"
        title="2026 營隊介紹"
        description="上一屆成功大學管理學院營隊課程介紹影片、活動紀實與現場回顧。"
      />

      <div className="swiss-container py-12 sm:py-16 space-y-16 sm:space-y-20">
        {/* 營隊課程介紹影片（3 部獨立嵌入式影片卡片 + 完整播放清單按鈕） */}
        <section id="course-videos">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center px-2.5 py-1 bg-[#EFF6FF] border-l-[3px] border-[#1D4ED8] text-[12px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                COURSE VIDEOS
              </div>
              <h2 className="heading-editorial text-[26px] sm:text-[32px] font-bold mt-3 leading-tight">
                營隊課程介紹影片
              </h2>
              <p className="text-[15px] text-[#334155] leading-[1.8] mt-2 max-w-2xl">
                透過課程精華與介紹影片，快速了解 AI 運籌世代營的學習內容。
              </p>
            </div>

            <a
              href={YOUTUBE_PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="youtube-full-playlist-btn"
              className="btn-secondary-outline self-start md:self-auto shrink-0"
            >
              <span>在 YouTube 觀看完整播放清單 ↗</span>
            </a>
          </div>

          {/* 3 張獨立嵌入式影片卡片（桌機 3 欄整齊並排，平板與手機單欄堆疊） */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {COURSE_VIDEOS.map((video) => (
              <VideoEmbedCard key={video.id} video={video} />
            ))}
          </div>
        </section>

        {/* 歷屆摘要數據預留格線 */}
        <section className="border-t border-[#E2E8F0] pt-12">
          <div className="tabular-digits text-[12px] tracking-[0.08em] text-[#64748B] mb-4">
            OVERVIEW · 2026 活動摘要預留欄
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 bg-[#F4F6F9] border border-[#E2E8F0] rounded-[6px] overflow-hidden divide-x divide-y lg:divide-y-0 divide-[#E2E8F0]">
            {[
              { label: '活動年份', value: '2026 WINTER' },
              { label: '參與學員規模', value: '[ 人數待填 ]' },
              { label: '參與高中與教師', value: '[ 校數待填 ]' },
              { label: '專題與決策遊戲', value: '[ 場次待填 ]' },
            ].map((stat) => (
              <div key={stat.label} className="p-5 sm:p-6">
                <div className="text-[12px] text-[#64748B]">{stat.label}</div>
                <div className="tabular-digits text-[17px] sm:text-[20px] font-semibold text-[#0F172A] mt-1.5">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6 張 4:3 活動照片網格預留區（支援點擊檢視大圖） */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <div className="tabular-digits text-[12px] tracking-[0.08em] text-[#64748B]">
                PHOTO GALLERY · 4:3 活動相簿預留網格
              </div>
              <h2 className="heading-editorial text-[24px] sm:text-[28px] font-bold mt-1.5">
                2026 現場紀錄照片
              </h2>
            </div>
            <span className="tabular-digits text-[11px] text-[#64748B]">
              ASPECT-RATIO: 4/3 LOCKED
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARCHIVE_2026_PHOTOS.map((slot) => {
              const slotSrc = resolveAssetUrl(slot.imageUrl);
              return (
                <div key={slot.id} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className="w-full aspect-[4/3] rounded-[6px] border border-[#E2E8F0] hover:border-[#1D4ED8] bg-[#F1F5F9] p-3.5 transition-colors cursor-zoom-in text-left group"
                  >
                    {slotSrc ? (
                      <img
                        src={slotSrc}
                        alt={slot.title}
                        className="w-full h-full object-cover rounded-[4px]"
                      />
                    ) : (
                      <div className="w-full h-full rounded-[4px] border border-dashed border-[#94A3B8] group-hover:border-[#1D4ED8] transition-colors p-4 flex flex-col justify-between">
                        <div className="flex items-center justify-between tabular-digits text-[10px] text-[#64748B]">
                          <span>{slot.code}</span>
                          <span>4:3</span>
                        </div>
                        <div className="text-center tabular-digits text-[12px] text-[#475569]">
                          [ 2026 活動照片預留 / 4:3 ]
                        </div>
                        <div className="tabular-digits text-[10px] text-[#64748B] text-right">
                          CLICK TO VIEW
                        </div>
                      </div>
                    )}
                  </button>
                  <span className="text-[13.5px] font-medium text-[#334155] mt-2.5">
                    {slot.title}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* 學員與教師回饋預留區 */}
        <section className="border-t border-[#E2E8F0] pt-10">
          <div className="tabular-digits text-[12px] tracking-[0.08em] text-[#64748B] mb-2">
            FEEDBACK · 學員與教師回饋預留區
          </div>
          <h2 className="heading-editorial text-[22px] sm:text-[26px] font-bold mb-6">
            上一屆參與心得摘錄
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-[6px] bg-[#F4F6F9] border border-[#E2E8F0]">
              <div className="tabular-digits text-[11px] font-semibold text-[#1D4ED8] mb-2">
                STUDENT FEEDBACK · 高中生學員回饋預留
              </div>
              <p className="text-[14px] text-[#475569] leading-[1.8]">
                [ 預留文字：放置 2026 參與學員對於啤酒遊戲、實驗博弈與小組提案發表的真實課後心得摘錄 ]
              </p>
            </div>
            <div className="p-6 rounded-[6px] bg-[#F4F6F9] border border-[#E2E8F0]">
              <div className="tabular-digits text-[11px] font-semibold text-[#1D4ED8] mb-2">
                TEACHER FEEDBACK · 高中教師觀摩回饋預留
              </div>
              <p className="text-[14px] text-[#475569] leading-[1.8]">
                [ 預留文字：放置 2026 參與高中教師將決策遊戲案例與運籌概念帶回高中課堂之交流心得摘錄 ]
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#E2E8F0]">
            <span className="text-[14px] text-[#334155]">
              查看本屆（2027）最新三日課表與報名資訊
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/program" className="btn-underline text-[14px]">
                2027 時間表 ↗
              </Link>
              <Link to="/registration" className="btn-signal">
                2027 報名專區 →
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* 相簿單張檢視燈箱（白底工程風） */}
      {selectedSlot && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedSlot(null)}
          className="fixed inset-0 z-[70] bg-[#0F172A]/60 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] overflow-hidden"
          >
            <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
              <span className="text-[14px] font-semibold text-[#0F172A]">
                {selectedSlot.code}｜{selectedSlot.title}
              </span>
              <button
                type="button"
                onClick={() => setSelectedSlot(null)}
                aria-label="關閉相簿預覽"
                className="w-8 h-8 rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] text-[#0F172A] hover:text-[#1D4ED8] cursor-pointer tabular-digits"
              >
                ✕
              </button>
            </div>
            <div className="w-full aspect-[4/3] bg-[#F1F5F9] p-6 flex items-center justify-center">
              {selectedSlot.imageUrl ? (
                <img
                  src={resolveAssetUrl(selectedSlot.imageUrl)}
                  alt={selectedSlot.title}
                  className="w-full h-full object-contain rounded-[4px]"
                />
              ) : (
                <div className="w-full h-full rounded-[4px] border border-dashed border-[#94A3B8] flex flex-col items-center justify-center text-center p-6">
                  <span className="tabular-digits text-[14px] text-[#475569]">
                    [ 2026 活動照片預留 / 比例 4:3 ]
                  </span>
                  <span className="text-[13px] text-[#64748B] mt-2">{selectedSlot.title}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
