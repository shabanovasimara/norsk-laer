import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import { Footer } from "./components/Footer";
import { Header } from "./components/Header";

export function PublicLayout() {
  const { pathname } = useLocation();

  // Səhifə dəyişəndə yuxarı qaydırırıq
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <a
        href="#main"
        className="sr-only z-50 rounded bg-white px-3 py-2 text-brand focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Əsas məzmuna keç
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
