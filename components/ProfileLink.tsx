import { WikiHrefLink } from '@/components/WikiHrefLink';

type Language = 'en' | 'zh';

export function profileHref(language: Language) {
  return language === 'zh' ? '/wiki/Qiao_Xinbao_zh/' : '/wiki/Xinbao_Qiao/';
}

// These surfaces share plain text with feeds, PDF data and the chat welcome message.
// Keep the text intact for those consumers and link the name only in the rendered page.
export function ProfileLink({ language, text }: { language: Language; text: string }) {
  const name = language === 'zh' ? '乔鑫宝' : 'Xinbao Qiao';
  const start = text.indexOf(name);
  if (start < 0) return text;
  return (
    <>
      {text.slice(0, start)}
      <WikiHrefLink href={profileHref(language)} className="wiki-profile-link">{name}</WikiHrefLink>
      {text.slice(start + name.length)}
    </>
  );
}
