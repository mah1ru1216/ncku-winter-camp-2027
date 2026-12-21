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
            className="font-mono-tech text-[12px] font-medium px-3 py-1.5 rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#F8FAFC] text-[#0F172A] hover:text-[#1D4ED8] transition-colors cursor-pointer"
          >
            展開全部三日
          </button>
          <button
            type="button"
            onClick={() => setAll(false)}
            className="font-mono-tech text-[12px] font-medium px-3 py-1.5 rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#F8FAFC] text-[#0F172A] hover:text-[#1D4ED8] transition-colors cursor-pointer"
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
              className="border border-[#CBD5E1] rounded-[6px] overflow-hidden bg-[#FFFFFF]"
            >
              {/* 手風琴日期標題列：白底 #FFFFFF，Hover 時微調為 #F8FAFC */}
              <button
                type="button"
                id={`schedule-toggle-${day.id}`}
                onClick={() => toggleDay(day.id)}
                aria-expanded={isOpen}
                aria-controls={`schedule-panel-${day.id}`}
                className={`w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left bg-[#FFFFFF] hover:bg-[#F8FAFC] transition-colors cursor-pointer ${
                  isOpen ? 'border-b border-[#CBD5E1]' : ''
                }`}
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span
                    className={`font-mono-tech text-[13px] ${
                      isOpen ? 'text-[#1D4ED8]' : 'text-[#475569]'
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? '▼' : '▶'}
                  </span>
                  <span className="font-mono-tech text-[16px] sm:text-[17px] font-semibold text-[#0F172A]">
                    {day.dateCode}（{day.weekday}）
                  </span>
                  <span className="text-[16px] sm:text-[17px] font-bold text-[#0F172A] tracking-[-0.01em]">
                    {day.theme}
                  </span>
                </div>

                <span className="font-mono-tech text-[11px] tracking-[0.06em] text-[#64748B] shrink-0 hidden sm:inline">
                  {isOpen ? 'HIDE TABLE' : `${day.sessions.length} SESSIONS`}
                </span>
              </button>

              {/* 展開之 1px #CBD5E1 格線課表：白底 #FFFFFF、表頭 #F1F5F9 */}
              {isOpen && (
                <div id={`schedule-panel-${day.id}`} className="bg-[#FFFFFF]">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left min-w-[540px]">
                      <thead>
                        <tr className="bg-[#F1F5F9] border-b border-[#CBD5E1]">
                          <th
                            scope="col"
                            className="w-[160px] sm:w-[190px] px-5 sm:px-6 py-3 text-[12px] font-semibold text-[#475569] border-r border-[#CBD5E1]"
                          >
                            時間
                          </th>
                          <th
                            scope="col"
                            className="px-5 sm:px-6 py-3 text-[12px] font-semibold text-[#475569] border-r border-[#CBD5E1]"
                          >
                            活動內容
                          </th>
                          <th
                            scope="col"
                            className="w-[160px] sm:w-[210px] px-5 sm:px-6 py-3 text-[12px] font-semibold text-[#475569]"
                          >
                            主講人或地點
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#CBD5E1]">
                        {day.sessions.map((session, idx) => (
                          <tr
                            key={`${day.id}-${idx}`}
                            className={
                              session.isBreak
                                ? 'bg-[#F8FAFC]'
                                : 'bg-[#FFFFFF] hover:bg-[#F8FAFC] transition-colors'
                            }
                          >
                            <td
                              className={`px-5 sm:px-6 py-3.5 font-mono-tech text-[13px] sm:text-[14px] border-r border-[#CBD5E1] whitespace-nowrap align-top ${
                                session.isBreak
                                  ? 'text-[#64748B]'
                                  : 'text-[#1D4ED8] font-medium'
                              }`}
                            >
                              {session.time}
                            </td>
                            <td
                              className={`px-5 sm:px-6 py-3.5 text-[14px] sm:text-[15px] border-r border-[#CBD5E1] align-top ${
                                session.isBreak
                                  ? 'text-[#475569]'
                                  : 'text-[#0F172A] font-medium'
                              }`}
                            >
                              {session.activity}
                            </td>
                            <td className="px-5 sm:px-6 py-3.5 text-[13px] sm:text-[14px] align-top">
                              {session.speakerOrVenue ? (
                                <span
                                  className={
                                    session.speakerOrVenue === '待公布' || session.isBreak
                                      ? 'text-[#64748B]'
                                      : 'text-[#334155]'
                                  }
                                >
                                  {session.speakerOrVenue}
                                </span>
                              ) : (
                                <span className="text-[#94A3B8] select-none" aria-hidden="true">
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
                    <div className="px-5 sm:px-6 py-3.5 bg-[#F4F6F9] border-t border-[#CBD5E1] text-[13px] font-medium text-[#334155]">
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
