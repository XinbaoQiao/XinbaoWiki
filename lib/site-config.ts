// Site configuration: the single place to personalise this wiki.
// Everything owner-specific (name, research areas, chat starters, contact) lives here.
// Values are plain data, so this file is safe to import from server and client components.
// Page slugs must match Markdown files in wiki/ (English) and wiki/*_zh.md (Chinese).

export type ConfigLanguage = 'en' | 'zh';
export type ConfigText = Record<ConfigLanguage, string>;

const env = (value: string | undefined, fallback: string) => value?.trim() || fallback;

/** Your name as shown in the homepage wordmark, metadata and chat copy. */
export const ownerName: ConfigText = {
  en: env(process.env.NEXT_PUBLIC_SITE_OWNER_NAME, 'Your Name'),
  zh: env(process.env.NEXT_PUBLIC_SITE_OWNER_NAME_ZH, '你的名字')
};

export const siteConfig = {
  ownerName,
  /** Small line under the site logo. */
  subtitle: 'The Academic Wiki',
  description: `Explore ${ownerName.en}'s research, publications, and academic journey through a connected bilingual wiki.`,
  /** Public contact address (used by the Email footer link). */
  contactEmail: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL, 'you@example.com'),
  /** Footer links, in order. Remove an entry to hide it; add Scholar, ORCID, etc. as needed. */
  footerLinks: [
    { label: 'Email', href: `mailto:${env(process.env.NEXT_PUBLIC_CONTACT_EMAIL, 'you@example.com')}` },
    { label: 'GitHub', href: 'https://github.com/your-username' }
  ],

  /**
   * Research areas: drive the sidebar "Research areas" group and the homepage directory.
   * Add, remove or rename entries; an entry whose page does not exist is skipped, and an empty group is hidden.
   */
  researchAreas: [
    { slug: 'Research_Area_1', label: { en: 'Research Area 1', zh: '研究方向一' } },
    { slug: 'Research_Area_2', label: { en: 'Research Area 2', zh: '研究方向二' } },
    { slug: 'Research_Area_3', label: { en: 'Research Area 3', zh: '研究方向三' } }
  ],
  /** Supporting concept pages listed after the research areas in the homepage directory. */
  concepts: [
    { slug: 'Example_Concept', label: { en: 'Example Concept', zh: '示例概念' } }
  ],
  /** Institutions and people; each list becomes a sidebar group and a directory group (hidden when empty). */
  education: [{ slug: 'Example_University', label: { en: 'Example Univ.', zh: '示例大学' } }],
  experience: [{ slug: 'Example_Lab', label: { en: 'Example Lab', zh: '示例实验室' } }],
  people: [{ slug: 'Example_Advisor', label: { en: 'Example Advisor', zh: '示例导师' } }],
  /** Featured papers in the homepage directory. */
  selectedPublications: ['Example_Paper'],

  /** Chat panel opening line and quick-start buttons. */
  chat: {
    en: {
      greeting: `AI answers draw on public pages about ${ownerName.en}. Check the sources for details.`,
      quickPrompts: [
        { id: 'research', message: `What are ${ownerName.en}’s research interests?` },
        { id: 'papers', message: 'Which papers should I start with?' },
        { id: 'projects', message: `What projects has ${ownerName.en} worked on?` },
        { id: 'contact', message: `How can I contact ${ownerName.en}?` }
      ]
    },
    zh: {
      greeting: `AI 根据本站公开资料回答有关${ownerName.zh}的问题。重要信息请核对原文。`,
      quickPrompts: [
        { id: 'research', message: `${ownerName.zh}的研究方向是什么？` },
        { id: 'papers', message: '有哪些代表性论文可以先看？' },
        { id: 'projects', message: `${ownerName.zh}做过哪些项目？` },
        { id: 'contact', message: `怎么联系${ownerName.zh}？` }
      ]
    }
  }
} as const;
