import type { SpeakerProfile } from '../data/campData';

interface SpeakerCardProps {
  speaker: SpeakerProfile;
  indexNumber: string;
}

export const SpeakerCard: React.FC<SpeakerCardProps> = ({ speaker, indexNumber }) => {
  return (
    <article className="flex flex-col h-full bg-[#111315]">
      {/* 1:1 正方形微圓角 (4px) 教授頭像預留框：鎖定 aspect-ratio: 1/1，object-cover object-top */}
      <div className="w-full aspect-square rounded-[4px] bg-[#1A1D21] border border-[#2E333B] overflow-hidden relative">
        {speaker.avatarUrl ? (
          <img
            src={speaker.avatarUrl}
            alt={`${speaker.name} 頭像`}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#8B949E]">
              <span>{indexNumber}</span>
              <span>RATIO 1:1</span>
            </div>

            <div className="my-auto text-center px-2">
              <span className="font-mono-tech text-[12px] text-[#8B949E] tracking-[0.02em]">
                [ 教授頭像預留 / 1:1 ]
              </span>
            </div>

            <div className="font-mono-tech text-[10px] text-[#8B949E]/60 text-right">
              TOP-ALIGNED
            </div>
          </div>
        )}
      </div>

      {/* 頭像下方乾淨左對齊資訊區 */}
      <div className="pt-4 flex-1 flex flex-col text-left">
        <h3 className="text-[17px] font-bold text-[#F4F6F8] tracking-[-0.01em] leading-snug">
          {speaker.name}
        </h3>
        <p className="text-[13px] text-[#8B949E] mt-1 leading-normal">
          {speaker.affiliation}
        </p>

        <div className="border-t border-[#2E333B] my-3" />

        <div className="font-mono-tech text-[10px] tracking-[0.08em] text-[#3B82F6] uppercase">
          TOPIC · 演講主題
        </div>
        <p className="text-[13.5px] font-medium text-[#F4F6F8] mt-1 leading-relaxed">
          {speaker.topic}
        </p>

        <p className="text-[12.5px] text-[#8B949E] mt-2.5 leading-relaxed">
          {speaker.shortBio}
        </p>
      </div>
    </article>
  );
};
