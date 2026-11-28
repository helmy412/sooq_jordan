'use client';

import { useState } from 'react';

interface ChatMessageItem {
  id: string;
  senderName: string;
  isMe: boolean;
  content: string;
  timeLabel: string;
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<ChatMessageItem[]>([
    {
      id: 'm-1',
      senderName: 'معرض الشمال للسيارات (إربد)',
      isMe: false,
      content: 'أهلاً بك أخي، سيارة كيا نيرو 2022 هايبرد موجودة في إربد وفحصها 7 جيد كامل.',
      timeLabel: '10:30 ص',
    },
    {
      id: 'm-2',
      senderName: 'أنت',
      isMe: true,
      content: 'هل السعر 15,000 دينار أردني قابل للتفاوض بعد المعاينة والفحص؟',
      timeLabel: '10:32 ص',
    },
    {
      id: 'm-3',
      senderName: 'معرض الشمال للسيارات (إربد)',
      isMe: false,
      content: 'نعم إن شاء الله يوجد سعة بسيطة للجادين بعد المعاينة في مدينة إربد.',
      timeLabel: '10:34 ص',
    },
  ]);

  const [newMessage, setNewMessage] = useState('');

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        senderName: 'أنت',
        isMe: true,
        content: newMessage.trim(),
        timeLabel: 'الآن',
      },
    ]);
    setNewMessage('');
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-brand-50 text-brand-700 mb-2">
          Socket.IO Real-Time Chat · المحادثات الفورية
        </span>
        <h1 className="text-2xl font-extrabold text-brand-700">
          الرسائل والمحادثات المباشرة بين البائع والمشتري
        </h1>
      </div>

      <div className="card-surface bg-surface overflow-hidden grid grid-cols-1 md:grid-cols-3 min-h-[480px]">
        {/* Conversations Sidebar */}
        <div className="border-l border-line bg-page p-4 space-y-3">
          <div className="text-xs font-extrabold text-muted px-2">المحادثات النشطة</div>
          <div className="p-3.5 rounded-xl bg-brand-50 border border-brand-500/40 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-brand-700">
                معرض الشمال للسيارات
              </span>
              <span className="text-[11px] text-muted">إربد</span>
            </div>
            <div className="text-xs font-bold text-content">
              كيا نيرو 2022 هايبرد · 15,000 د.أ
            </div>
            <div className="text-[11px] text-muted truncate">
              نعم إن شاء الله يوجد سعة بسيطة للجادين...
            </div>
          </div>
        </div>

        {/* Active Chat Thread */}
        <div className="md:col-span-2 flex flex-col justify-between">
          {/* Header */}
          <div className="p-4 border-b border-line flex items-center justify-between bg-surface">
            <div>
              <div className="text-sm font-extrabold text-content">
                كيا نيرو 2022 هايبرد فحص كامل 7 جيد (15,000 د.أ)
              </div>
              <div className="text-xs text-muted">
                المعلن: معرض الشمال للسيارات · محافظة إربد · +962795551234
              </div>
            </div>
            <a
              href="https://wa.me/962795551234"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-brand-50 text-brand-700 border border-brand-500/30"
            >
              تواصل واتساب
            </a>
          </div>

          {/* Messages List */}
          <div className="p-5 space-y-3 flex-1 overflow-y-auto bg-page/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col max-w-md ${
                  msg.isMe ? 'mr-auto items-end' : 'ml-auto items-start'
                }`}
              >
                <div
                  className={`px-4 py-2.5 rounded-2xl text-xs font-semibold leading-relaxed ${
                    msg.isMe
                      ? 'bg-brand-700 text-white'
                      : 'bg-surface border border-line text-content'
                  }`}
                >
                  {msg.content}
                </div>
                <span className="text-[10px] text-muted mt-1 px-1">
                  {msg.senderName} · {msg.timeLabel}
                </span>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <form onSubmit={handleSend} className="p-3.5 border-t border-line bg-surface flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="اكتب رسالتك للمعلن هنا..."
              className="flex-1 rounded-xl border border-line bg-page px-4 py-2.5 text-xs font-semibold focus:outline-none focus:border-brand-500"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-brand-700 hover:bg-brand-800 text-white transition-colors"
            >
              إرسال
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
