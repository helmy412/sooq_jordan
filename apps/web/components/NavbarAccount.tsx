'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { clearAccountSession, getAccountName, subscribeToAccountSession } from '../services/account-session';

const signedOutSnapshot = () => null;

export function NavbarAccount() {
  const name = useSyncExternalStore(subscribeToAccountSession, getAccountName, signedOutSnapshot);

  if (name === null) {
    return <Link href="/auth" className="shrink-0 whitespace-nowrap text-sm font-bold hover:text-premium">حسابي / دخول</Link>;
  }

  return (
    <div className="flex min-w-0 items-center gap-2">
      <Link href="/messages" className="shrink-0 text-xs font-bold hover:text-premium">رسائلي</Link>
      <div className="min-w-0 text-xs">
        <span className="block whitespace-nowrap text-brand-100">تم الدخول</span>
        {name && <bdi className="block max-w-36 truncate text-sm font-bold" title={name}>{name}</bdi>}
      </div>
      <button type="button" onClick={clearAccountSession} className="shrink-0 rounded-lg border border-brand-500 px-2 py-1 text-sm font-bold hover:bg-brand-700">
        خروج
      </button>
    </div>
  );
}
