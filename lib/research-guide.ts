import { getWikiPageBySlug, pathWithBasePath, toChineseSlug } from '@/lib/wiki';

type Step = { image: string; title: string; text: string };
type Topic = {
  label: string;
  question: string;
  steps: Step[];
  comparison?: { labels: [string, string]; steps: Step[] };
  related?: string;
  parallel?: boolean;
  papers: string[];
};

export type GuideSource = {
  areas: { slug: string; label: string; question: string; overview: string; topics: string[]; initial: string }[];
  initial: string;
  topics: Record<string, Topic>;
  papers: Record<string, { label: string; text: string }>;
};

export type ProjectSource = { id: string; heading: string; label: string; topic: string; papers: string[] };
export type ResearchProject = ProjectSource & {
  href: string;
  area: Destination;
  topicLink: Destination;
  image?: string;
};
type Destination = { title: string; href: string };
export type Guide = GuideSource & {
  entries: Record<string, Destination & { image?: string; alt: string }>;
  publications: Record<string, Destination & { venue: string; project: Destination }>;
};

function destination(key: string, language: 'en' | 'zh') {
  const slug = language === 'zh' ? toChineseSlug(key) : key;
  const page = getWikiPageBySlug(slug);
  if (!page || page.data.hidden) throw new Error('Invalid research guide target: ' + slug);
  const href = '/wiki/' + encodeURIComponent(page.slug) + '/';
  return { page, href };
}

// A project has a durable anchor and one primary topic. Projects and papers can
// also be cited as examples elsewhere without changing their canonical path.
export function researchProjects(language: 'en' | 'zh'): ResearchProject[] {
  const slug = language === 'zh' ? toChineseSlug('Projects') : 'Projects';
  const projects = getWikiPageBySlug(slug)?.data.research_projects ?? [];
  return projects.map(project => {
    const { page, href } = destination(project.topic, language);
    const parent = getWikiPageBySlug(page.data.research_parent || '');
    if (!parent) throw new Error('Missing area for ' + project.topic);
    const art = page.data.image;
    return {
      ...project,
      href: '/wiki/' + slug + '/#project-' + project.id,
      area: { title: parent.data.short_title || parent.title, href: pathWithBasePath('/wiki/' + parent.slug + '/') },
      topicLink: { title: page.data.short_title || page.title, href: pathWithBasePath(href) },
      ...(art && { image: pathWithBasePath(art) })
    };
  });
}

// The guide stores editorial relationships. Titles, images, and publication
// metadata always come from the linked article in the active language.
export function resolveResearchGuide(source: GuideSource | undefined, language: 'en' | 'zh'): Guide | undefined {
  if (!source) return;
  const entries: Guide['entries'] = {};
  const publications: Guide['publications'] = {};
  const projects = researchProjects(language);
  function addEntry(key: string) {
    if (entries[key]) return;
    const { page, href } = destination(key, language);
    const { image, image_alt, short_title } = page.data;
    entries[key] = {
      href, title: short_title || page.title, alt: image_alt || '',
      ...(image && { image: pathWithBasePath(image) })
    };
  }
  const keys = source.areas.flatMap(area => area.topics);
  if (new Set(keys).size !== keys.length || !keys.includes(source.initial) ||
      Object.keys(source.topics).some(key => !keys.includes(key))) {
    throw new Error('Check topic placement in the research guide');
  }
  for (const area of source.areas) addEntry(area.slug);
  if (source.areas.some(area => !area.topics.includes(area.initial))) throw new Error('Invalid area default');
  for (const key of keys) {
    const topic = source.topics[key];
    if (!topic || (topic.related && !keys.includes(topic.related))) throw new Error('Invalid research topic: ' + key);
    addEntry(key);
    for (const step of [...topic.steps, ...(topic.comparison?.steps ?? [])]) addEntry(step.image);
    for (const paper of topic.papers) {
      if (publications[paper]) continue;
      const { page, href } = destination(paper, language);
      if (!source.papers[paper] || typeof page.data.venue !== 'string') throw new Error('Invalid guide paper: ' + paper);
      const project = projects.find(item => item.papers.includes(paper));
      if (!project) throw new Error('Missing project for ' + paper);
      publications[paper] = {
        href, title: page.title, venue: page.data.venue,
        project: { href: project.href, title: project.label }
      };
    }
  }
  return { ...source, entries, publications };
}
