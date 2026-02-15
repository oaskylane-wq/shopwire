'use client';

import { use, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function EditStoreRedirect({ params }: { params: Promise<{ storeId: string }> }) {
  const { storeId } = use(params);
  const router = useRouter();

  useEffect(() => {
    router.replace(`/dashboard/stores/${storeId}/settings`);
  }, [storeId, router]);

  return null;
}
