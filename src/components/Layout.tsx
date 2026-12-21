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
    <div className="min-h-screen flex flex-col bg-[#111315] text-[#C9D1D9]">
      <NavbarDrawer
        isOpen={drawerOpen}
        onOpen={() => setDrawerOpen(true)}
        onClose={() => setDrawerOpen(false)}
      />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <FloatingBackToTop />
    </div>
  );
};
