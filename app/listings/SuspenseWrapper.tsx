'use client';

import { Suspense } from 'react';
import PropertyListing from '@/src/Page/Listings/PropertyListing';

export default function SuspenseWrapper() {
  return (
    <Suspense fallback={<div role="status" className="grid min-h-screen place-content-center bg-haven-mist text-haven-deep">Loading properties…</div>}>
      <PropertyListing />
    </Suspense>
  );
}