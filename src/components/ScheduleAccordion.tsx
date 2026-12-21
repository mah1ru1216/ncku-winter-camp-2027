import { useState } from 'react';
import { SCHEDULE_DAYS, type ScheduleDay } from '../data/campData';

interface ScheduleAccordionProps {
  /** 是否預設展開全部天數（首頁預設僅展開第一天；時間表獨立子頁可預設展開全部） */
  expandAllByDefault?: boolean;
  showBulkControls?: boolean;
}

export const ScheduleAccordion: React.FC<ScheduleAccordionProps> = ({
  expandAllByDefault = false,
  showBulkControls = false,
}) => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    SCHEDULE_DAYS.forEach((day) => {
      initial[day.id] = expandAllByDefault ? true : Boolean(day.defaultOpen);
    });
    return initial;
  });

  const toggleDay = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAll = (open: boolean) => {
    const next: Record<string, boolean> = {};
    SCHEDULE_DAYS.forEach((day) => {
      next[day.id] = open;
    });
    setOpenIds(next);
  };

  return (
    <div>
      {showBulkControls && (
        <div className="flex items-center justify-end gap-3 mb-4">
          <button
            type="button"
            onClick={() => setAll(true)}
            className="font-mono-tech text-[12px] px-3 py-1.5 rounded-[4px] bg-[#1A1D21] border border-[#2E333B] hover:border-[#3B82F6] text-[#C9D1D9] hover:text-[#F4F6F8] transition-colors cursor-pointer"
          >
            展開全部三日
          </button>
          <button
            type="button"
            onClick={() => setAll(false)}
            className="font-mono-tech text-[12px] px-3 py-1.5 rounded-[4px] bg-[#1A1D21] border border-[#2E333B] hover:border-[#3B82F6] text-[#C9D1D9] hover:text-[#F4F6F8] transition-colors cursor-pointer"
          >
            全部收合
          </button>
        </div>
      )}

      <div className="space-y-4">
        {SCHEDULE_DAYS.map((day: ScheduleDay) => {
          const isOpen = Boolean(openIds[day.id]);

          return (
            <div
              key={day.id}
              className="border border-[#2E333B] rounded-[6px] overflow-hidden bg-[#111315]"
            >
              {/* 手風琴標題列 */}
              <button
                type="button"
                id={`schedule-toggle-${day.id}`}
                onClick={() => toggleDay(day.id)}
                aria-expanded={isOpen}
                aria-controls={`schedule-panel-${day.id}`}
                className={`w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                  isOpen
                    ? 'bg-[#1A1D21] border-b border-[#2E333B]'
                    : 'bg-[#1A1D21] hover:bg-[#1E2228]'
                }`}
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span
                    className={`font-mono-tech text-[13px] ${
                      isOpen ? 'text-[#3B82F6]' : 'text-[#8B949E]'
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? '▼' : '▶'}
                  </span>
                  <span className="font-mono-tech text-[16px] sm:text-[17px] font-semibold text-[#F4F6F8]">
                    {day.dateCode}（{day.weekday}）
                  </span>
                  <span className="text-[16px] sm:text-[17px] font-bold text-[#F4F6F8] tracking-[-0.01em]">
                    {day.theme}
                  </span>
                </div>

                <span className="font-mono-tech text-[11px] tracking-[0.06em] text-[#8B949E] shrink-0 hidden sm:inline">
                  {isOpen ? 'HIDE TABLE' : `${day.sessions.length} SESSIONS`}
                </span>
              </button>

              {/* 展開之 1px 格線課表 */}
              {isOpen && (
                <div id={`schedule-panel-${day.id}`} className="bg-[#111315]">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left min-w-[540px]">
                      <thead>
                        <tr className="bg-[#1A1D21] border-b border-[#2E333B]">
                          <th
                            scope="col"
                            className="w-[160px] sm:w-[190px] px-5 sm:px-6 py-3 text-[12px] font-semibold text-[#8B949E] border-r border-[#2E333B]"
                          >
                            時間
                          </th>
                          <th
                            scope="col"
                            className="px-5 sm:px-6 py-3 text-[12px] font-semibold text-[#8B949E] border-r border-[#2E333B]"
                          >
                            活動內容
                          </th>
                          <th
                            scope="col"
                            className="w-[160px] sm:w-[210px] px-5 sm:px-6 py-3 text-[12px] font-semibold text-[#8B949E]"
                          >
                            主講人或地點
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#2E333B]">
                        {day.sessions.map((session, idx) => (
                          <tr
                            key={`${day.id}-${idx}`}
                            className={
                              session.isBreak
                                ? 'bg-[#14171A] text-[#8B949E]'
                                : 'bg-[#111315] hover:bg-[#16191E] transition-colors'
                            }
                          >
                            <td className="px-5 sm:px-6 py-3.5 font-mono-tech text-[13px] sm:text-[14px] text-[#C9D1D9] border-r border-[#2E333B] whitespace-nowrap align-top">
                              {session.time}
                            </td>
                            <td
                              className={`px-5 sm:px-6 py-3.5 text-[14px] sm:text-[15px] border-r border-[#2E333B] align-top ${
                                session.isBreak
                                  ? 'text-[#8B949E]'
                                  : 'text-[#F4F6F8] font-medium'
                              }`}
                            >
                              {session.activity}
                            </td>
                            <td className="px-5 sm:px-6 py-3.5 text-[13px] sm:text-[14px] text-[#C9D1D9] align-top">
                              {session.speakerOrVenue ? (
                                <span
                                  className={
                                    session.speakerOrVenue === '待公布'
                                      ? 'text-[#8B949E]'
                                      : 'text-[#C9D1D9]'
                                  }
                                >
                                  {session.speakerOrVenue}
                                </span>
                              ) : (
                                <span className="text-[#8B949E]/40 select-none" aria-hidden="true">
                                  —
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {day.footnote && (
                    <div className="px-5 sm:px-6 py-3.5 bg-[#1A1D21] border-t border-[#2E333B] text-[13px] text-[#C9D1D9]">
                      {day.footnote}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
