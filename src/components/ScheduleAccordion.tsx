import { useState } from 'react';
import { SCHEDULE_DAYS, type ScheduleDay } from '../data/campData';

interface ScheduleAccordionProps {
  /** 是否預設展開全部天數（首頁預設僅展開第一天；時間表獨立子頁可預設展開全部） */
  expandAllByDefault?: boolean;
  /** 若傳入特定日期 ID（例如 'day-1'），僅顯示該日並強制展開 */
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
    <div className="space-y-4">
      {daysToRender.map((day: ScheduleDay) => {
        const isOpen = filterDayId ? true : Boolean(openIds[day.id]);

        return (
          <div
            key={day.id}
            id={day.id}
            className="border border-[#CBD5E1] rounded-[8px] overflow-hidden bg-[#FFFFFF]"
          >
            {/* 手風琴日期標題列：>=56px 觸控高度，展開左側 3px #1D4ED8 豎條 */}
            <button
              type="button"
              id={`schedule-toggle-${day.id}`}
              onClick={() => {
                if (!filterDayId) toggleDay(day.id);
              }}
              aria-expanded={isOpen}
              aria-controls={`schedule-panel-${day.id}`}
              className={`relative w-full min-h-[58px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left transition-colors ${
                filterDayId ? 'cursor-default' : 'cursor-pointer'
              } ${
                isOpen
                  ? 'bg-[#FFFFFF] border-b border-[#CBD5E1]'
                  : 'bg-[#FFFFFF] hover:bg-[#F8FAFC]'
              }`}
            >
              {isOpen && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#1D4ED8]"
                />
              )}

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span
                  className={`tabular-digits text-[12px] inline-block transition-transform duration-200 ${
                    isOpen ? 'text-[#1D4ED8] rotate-90' : 'text-[#64748B] rotate-0'
                  }`}
                  aria-hidden="true"
                >
                  ▶
                </span>
                <span
                  className={`tabular-digits text-[16px] sm:text-[17px] font-bold ${
                    isOpen ? 'text-[#1D4ED8]' : 'text-[#0F172A]'
                  }`}
                >
                  {day.dateCode}（{day.weekday}）
                </span>
                <span className="text-[16px] sm:text-[17px] font-bold text-[#0F172A] tracking-[-0.01em]">
                  {day.theme}
                </span>
              </div>

              {!filterDayId && (
                <span
                  className={`tabular-digits text-[12px] font-semibold tracking-[0.04em] shrink-0 hidden sm:inline ${
                    isOpen ? 'text-[#1D4ED8]' : 'text-[#64748B]'
                  }`}
                >
                  {isOpen ? '收合課表' : `${day.sessions.length} 場次 · 展開`}
                </span>
              )}
            </button>

            {/* 平滑 CSS Grid 展開容器 */}
            <div
              id={`schedule-panel-${day.id}`}
              className="accordion-content bg-[#FFFFFF]"
              data-open={isOpen}
            >
              <div className="accordion-inner">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left min-w-[540px]">
                    <thead>
                      <tr className="bg-[#F1F5F9] border-b border-[#CBD5E1]">
                        <th
                          scope="col"
                          className="w-[160px] sm:w-[190px] px-5 sm:px-6 py-3 text-[12px] font-bold text-[#475569] border-r border-[#CBD5E1]"
                        >
                          時間
                        </th>
                        <th
                          scope="col"
                          className="px-5 sm:px-6 py-3 text-[12px] font-bold text-[#475569] border-r border-[#CBD5E1]"
                        >
                          活動內容
                        </th>
                        <th
                          scope="col"
                          className="w-[160px] sm:w-[210px] px-5 sm:px-6 py-3 text-[12px] font-bold text-[#475569]"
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
                              : 'bg-[#FFFFFF] hover:bg-[#EFF6FF]/50 transition-colors'
                          }
                        >
                          <td
                            className={`px-5 sm:px-6 py-3.5 tabular-digits text-[13px] sm:text-[14px] border-r border-[#CBD5E1] whitespace-nowrap align-top ${
                              session.isBreak
                                ? 'text-[#64748B] font-normal'
                                : 'text-[#1D4ED8] font-bold'
                            }`}
                          >
                            {session.time}
                          </td>
                          <td
                            className={`px-5 sm:px-6 py-3.5 text-[14px] sm:text-[15px] border-r border-[#CBD5E1] align-top ${
                              session.isBreak
                                ? 'text-[#64748B] font-normal'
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
                                    : 'text-[#334155] font-medium'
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
                  <div className="px-5 sm:px-6 py-3.5 bg-[#F8FAFC] border-t border-[#CBD5E1] text-[13px] font-medium text-[#334155]">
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
