import type { SpeakerProfile } from '../data/campData';
import { resolveAssetUrl } from '../utils/assetUrl';

interface SpeakerCardProps {
  speaker: SpeakerProfile;
  indexNumber: string;
}

export const SpeakerCard: React.FC<SpeakerCardProps> = ({ speaker, indexNumber }) => {
  const avatarSrc = resolveAssetUrl(speaker.avatarUrl);

  return (
    <article className="editorial-card group flex flex-col h-full p-5">
      {/* 1:1 正方形微圓角 (6px) 教授頭像框：鎖定 aspect-ratio: 1/1，object-cover object-top */}
      <div
        className={`w-full aspect-square rounded-[6px] bg-[#F1F5F9] overflow-hidden relative ${
          avatarSrc
            ? 'border border-[#E2E8F0]'
            : 'border border-dashed border-[#94A3B8]'
        }`}
      >
        {avatarSrc ? (
          <img
            src={avatarSrc}
            alt={`${speaker.name} 頭像`}
            style={
              speaker.avatarPosition
                ? { objectPosition: speaker.avatarPosition }
                : undefined
            }
            className="w-full h-full object-cover object-top transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between tabular-digits text-[10px] text-[#64748B]">
              <span>{indexNumber}</span>
              <span>RATIO 1:1</span>
            </div>

            <div className="my-auto text-center px-2">
              <span className="tabular-digits text-[12px] text-[#475569] tracking-[0.02em]">
                [ 教授頭像預留 / 1:1 ]
              </span>
            </div>

            <div className="tabular-digits text-[10px] text-[#64748B] text-right">
              TOP-ALIGNED
            </div>
          </div>
        )}
      </div>

      {/* 頭像下方乾淨左對齊資訊區 */}
      <div className="pt-4 flex-1 flex flex-col justify-between text-left">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-[18px] font-bold text-[#0F172A] tracking-[-0.01em] leading-snug">
              {speaker.name}
            </h3>
            <span className="tabular-digits text-[11px] font-bold text-[#64748B] shrink-0">
              {indexNumber}
            </span>
          </div>

          <p className="text-[13px] font-medium text-[#64748B] mt-1 leading-relaxed">
            {speaker.affiliation}
          </p>

          <div className="border-t border-[#E2E8F0] my-3.5" />

          <div className="tabular-digits text-[11px] font-bold tracking-[0.06em] text-[#1D4ED8] uppercase">
            演講主題
          </div>
          <p className="text-[14px] font-semibold text-[#0F172A] mt-1 leading-relaxed">
            {speaker.topic}
          </p>

          <p className="text-[13.5px] text-[#475569] mt-2.5 leading-[1.75] line-clamp-3">
            {speaker.shortBio}
          </p>
        </div>
      </div>
    </article>
  );
};
