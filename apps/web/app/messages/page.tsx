'use client';

import { Suspense, useEffect, useState, useSyncExternalStore, type FormEvent } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { getAccountSession, refreshAccountSession, subscribeToAccountSession } from '@/services/account-session';

const apiUrl = process.env.NEXT_PUBLIC_API_URL
  ?? (process.env.NODE_ENV === 'production' ? '/api/v1' : 'http://localhost:4000/api/v1');

type Conversation = {
  id: string;
  ad: { id: string; title: string };
  buyer: { id: string; fullName: string };
  seller: { id: string; fullName: string };
};
type Message = { id: string; senderId: string; content: string; createdAt: string };
type Thread = { conversation: Conversation | null; messages: Message[]; title: string };

async function chatRequest<T>(path: string, userId: string, content?: string): Promise<T> {
  const session = getAccountSession();
  if (session.userId !== userId || !session.accessToken) throw new Error('سجّل الدخول لعرض رسائلك.');
  const send = (token: string) => fetch(`${apiUrl}/chat/${path}`, {
    method: content === undefined ? 'GET' : 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: content === undefined ? undefined : JSON.stringify({ content }),
    cache: 'no-store',
  });
  let response = await send(session.accessToken);
  if (response.status === 401) {
    const renewed = await refreshAccountSession(apiUrl, session);
    if (renewed) response = await send(renewed);
  }
  if (response.status === 401) throw new Error('انتهت جلسة الدخول. سجّل الدخول مجددًا لعرض رسائلك.');
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) {
    throw new Error(typeof result?.message === 'string' ? result.message : 'تعذّر تحميل الرسائل. حاول مرة أخرى.');
  }
  return result;
}

function Inbox({ userId }: { userId: string }) {
  const query = useSearchParams();
  const adId = query.get('ad') ?? '';
  const selected = query.get('conversation') ?? '';
  const review = query.get('review') === '1';
  const viewKey = `${adId}:${selected}:${review}`;
  const [loaded, setLoaded] = useState<{ key: string; thread: Thread | null }>();
  const [inbox, setInbox] = useState<Conversation[]>([]);
  const [canReview, setCanReview] = useState(false);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);
  const thread = loaded?.key === viewKey ? loaded.thread : null;

  useEffect(() => {
    let active = true;
    setError('');
    setInbox([]);
    const inInbox = chatRequest<{ conversations: Conversation[]; canReview: boolean }>(`conversations${review ? '?review=1' : ''}`, userId);
    const fetchThread = async (): Promise<Thread | null> => {
      let id = selected;
      if (!id && adId && !review) {
        const result = await chatRequest<{ ad: { title: string }; conversation: Conversation | null }>(`ads/${encodeURIComponent(adId)}`, userId);
        if (!result.conversation) return { title: result.ad.title, conversation: null, messages: [] };
        id = result.conversation.id;
      }
      if (!id) return null;
      const result = await chatRequest<{ conversation: Conversation; messages: Message[] }>(`conversations/${encodeURIComponent(id)}/messages`, userId);
      return { ...result, title: result.conversation.ad.title };
    };
    inInbox.then(data => {
      if (active) {
        setInbox(data.conversations);
        setCanReview(data.canReview);
      }
    }).catch(reason => { if (active) setError(reason.message); }).then(() => active ? fetchThread() : null).then(value => {
      if (active) setLoaded({ key: viewKey, thread: value });
    }).catch(reason => {
      if (active) {
        setLoaded({ key: viewKey, thread: null });
        setError(reason.message);
      }
    });
    return () => { active = false; };
  }, [userId, adId, selected, review, reload, viewKey]);

  const participant = thread?.conversation
    ? [thread.conversation.buyer.id, thread.conversation.seller.id].includes(userId)
    : Boolean(thread && adId);

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-4 text-sm font-bold">
        <Link href="/messages" className="text-brand-700">رسائلي</Link>
        {canReview && <Link href="/messages?review=1" className="text-brand-700">مراجعة محادثات الموقع</Link>}
        <button type="button" className="text-brand-700" onClick={() => setReload(value => value + 1)}>تحديث الرسائل</button>
      </div>
      {error && <p role="alert" className="mb-4 text-sm text-red-700">{error}</p>}
      <div className="grid gap-4 md:grid-cols-[16rem_1fr]">
        <nav aria-label={review ? 'محادثات الموقع' : 'محادثاتي'} className="card-surface space-y-2 bg-surface p-4">
          <h2 className="font-bold">{review ? 'محادثات الموقع' : 'محادثاتي'}</h2>
          {inbox.length === 0 && <p className="text-sm text-muted">لا توجد محادثات.</p>}
          {inbox.map(item => (
            <Link key={item.id} href={`/messages?${review ? 'review=1&' : ''}conversation=${item.id}`} aria-current={thread?.conversation?.id === item.id ? 'page' : undefined}
              className="block rounded-xl border border-line px-3 py-2 text-sm aria-[current=page]:bg-brand-50">
              <span className="block font-bold">{item.ad.title}</span>
              <span className="text-muted">{review ? `${item.buyer.fullName} · ${item.seller.fullName}` : (item.buyer.id === userId ? item.seller.fullName : item.buyer.fullName)}</span>
            </Link>
          ))}
        </nav>
        <section className="card-surface min-w-0 space-y-4 bg-surface p-5">
          {thread ? (
            <>
              <Link className="font-bold text-brand-700" href={`/ads/${thread.conversation?.ad.id ?? adId}`}>{thread.title}</Link>
              {thread.messages.length === 0 && <p className="text-sm text-muted">لم تُرسل أي رسائل بعد.</p>}
              <ol className="space-y-3" aria-label="الرسائل">
                {thread.messages.map(message => {
                  const own = message.senderId === userId;
                  const sender = message.senderId === thread.conversation?.buyer.id ? thread.conversation.buyer.fullName : thread.conversation?.seller.fullName;
                  return <li key={message.id} className={`w-fit max-w-[90%] rounded-xl px-4 py-2 text-sm ${own ? 'ms-auto bg-brand-700 text-white' : 'bg-page'}`}>
                    <p className="mb-1 text-xs font-bold">{own ? 'أنت' : sender}</p>
                    <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{message.content}</p>
                  </li>;
                })}
              </ol>
              {participant && !review && <Composer key={viewKey} onSend={async content => {
                const conversation = thread.conversation;
                if (conversation) {
                  const message = await chatRequest<Message>(`conversations/${conversation.id}/messages`, userId, content);
                  setLoaded(current => current?.key === viewKey && current.thread
                    ? { key: viewKey, thread: { ...current.thread, messages: [...current.thread.messages, message] } }
                    : current);
                } else {
                  const result = await chatRequest<{ conversation: Conversation; message: Message }>(`ads/${encodeURIComponent(adId)}/messages`, userId, content);
                  setLoaded(current => current?.key === viewKey
                    ? { key: viewKey, thread: { conversation: result.conversation, messages: [result.message], title: result.conversation.ad.title } }
                    : current);
                  setInbox(items => [result.conversation, ...items.filter(item => item.id !== result.conversation.id)]);
                }
              }} />}
            </>
          ) : <p className="text-sm text-muted">{loaded?.key === viewKey ? 'اختر محادثة لعرضها.' : 'جارٍ تحميل الرسائل…'}</p>}
        </section>
      </div>
    </>
  );
}

function Composer({ onSend }: { onSend: (content: string) => Promise<void> }) {
  const [content, setContent] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (sending || !content.trim()) return;
    setSending(true);
    setError('');
    try {
      await onSend(content.trim());
      setContent('');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'تعذّر إرسال الرسالة.');
    } finally {
      setSending(false);
    }
  }
  return <form onSubmit={submit} className="space-y-2 border-t border-line pt-4">
    <label htmlFor="message" className="sr-only">رسالتك</label>
    <textarea id="message" maxLength={2000} value={content} onChange={event => setContent(event.target.value)}
      placeholder="اكتب رسالتك" className="w-full rounded-xl border border-line bg-page p-3 text-sm" rows={2} />
    {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    <button disabled={sending || !content.trim()} className="rounded-xl bg-brand-700 px-5 py-2 text-sm font-bold text-white disabled:opacity-50">إرسال</button>
  </form>;
}

export default function MessagesPage() {
  const userId = useSyncExternalStore(subscribeToAccountSession, () => {
    const session = getAccountSession();
    return session.accessToken ? session.userId : null;
  }, () => null);
  return <main className="mx-auto max-w-6xl space-y-4 px-4 py-10">
    <h1 className="text-2xl font-extrabold text-brand-700">الرسائل الخاصة</h1>
    <p className="text-sm text-muted">يمكن لطرفَي المحادثة وصاحب الموقع الاطّلاع على الرسائل.</p>
    {userId
      ? <Suspense fallback={<p>جارٍ تحميل الرسائل…</p>}><Inbox key={userId} userId={userId} /></Suspense>
      : <Link href="/auth" target="_blank" rel="noopener noreferrer" className="font-bold text-brand-700">سجّل الدخول لعرض رسائلك</Link>}
  </main>;
}
