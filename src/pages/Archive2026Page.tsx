import React, { useState } from 'react';
import { SubpageHeader } from '../components/SubpageHeader';
import {
  COURSE_VIDEOS,
  FOOTER_INFO,
  YOUTUBE_PLAYLIST_URL,
  type CourseVideo,
} from '../data/campData';
import { resolveAssetUrl } from '../utils/assetUrl';

const ARCHIVE_2026_PHOTOS = [
  { id: 'photo-01', alt: '2026 營隊上屆活動照片 1', imageUrl: 'images/archive-2026-01.png' },
  { id: 'photo-02', alt: '2026 營隊上屆活動照片 2', imageUrl: 'images/archive-2026-02.png' },
  { id: 'photo-03', alt: '2026 營隊上屆活動照片 3', imageUrl: 'images/archive-2026-03.png' },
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
    <article className="bg-[#FFFFFF] flex flex-col">
      {/* 固定 16:9 比例嵌入式影片容器（封面點擊後載入 iframe，兼顧效能與站內播放） */}
      <div className="relative w-full aspect-video bg-[#F1F4F8] border-b border-[#DCE3EE] overflow-hidden">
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
            className="relative w-full h-full block p-0 m-0 border-0 bg-[#F1F4F8] cursor-pointer group text-left"
          >
            {thumbnailUrl && !thumbFailed ? (
              <>
                <img
                  src={thumbnailUrl}
                  alt={`${video.title} 影片封面`}
                  onError={() => setThumbFailed(true)}
                  className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#0B1220]/25 group-hover:bg-[#0B1220]/35 transition-colors"
                />
              </>
            ) : (
              <div className="w-full h-full p-4 flex items-center justify-center bg-[#F1F4F8]">
                <div className="w-full h-full rounded-[4px] border border-dashed border-[#94A3B8] flex flex-col items-center justify-center text-center p-4">
                  <span className="tabular-digits text-[12px] font-bold text-[#334155]">
                    {video.code} · {video.duration}
                  </span>
                  <span className="text-[12px] text-[#5B677A] mt-1">
                    點擊載入嵌入式影片播放器（16:9）
                  </span>
                </div>
              </div>
            )}

            {/* 中央實色建築播放按鈕 */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="w-14 h-11 rounded-[4px] bg-[#0F296B] group-hover:bg-[#1D4ED8] text-[#FFFFFF] flex items-center justify-center transition-colors">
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
            <span className="tabular-digits absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-[2px] bg-[#0B1220]/90 text-[#FFFFFF] text-[11px] font-bold tracking-[0.04em]">
              {video.duration}
            </span>
          </button>
        )}
      </div>

      {/* 容器下方左對齊文字區 */}
      <div className="p-6 flex-1 flex flex-col justify-between text-left">
        <div>
          <div className="tabular-digits text-[12px] font-bold tracking-[0.06em] text-[#1D4ED8]">
            {video.code}　／　{video.duration}
          </div>
          <h3 className="text-[18px] sm:text-[19px] font-bold text-[#0B1220] mt-2 leading-snug">
            {video.title}
          </h3>
          <p className="text-[14px] text-[#334155] leading-[1.82] mt-2.5">
            {video.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#DCE3EE]">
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
  return (
    <div className="bg-[#FFFFFF]">
      <SubpageHeader
        code="07"
        englishTitle="ARCHIVE 2026"
        title="2026 營隊介紹"
        description="透過課程介紹影片與上屆活動紀錄，快速了解 AI 運籌世代營的學習內容與現場氛圍。"
      />

      {/* 嚴格維持三大區塊：1. 嵌入式影片 → 2. 剛好 3 張上屆活動照片 → 3. 底部 IG 連結與「去年營隊介紹」 */}
      {/* 1. 上方：嵌入式影片區塊 */}
      <section id="course-videos" className="w-full bg-[#FFFFFF] border-b border-[#DCE3EE]">
        <div className="swiss-container py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
            <div>
              <div className="inline-flex items-center px-2.5 py-1 bg-[#EFF6FF] border-l-[3px] border-[#1D4ED8] text-[12px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                COURSE VIDEOS
              </div>
              <h2 className="type-section-title mt-3">營隊課程介紹影片</h2>
              <p className="text-[15px] text-[#334155] leading-[1.82] mt-2 max-w-2xl">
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

          <div className="grid grid-cols-1 lg:grid-cols-3 border border-[#DCE3EE] rounded-[4px] overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-[#DCE3EE] bg-[#FFFFFF]">
            {COURSE_VIDEOS.map((video) => (
              <VideoEmbedCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      {/* 2. 中段：上屆活動照片（嚴格僅保留 3 張，桌機 3 欄等寬、平板手機單欄堆疊，無多餘小標或說明） */}
      <section id="previous-camp-photos" className="w-full bg-[#FFFFFF] border-b border-[#DCE3EE]">
        <div className="swiss-container py-14 sm:py-16">
          <h2 className="type-section-title mb-7">上屆活動照片</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ARCHIVE_2026_PHOTOS.map((photo) => (
              <div
                key={photo.id}
                className="w-full aspect-[4/3] rounded-[4px] bg-[#F1F4F8] border border-[#DCE3EE] overflow-hidden"
              >
                <img
                  src={resolveAssetUrl(photo.imageUrl)}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 底部：IG 連結與「去年營隊介紹」 */}
      <section id="previous-camp-instagram" className="w-full bg-[#F7F8FA]">
        <div className="swiss-container py-14 sm:py-16">
          <div className="bg-[#FFFFFF] border border-[#DCE3EE] border-l-[4px] border-l-[#0F296B] rounded-[4px] p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h2 className="type-section-title text-[22px] sm:text-[26px]">
                去年營隊介紹
              </h2>
              <p className="text-[15px] text-[#334155] leading-[1.82] mt-2">
                歡迎前往 Instagram 查看去年營隊介紹與更多活動紀錄。
              </p>
            </div>

            <a
              href={FOOTER_INFO.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="archive-instagram-link"
              className="group inline-flex items-center gap-2.5 min-h-[48px] px-6 py-3 rounded-[4px] bg-[#0F296B] border border-[#0F296B] text-[#FFFFFF] font-bold text-[15px] hover:bg-[#1D4ED8] hover:border-[#1D4ED8] transition-colors no-underline shrink-0 self-start sm:self-auto"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>{FOOTER_INFO.contact.instagramHandle} · 前往 Instagram 查看 ↗</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
