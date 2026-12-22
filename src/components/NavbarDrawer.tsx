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

  const currentNav =
    NAV_ITEMS.find((item) =>
      item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path)
    ) ?? NAV_ITEMS[0];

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
      {/* 瑞士建築頂部導覽列：頂端 4px 深海軍藍結構條 ＋ 純白實底 ＋ 1px #DCE3EE 底線 */}
      <header className="sticky top-0 z-40 w-full bg-[#FFFFFF] border-b border-[#DCE3EE]">
        <div aria-hidden="true" className="h-[4px] w-full bg-[#0F296B]" />

        <div className="swiss-container h-[76px] sm:h-[88px] flex items-center justify-between gap-4">
          {/* 左側：校徽＋營隊名稱 */}
          <Link
            to="/"
            id="nav-brand-link"
            onClick={onClose}
            className="inline-flex items-center gap-3.5 sm:gap-4 text-left group no-underline min-h-[48px]"
          >
            <div
              className={`w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-[4px] flex items-center justify-center overflow-hidden ${
                emblemSrc
                  ? 'bg-[#FFFFFF]'
                  : 'bg-[#F1F4F8] border border-dashed border-[#94A3B8]'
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
                <span className="tabular-digits text-[11px] text-[#475569]">校徽</span>
              )}
            </div>

            <div className="flex flex-col">
              <span className="text-[20px] sm:text-[24px] font-black text-[#0B1220] group-hover:text-[#1D4ED8] transition-colors tracking-[-0.02em] leading-tight">
                {SITE_META.title}
              </span>
              <span className="text-[13px] sm:text-[14.5px] font-medium text-[#5B677A] leading-tight mt-1">
                {SITE_META.subtitle}
              </span>
            </div>
          </Link>

          {/* 右側：目前頁面索引座標（桌機顯示）＋ 全裝置漢堡選單按鈕（>=48×48px） */}
          <div className="flex items-center gap-5">
            <div className="hidden md:flex items-center gap-2.5 pr-5 border-r border-[#DCE3EE]">
              <span className="tabular-digits text-[13px] font-bold text-[#1D4ED8]">
                {currentNav.code}
              </span>
              <span className="text-[15px] font-bold text-[#0B1220]">
                {currentNav.label}
              </span>
            </div>

            <button
              type="button"
              id="nav-hamburger-btn"
              onClick={onOpen}
              aria-label="開啟網站導覽選單"
              aria-expanded={isOpen}
              aria-controls="site-navigation-drawer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] min-w-[48px] px-4 sm:px-5 rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#0F296B] hover:bg-[#0F296B] text-[#0B1220] hover:text-[#FFFFFF] active:translate-y-[1px] transition-all duration-150 cursor-pointer group"
            >
              <span className="tabular-digits text-[14px] font-bold tracking-[0.1em] hidden sm:inline">
                目錄
              </span>
              <svg
                width="22"
                height="22"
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
        </div>
      </header>

      {/* 點擊遮罩關閉 */}
      {isOpen && (
        <div
          id="nav-drawer-backdrop"
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-50 bg-[#0B1220]/40 transition-opacity duration-200"
        />
      )}

      {/* 展覽目錄風格右側抽屜（420px 寬、頂部深海軍藍條、大號建築索引） */}
      <aside
        id="site-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="網站分頁導覽選單"
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 bottom-0 z-[60] w-[min(420px,92vw)] bg-[#FFFFFF] border-l border-[#DCE3EE] flex flex-col transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
        }`}
      >
        <div aria-hidden="true" className="h-[4px] w-full bg-[#0F296B] shrink-0" />

        {/* 抽屜頂部標題與 ✕ 關閉鈕 */}
        <div className="h-16 sm:h-[72px] px-6 sm:px-7 flex items-center justify-between border-b border-[#DCE3EE] bg-[#FFFFFF] shrink-0">
          <div className="flex flex-col">
            <span className="tabular-digits text-[11px] font-bold tracking-[0.1em] text-[#1D4ED8]">
              INDEX · 08 PAGES
            </span>
            <span className="tabular-digits text-[13px] font-bold text-[#0B1220] mt-0.5">
              {SITE_META.campCode}
            </span>
          </div>
          <button
            type="button"
            id="nav-drawer-close-btn"
            onClick={onClose}
            aria-label="關閉導覽選單"
            tabIndex={isOpen ? 0 : -1}
            className="w-11 h-11 rounded-[4px] bg-[#FFFFFF] border border-[#CBD5E1] hover:border-[#0F296B] hover:bg-[#0F296B] text-[#0B1220] hover:text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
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

        {/* 8 項展覽目錄清單 */}
        <nav className="flex-1 overflow-y-auto bg-[#FFFFFF]" aria-label="主要分頁清單">
          <ul className="list-none m-0 p-0 divide-y divide-[#DCE3EE] border-b border-[#DCE3EE]">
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
                    className={`relative flex items-center justify-between min-h-[60px] px-6 sm:px-7 py-4 no-underline transition-colors group ${
                      isActive
                        ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'bg-[#FFFFFF] text-[#0B1220] hover:bg-[#F7F8FA] hover:text-[#1D4ED8]'
                    }`}
                  >
                    {isActive && (
                      <span
                        className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#1D4ED8]"
                        aria-hidden="true"
                      />
                    )}

                    <div className="flex items-baseline gap-4">
                      <span
                        className={`tabular-digits text-[15px] font-black ${
                          isActive ? 'text-[#1D4ED8]' : 'text-[#94A3B8] group-hover:text-[#1D4ED8]'
                        }`}
                      >
                        {item.code}
                      </span>
                      <span className={`text-[16px] ${isActive ? 'font-black' : 'font-bold'}`}>
                        {item.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`tabular-digits text-[10px] font-bold tracking-[0.08em] ${
                          isActive ? 'text-[#1D4ED8]' : 'text-[#5B677A]'
                        }`}
                      >
                        {item.englishLabel}
                      </span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8]"
                        />
                      )}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* 抽屜底部建築座標註記 */}
        <div className="px-6 sm:px-7 py-4 border-t border-[#DCE3EE] bg-[#F7F8FA] shrink-0">
          <div className="tabular-digits text-[11px] font-bold text-[#0F296B] tracking-[0.04em]">
            2027.02.01 (MON) — 02.03 (WED)
          </div>
          <div className="text-[12px] text-[#5B677A] mt-1">
            國立成功大學管理學院 · 臺南光復校區
          </div>
        </div>
      </aside>
    </>
  );
};
