import { useState } from 'react';
import { SCHEDULE_DAYS, type ScheduleDay } from '../data/campData';

interface ScheduleAccordionProps {
  expandAllByDefault?: boolean;
  filterDayId?: string | null;
}

export const ScheduleAccordion: React.FC<ScheduleAccordionProps> = ({
  expandAllByDefault = false,
  filterDayId = null,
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

  const daysToRender = filterDayId
    ? SCHEDULE_DAYS.filter((day) => day.id === filterDayId)
    : SCHEDULE_DAYS;

  return (
    <div className="border-t border-[#0B1220] divide-y divide-[#DCE3EE]">
      {daysToRender.map((day: ScheduleDay, dayIdx: number) => {
        const isOpen = filterDayId ? true : Boolean(openIds[day.id]);

        return (
          <div key={day.id} id={day.id} className="bg-[#FFFFFF]">
            {/* 瑞士鐵道時刻表風格日期列 */}
            <button
              type="button"
              id={`schedule-toggle-${day.id}`}
              onClick={() => {
                if (!filterDayId) toggleDay(day.id);
              }}
              aria-expanded={isOpen}
              aria-controls={`schedule-panel-${day.id}`}
              className={`relative w-full min-h-[64px] px-4 sm:px-6 py-4 flex items-center justify-between gap-4 text-left transition-colors ${
                filterDayId ? 'cursor-default' : 'cursor-pointer'
              } ${
                isOpen
                  ? 'bg-[#F7F8FA]'
                  : 'bg-[#FFFFFF] hover:bg-[#F7F8FA]'
              }`}
            >
              {isOpen && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#1D4ED8]"
                />
              )}

              <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                <span className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#5B677A] uppercase">
                  DAY 0{filterDayId ? SCHEDULE_DAYS.findIndex((d) => d.id === day.id) + 1 : dayIdx + 1}
                </span>
                <span
                  className={`tabular-digits text-[17px] sm:text-[19px] font-black ${
                    isOpen ? 'text-[#1D4ED8]' : 'text-[#0B1220]'
                  }`}
                >
                  {day.dateCode}（{day.weekday}）
                </span>
                <span className="text-[16px] sm:text-[18px] font-bold text-[#0B1220] tracking-[-0.015em]">
                  {day.theme}
                </span>
              </div>

              {!filterDayId && (
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="tabular-digits text-[11.5px] font-bold text-[#5B677A] hidden sm:inline">
                    {isOpen ? '收合' : `${day.sessions.length} 場次`}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-[4px] border flex items-center justify-center text-[13px] font-bold transition-colors ${
                      isOpen
                        ? 'bg-[#1D4ED8] border-[#1D4ED8] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] border-[#CBD5E1] text-[#0B1220]'
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </div>
              )}
            </button>

            {/* 平滑展開時刻表 */}
            <div
              id={`schedule-panel-${day.id}`}
              className="accordion-content bg-[#FFFFFF]"
              data-open={isOpen}
            >
              <div className="accordion-inner">
                <div className="overflow-x-auto border-t border-[#DCE3EE]">
                  <table className="w-full border-collapse text-left min-w-[540px]">
                    <thead>
                      <tr className="bg-[#F1F4F8] border-b border-[#DCE3EE]">
                        <th
                          scope="col"
                          className="w-[155px] sm:w-[175px] px-4 sm:px-6 py-3 text-[11.5px] font-bold tracking-[0.06em] text-[#5B677A] border-r border-[#DCE3EE]"
                        >
                          時間
                        </th>
                        <th
                          scope="col"
                          className="px-4 sm:px-6 py-3 text-[11.5px] font-bold tracking-[0.06em] text-[#5B677A] border-r border-[#DCE3EE]"
                        >
                          活動內容
                        </th>
                        <th
                          scope="col"
                          className="w-[155px] sm:w-[195px] px-4 sm:px-6 py-3 text-[11.5px] font-bold tracking-[0.06em] text-[#5B677A]"
                        >
                          主講人或地點
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE3EE]">
                      {day.sessions.map((session, idx) => (
                        <tr
                          key={`${day.id}-${idx}`}
                          className={
                            session.isBreak
                              ? 'bg-[#F7F8FA]'
                              : 'bg-[#FFFFFF] hover:bg-[#EFF6FF]/60 transition-colors'
                          }
                        >
                          <td
                            className={`px-4 sm:px-6 py-3.5 tabular-digits text-[13.5px] sm:text-[14px] border-r border-[#DCE3EE] whitespace-nowrap align-top ${
                              session.isBreak
                                ? 'text-[#5B677A] font-normal'
                                : 'text-[#1D4ED8] font-bold'
                            }`}
                          >
                            {session.time}
                          </td>
                          <td
                            className={`px-4 sm:px-6 py-3.5 text-[14.5px] sm:text-[15px] border-r border-[#DCE3EE] align-top ${
                              session.isBreak
                                ? 'text-[#5B677A] font-normal'
                                : 'text-[#0B1220] font-semibold'
                            }`}
                          >
                            {session.activity}
                          </td>
                          <td className="px-4 sm:px-6 py-3.5 text-[13.5px] sm:text-[14px] align-top">
                            {session.speakerOrVenue ? (
                              <span
                                className={
                                  session.speakerOrVenue === '待公布' || session.isBreak
                                    ? 'text-[#5B677A]'
                                    : 'text-[#334155] font-medium'
                                }
                              >
                                {session.speakerOrVenue}
                              </span>
                            ) : (
                              <span className="text-[#CBD5E1] select-none" aria-hidden="true">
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
                  <div className="px-4 sm:px-6 py-3.5 bg-[#EFF6FF] border-t border-[#BFDBFE] text-[13.5px] font-bold text-[#0F296B]">
                    {day.footnote}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
