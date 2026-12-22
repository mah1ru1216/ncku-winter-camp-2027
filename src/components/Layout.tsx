import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { NAV_ITEMS, SITE_META } from '../data/campData';
import { FloatingBackToTop } from './FloatingBackToTop';
import { Footer } from './Footer';
import { NavbarDrawer } from './NavbarDrawer';

export const Layout: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  // 切換不同分頁時立即回到頂端並同步更新瀏覽器分頁標題
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const matchedNav = NAV_ITEMS.find((item) =>
      item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path)
    );
    if (!matchedNav || matchedNav.path === '/') {
      document.title = `${SITE_META.title}｜國立成功大學管理學院 ${SITE_META.campCode}`;
    } else {
      document.title = `${matchedNav.label}｜${SITE_META.title} ${SITE_META.campCode}`;
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#334155]">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          const mainEl = document.getElementById('main-content');
          if (mainEl) {
            mainEl.focus();
            mainEl.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:px-4 focus:py-2.5 focus:rounded-[4px] focus:bg-[#0F296B] focus:text-[#FFFFFF] focus:text-[14px] focus:font-bold"
      >
        跳至主要內容
      </a>

      <NavbarDrawer
        isOpen={drawerOpen}
        onOpen={() => setDrawerOpen(true)}
        onClose={() => setDrawerOpen(false)}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>

      <Footer />
      <FloatingBackToTop />
    </div>
  );
};
