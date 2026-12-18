import { useLayoutEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

export function PageWrapper({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <main key={pathname}>
      {children}
    </main>
  );
}
