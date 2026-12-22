import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS, SITE_META } from '../data/campData';
import { resolveAssetUrl } from '../utils/assetUrl';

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
  const emblemSrc = resolveAssetUrl(SITE_META.emblemImageUrl);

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
      {/* 頂部固定導覽列：實色純白 #FFFFFF + 底部 1px #E2E8F0 細線 */}
      <header className="sticky top-0 z-40 w-full bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="swiss-container h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* 左側：成功大學校徽 + 營隊名稱與副標 */}
          <Link
            to="/"
            id="nav-brand-link"
            onClick={onClose}
            className="inline-flex items-center gap-3.5 text-left group no-underline min-h-[44px]"
          >
            <div
              className={`w-10 h-10 shrink-0 rounded-[4px] flex items-center justify-center overflow-hidden ${
                emblemSrc
                  ? 'bg-[#FFFFFF]'
                  : 'bg-[#F1F5F9] border border-dashed border-[#94A3B8]'
              }`}
              aria-label="國立成功大學校徽"
            >
              {emblemSrc ? (
                <img
                  src={emblemSrc}
                  alt="國立成功大學校徽"
                  className="w-full h-full object-contain"
                />
              ) : (
                <span className="tabular-digits text-[10px] leading-tight text-[#475569] tracking-wider text-center select-none">
                  校徽
                </span>
              )}
            </div>

            <div className="flex flex-col">
              <span className="text-[16px] sm:text-[17px] font-bold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors tracking-[-0.015em] leading-snug">
                {SITE_META.title}
              </span>
              <span className="text-[12px] text-[#64748B] leading-tight mt-0.5">
                {SITE_META.subtitle}
              </span>
            </div>
          </Link>

          {/* 右側：全裝置統一漢堡按鈕（>=44×44px 觸控目標） */}
          <button
            type="button"
            id="nav-hamburger-btn"
            onClick={onOpen}
            aria-label="開啟網站導覽選單"
            aria-expanded={isOpen}
            aria-controls="site-navigation-drawer"
            className="inline-flex items-center justify-center gap-2.5 min-h-[44px] min-w-[44px] px-3.5 rounded-[6px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] active:translate-y-[1px] text-[#0F172A] hover:text-[#1D4ED8] transition-all duration-150 cursor-pointer group"
          >
            <span className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#0F172A] group-hover:text-[#1D4ED8] hidden sm:inline">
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
              <line x1="2" y1="4.5" x2="16" y2="4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              <line x1="2" y1="9" x2="16" y2="9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              <line x1="2" y1="13.5" x2="16" y2="13.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      {/* 點擊遮罩關閉：半透明深灰 rgba(15, 23, 42, 0.35)，不使用毛玻璃 */}
      {isOpen && (
        <div
          id="nav-drawer-backdrop"
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-50 bg-[#0F172A]/35 transition-opacity duration-200"
        />
      )}

      {/* 右側平滑展開抽屜：純實色 #FFFFFF，左緣 1px #E2E8F0 細線，高 z-index */}
      <aside
        id="site-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="網站分頁導覽選單"
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 bottom-0 z-[60] w-[min(368px,88vw)] bg-[#FFFFFF] border-l border-[#E2E8F0] flex flex-col transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
        }`}
      >
        {/* 抽屜頂部標題與深色 ✕ 關閉鈕（44×44px 觸控目標） */}
        <div className="h-16 sm:h-[72px] px-6 flex items-center justify-between border-b border-[#E2E8F0] bg-[#FFFFFF] shrink-0">
          <div className="flex flex-col">
            <span className="tabular-digits text-[11px] font-bold tracking-[0.08em] text-[#64748B]">
              DIRECTORY / 08 PAGES
            </span>
            <span className="tabular-digits text-[13px] font-bold text-[#0F172A] mt-0.5">
              {SITE_META.campCode}
            </span>
          </div>
          <button
            type="button"
            id="nav-drawer-close-btn"
            onClick={onClose}
            aria-label="關閉導覽選單"
            tabIndex={isOpen ? 0 : -1}
            className="w-11 h-11 rounded-[6px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#1D4ED8] hover:bg-[#EFF6FF] active:translate-y-[1px] text-[#0F172A] hover:text-[#1D4ED8] flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <line x1="2" y1="2" x2="12" y2="12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              <line x1="12" y1="2" x2="2" y2="12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* 8 個分頁清單：1px #E2E8F0 細線分隔，現役頁 #EFF6FF 底色 + 左側 3px #1D4ED8 豎條 + #1D4ED8 文字 */}
        <nav className="flex-1 overflow-y-auto bg-[#FFFFFF]" aria-label="主要分頁清單">
          <ul className="list-none m-0 p-0 divide-y divide-[#E2E8F0] border-b border-[#E2E8F0]">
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
                    className={`relative flex items-center justify-between min-h-[54px] px-6 py-3.5 no-underline transition-colors ${
                      isActive
                        ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'bg-[#FFFFFF] text-[#0F172A] hover:bg-[#F8FAFC] hover:text-[#1D4ED8]'
                    }`}
                  >
                    {/* 目前所在頁左側 3px 深工程藍豎條標記 */}
                    {isActive && (
                      <span
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#1D4ED8]"
                        aria-hidden="true"
                      />
                    )}

                    <div className="flex items-baseline gap-3.5">
                      <span
                        className={`tabular-digits text-[12px] ${
                          isActive ? 'text-[#1D4ED8] font-bold' : 'text-[#64748B] font-medium'
                        }`}
                      >
                        {item.code}
                      </span>
                      <span className={`text-[15px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                        {item.label}
                      </span>
                    </div>

                    <span
                      className={`tabular-digits text-[10px] tracking-[0.06em] ${
                        isActive ? 'text-[#1D4ED8] font-bold' : 'text-[#64748B]'
                      }`}
                    >
                      {item.englishLabel}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* 抽屜底部活動日期簡註 */}
        <div className="px-6 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] shrink-0">
          <div className="tabular-digits text-[11px] font-bold text-[#475569]">
            DATE · 2027.02.01 (MON) — 02.03 (WED)
          </div>
          <div className="text-[12px] text-[#64748B] mt-1">
            國立成功大學管理學院 · 臺南光復校區
          </div>
        </div>
      </aside>
    </>
  );
};
