import { Suspense } from 'react';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { BookDoodles } from '../components/BookDoodles';

export default function SiteLayout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <Suspense fallback={<div className="h-16 border-b border-stone-200 bg-white" />}>
        <SiteHeader />
      </Suspense>
      <div className="relative flex-1">
        <BookDoodles />
        <div className="relative z-10">{children}</div>
      </div>
      <SiteFooter />
    </>
  );
}
