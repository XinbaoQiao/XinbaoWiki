import { wikiSectionId } from '@/lib/wiki-outline';
import { getWikiPageBySlug, pathWithBasePath, toChineseSlug } from '@/lib/wiki';

type Step = { image: string; title: string; text: string };
type Problem = {
  label: string;
  heading: string;
  steps: Step[];
  comparison?: { labels: [string, string]; steps: Step[] };
  parallel?: boolean;
  papers: string[];
};
type Subarea = {
  id: string;
  label: string;
  overview: string;
  image: string;
  alt?: string;
  example?: string;
  problems: string[];
};
export type GuideSource = {
  areas: { slug: string; label: string; subareas: Subarea[] }[];
  problems: Record<string, Problem>;
  papers: Record<string, { label: string; text: string }>;
};
export type ProjectSource = { id: string; heading: string; label: string; problem: string; papers: string[] };
type Destination = { title: string; href: string };
export type ResearchProject = ProjectSource & {
  href: string;
  area: Destination;
  subarea?: Destination;
  topicLink: Destination;
  image?: string;
};
type Art = { image?: string; alt: string };
export type Guide = GuideSource & { entries: Record<string, Destination & Art> };
export type Diagram = {
  problem: Problem;
  artwork: Record<string, Art>;
};

function destination(key: string, language: 'en' | 'zh') {
  const slug = language === 'zh' ? toChineseSlug(key) : key;
  const page = getWikiPageBySlug(slug);
  if (!page || page.data.hidden) throw new Error('Invalid research guide target: ' + slug);
  const href = '/wiki/' + encodeURIComponent(page.slug) + '/';
  return { page, href };
}

export function subareaFor(guide: GuideSource, key: string, language: 'zh' | 'en') {
  const item = guide.areas.flatMap(area => area.subareas).find(row => row.problems.includes(key));
  return item && { title: item.label, href: pathWithBasePath('/wiki/' + (language === 'zh' ? 'Research_zh' : 'Research') + '/#' + item.id) };
}

// Only the attribution of a project depends on the hierarchy. Adding a new
// paper to an existing project never creates a subarea or a research problem.
export function researchProjects(language: 'en' | 'zh'): ResearchProject[] {
  const { page: directory } = destination('Projects', language);
  const projects = directory.data.research_projects ?? [];
  if (!projects.length) return [];
  const guide = destination('Research', language).page.data.research_guide;
  if (!guide) throw new Error('Missing research guide');
  return projects.map(project => {
    const { page, href } = destination(project.problem, language);
    const parent = getWikiPageBySlug(page.data.research_parent || '');
    const problem = guide.problems[project.problem];
    if (!parent || !problem) throw new Error('Missing placement for ' + project.problem);
    return {
      ...project,
      href: '/wiki/' + directory.slug + '/#project-' + project.id,
      area: { title: parent.data.short_title || parent.title, href: pathWithBasePath('/wiki/' + parent.slug + '/') },
      subarea: subareaFor(guide, project.problem, language),
      topicLink: { title: problem.heading, href: pathWithBasePath(href) },
      ...(page.data.image && { image: pathWithBasePath(page.data.image) })
    };
  });
}

export function resolveDiagram(problem: Problem, language: 'en' | 'zh'): Diagram {
  const artwork: Diagram['artwork'] = {};
  for (const step of [...problem.steps, ...(problem.comparison?.steps ?? [])]) {
    const { image, image_alt } = destination(step.image, language).page.data;
    artwork[step.image] = { image: image && pathWithBasePath(image), alt: image_alt || '' };
  }
  return { problem, artwork };
}

export function resolveResearchGuide(source: GuideSource | undefined, language: 'en' | 'zh'): Guide | undefined {
  if (!source) return;
  const entries: Guide['entries'] = {};
  const seen = new Set<string>();
  function add(key: string) {
    const { page, href } = destination(key, language);
    entries[key] = { href: pathWithBasePath(href), title: page.data.short_title || page.title, image: page.data.image && pathWithBasePath(page.data.image), alt: page.data.image_alt || '' };
  }
  for (const area of source.areas) {
    add(area.slug);
    for (const group of area.subareas) {
      if (group.example) {
        const { page } = destination(area.slug, language);
        const title = page.content.split('\n').find(line => line.startsWith('## ' + group.label));
        if (!title) throw new Error('No article section for ' + group.id);
        entries[group.id] = { ...entries[area.slug], href: entries[area.slug].href + '#' + wikiSectionId(title.slice(3)) };
      }
      if (group.image.startsWith('/topics/')) {
        entries[group.image] = { title: group.label, href: entries[area.slug].href, image: pathWithBasePath(group.image), alt: group.alt || '' };
      } else add(group.image);
    }
  }
  for (const group of source.areas.flatMap(area => area.subareas)) {
    for (const key of group.problems) {
      if (seen.has(key) || !source.problems[key]) throw new Error('Invalid research problem: ' + key);
      seen.add(key);
      add(key);
    }
  }
  if (seen.size !== Object.keys(source.problems).length) throw new Error('Unassigned research problem');
  return { ...source, entries };
}
