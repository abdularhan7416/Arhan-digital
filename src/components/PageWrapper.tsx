import { useLayoutEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

export function PageWrapper({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'instant' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return (
    <main key={pathname}>
      {children}
    </main>
  );
}
