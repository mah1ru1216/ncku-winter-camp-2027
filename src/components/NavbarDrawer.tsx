import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS, SITE_META } from '../data/campData';

interface NavbarDrawerProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

export const NavbarDrawer: React.FC<NavbarDrawerProps> = ({
  isOpen,
  onOpen,
  onClose,
}) => {
  const location = useLocation();

  // Esc 鍵關閉抽屜選單 + 開啟期間鎖定背景捲動
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* 頂部固定導覽列：純實色 #111315 + 底部 1px 細線 #2E333B */}
      <header className="sticky top-0 z-40 w-full bg-[#111315] border-b border-[#2E333B]">
        <div className="swiss-container h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* 左側：校徽預留方框 + 營隊名稱與副標 */}
          <Link
            to="/"
            id="nav-brand-link"
            onClick={onClose}
            className="inline-flex items-center gap-3.5 text-left group no-underline"
          >
            <div
              className="w-10 h-10 shrink-0 rounded-[4px] bg-[#1A1D21] border border-[#2E333B] group-hover:border-[#3E4550] transition-colors flex items-center justify-center overflow-hidden"
              aria-label="成功大學校徽預留方框"
            >
              {SITE_META.emblemImageUrl ? (
                <img
                  src={SITE_META.emblemImageUrl}
                  alt="國立成功大學校徽"
                  className="w-full h-full object-contain p-1"
                />
              ) : (
                <span className="font-mono-tech text-[10px] leading-tight text-[#8B949E] tracking-wider text-center select-none">
                  校徽
                </span>
              )}
            </div>

            <div className="flex flex-col">
              <span className="text-[16px] sm:text-[17px] font-bold text-[#F4F6F8] tracking-[-0.01em] leading-snug">
                {SITE_META.title}
              </span>
              <span className="text-[12px] text-[#8B949E] leading-tight mt-0.5">
                {SITE_META.subtitle}
              </span>
            </div>
          </Link>

          {/* 右側：全裝置統一使用俐落漢堡按鈕收合 9 個分頁 */}
          <button
            type="button"
            id="nav-hamburger-btn"
            onClick={onOpen}
            aria-label="開啟網站導覽選單"
            aria-expanded={isOpen}
            aria-controls="site-navigation-drawer"
            className="inline-flex items-center gap-2.5 h-10 px-3.5 rounded-[4px] bg-[#1A1D21] border border-[#2E333B] hover:border-[#3B82F6] hover:bg-[#181B20] text-[#F4F6F8] transition-colors cursor-pointer"
          >
            <span className="font-mono-tech text-[11px] tracking-[0.08em] text-[#8B949E] hidden sm:inline">
              MENU
            </span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <line x1="2" y1="4.5" x2="16" y2="4.5" stroke="currentColor" strokeWidth="1.5" />
              <line x1="2" y1="9" x2="16" y2="9" stroke="currentColor" strokeWidth="1.5" />
              <line x1="2" y1="13.5" x2="16" y2="13.5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
      </header>

      {/* 點擊遮罩關閉（純色暗化遮罩，不使用毛玻璃 blur） */}
      {isOpen && (
        <div
          id="nav-drawer-backdrop"
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-50 bg-black/65 transition-opacity"
        />
      )}

      {/* 右側平滑展開抽屜：純實色不透明 #181B20，左緣 1px 細線 #2E333B，高 z-index */}
      <aside
        id="site-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="網站分頁導覽選單"
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 bottom-0 z-[60] w-[min(360px,88vw)] bg-[#181B20] border-l border-[#2E333B] flex flex-col transition-transform duration-200 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
        }`}
      >
        {/* 抽屜頂部標題與 ✕ 關閉鈕 */}
        <div className="h-16 sm:h-[72px] px-6 flex items-center justify-between border-b border-[#2E333B] shrink-0">
          <div className="flex flex-col">
            <span className="font-mono-tech text-[11px] tracking-[0.08em] text-[#8B949E]">
              DIRECTORY / 09 PAGES
            </span>
            <span className="text-[13px] font-medium text-[#C9D1D9] mt-0.5">
              {SITE_META.campCode}
            </span>
          </div>
          <button
            type="button"
            id="nav-drawer-close-btn"
            onClick={onClose}
            aria-label="關閉導覽選單"
            tabIndex={isOpen ? 0 : -1}
            className="w-9 h-9 rounded-[4px] bg-[#111315] border border-[#2E333B] hover:border-[#3B82F6] text-[#C9D1D9] hover:text-[#F4F6F8] flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <line x1="2" y1="2" x2="12" y2="12" stroke="currentColor" strokeWidth="1.5" />
              <line x1="12" y1="2" x2="2" y2="12" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        {/* 9 個分頁清單：1px 細線分隔，現役頁左側 3px 訊號藍豎條 */}
        <nav className="flex-1 overflow-y-auto" aria-label="主要分頁清單">
          <ul className="list-none m-0 p-0 divide-y divide-[#2E333B] border-b border-[#2E333B]">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);

              return (
                <li key={item.id} className="m-0 p-0">
                  <Link
                    to={item.path}
                    id={`drawer-link-${item.id}`}
                    tabIndex={isOpen ? 0 : -1}
                    onClick={onClose}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative flex items-center justify-between px-6 py-4 no-underline transition-colors ${
                      isActive
                        ? 'bg-[#1A1D21] text-[#F4F6F8]'
                        : 'bg-[#181B20] text-[#C9D1D9] hover:bg-[#1A1D21] hover:text-[#F4F6F8]'
                    }`}
                  >
                    {/* 目前所在頁左側 3px 訊號藍豎條標記 */}
                    {isActive && (
                      <span
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#2563EB]"
                        aria-hidden="true"
                      />
                    )}

                    <div className="flex items-baseline gap-3.5">
                      <span
                        className={`font-mono-tech text-[12px] ${
                          isActive ? 'text-[#3B82F6] font-semibold' : 'text-[#8B949E]'
                        }`}
                      >
                        {item.code}
                      </span>
                      <span className={`text-[15px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                        {item.label}
                      </span>
                    </div>

                    <span className="font-mono-tech text-[10px] tracking-[0.06em] text-[#8B949E]">
                      {item.englishLabel}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* 抽屜底部活動日期簡註 */}
        <div className="px-6 py-4 border-t border-[#2E333B] bg-[#111315] shrink-0">
          <div className="font-mono-tech text-[11px] text-[#8B949E]">
            DATE · 2027.02.01 (MON) — 02.03 (WED)
          </div>
          <div className="text-[12px] text-[#8B949E] mt-1">
            國立成功大學管理學院 · 臺南光復校區
          </div>
        </div>
      </aside>
    </>
  );
};
