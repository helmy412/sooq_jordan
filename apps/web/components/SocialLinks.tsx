export const socialLinks = [
  { name: 'فيسبوك', href: 'https://www.facebook.com/profile.php?id=61597600418600', color: '#0866FF' },
  { name: 'إنستغرام', href: 'https://www.instagram.com/sooqjordan412/', color: 'radial-gradient(circle at 25% 100%, #FFDC80, #F56040 36%, #C13584 65%, #5851DB)' },
  { name: 'تيك توك', href: 'https://www.tiktok.com/@sooqjordan412', color: '#000000' },
  { name: 'سناب شات', href: 'https://www.snapchat.com/@sooqjordan412', color: '#FFFC00' },
  { name: 'يوتيوب', href: 'https://www.youtube.com/@sooqjordan412', color: '#FF0033' },
] as const;

const icons = {
  فيسبوك: <path fill="white" d="M14 22v-9h3l.5-4H14V7c0-1 .4-2 2-2h2V2.4C17.2 2.1 16 2 15 2c-3.2 0-5 1.9-5 5v2H7v4h3v9z" />,
  إنستغرام: <g fill="none" stroke="white" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.7" r=".9" fill="white" stroke="none" /></g>,
  'تيك توك': <>
    <path fill="#25F4EE" transform="translate(-.8 .65)" d="M14 2h3c.3 2.4 1.8 4 4 4.5v3.2a9 9 0 0 1-4-1.5V16a6 6 0 1 1-6-6v3.2a2.8 2.8 0 1 0 2.9 2.8z" />
    <path fill="#FE2C55" transform="translate(.8 .4)" d="M14 2h3c.3 2.4 1.8 4 4 4.5v3.2a9 9 0 0 1-4-1.5V16a6 6 0 1 1-6-6v3.2a2.8 2.8 0 1 0 2.9 2.8z" />
    <path fill="white" d="M14 2h3c.3 2.4 1.8 4 4 4.5v3.2a9 9 0 0 1-4-1.5V16a6 6 0 1 1-6-6v3.2a2.8 2.8 0 1 0 2.9 2.8z" />
  </>,
  'سناب شات': <path fill="white" stroke="#111" strokeWidth="1.4" strokeLinejoin="round" d="M12 3c-3 0-4.7 2.2-4.7 5v2.2l-1.7-.5c-1.3-.4-2 .9-.6 1.6l2 1c-.5 2-2 3.4-4 4.1-.8.3-.6 1.1.3 1.4l2.7.6.5 1.2 2.3-.1c1 0 1.8 1.5 3.2 1.5s2.2-1.5 3.2-1.5l2.3.1.5-1.2 2.7-.6c.9-.3 1.1-1.1.3-1.4-2-.7-3.5-2.1-4-4.1l2-1c1.4-.7.7-2-.6-1.6l-1.7.5V8C16.7 5.2 15 3 12 3z" />,
  يوتيوب: <path fill="white" d="M5 3.7v16.6c0 .8.9 1.3 1.6.9l14-8.3a1 1 0 0 0 0-1.8l-14-8.3c-.7-.4-1.6.1-1.6.9z" />,
};

export function SocialLinks() {
  return (
    <nav aria-label="حسابات سوق الأردن على منصات التواصل" className="flex flex-wrap gap-2">
      {socialLinks.map(({ name, href, color }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`سوق الأردن على ${name}`}
          title={name}
          className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-md hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-sm" style={{ background: color }}>
            <svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true">{icons[name]}</svg>
          </span>
        </a>
      ))}
    </nav>
  );
}
