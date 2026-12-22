import type { SpeakerProfile } from '../data/campData';
import { resolveAssetUrl } from '../utils/assetUrl';

interface SpeakerCardProps {
  speaker: SpeakerProfile;
  indexNumber: string;
}

export const SpeakerCard: React.FC<SpeakerCardProps> = ({ speaker, indexNumber }) => {
  const avatarSrc = resolveAssetUrl(speaker.avatarUrl);

  return (
    <article className="group flex flex-col h-full bg-[#FFFFFF] border border-[#DCE3EE] hover:border-[#1D4ED8] rounded-[4px] overflow-hidden transition-colors duration-200">
      {/* 頂部索引細列 */}
      <div className="px-4 py-2.5 bg-[#F7F8FA] border-b border-[#DCE3EE] flex items-center justify-between">
        <span className="tabular-digits text-[11px] font-black tracking-[0.08em] text-[#1D4ED8]">
          NO. {indexNumber}
        </span>
        <span className="text-[11px] font-medium text-[#5B677A] truncate max-w-[180px]">
          {speaker.englishName}
        </span>
      </div>

      {/* 1:1 正方形人像框（object-cover object-top + 微幅對焦） */}
      <div className="p-4 pb-0">
        <div
          className={`w-full aspect-square rounded-[4px] bg-[#F1F4F8] overflow-hidden relative ${
            avatarSrc
              ? 'border border-[#DCE3EE]'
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
            <div className="w-full h-full p-3 flex items-center justify-center text-center">
              <span className="tabular-digits text-[12px] text-[#5B677A]">
                [ 教授頭像預留 / 1:1 ]
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 下方左對齊學術編排 */}
      <div className="p-4 pt-4 flex-1 flex flex-col justify-between text-left">
        <div>
          <h3 className="text-[18px] font-black text-[#0B1220] tracking-[-0.02em] leading-snug">
            {speaker.name}
          </h3>
          <p className="text-[12.5px] font-medium text-[#5B677A] mt-1 leading-relaxed">
            {speaker.affiliation}
          </p>

          <div className="border-t border-[#DCE3EE] my-3.5" />

          <div className="tabular-digits text-[10.5px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
            演講主題
          </div>
          <p className="text-[13.5px] font-bold text-[#0B1220] mt-1 leading-relaxed">
            {speaker.topic}
          </p>

          <p className="text-[13px] text-[#334155] mt-2.5 leading-[1.75] line-clamp-3">
            {speaker.shortBio}
          </p>
        </div>
      </div>
    </article>
  );
};
