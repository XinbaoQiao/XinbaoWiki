'use client';

import { thumbnailSrcSet } from '@/lib/thumbnail';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { WikiLink } from '@/components/WikiLink';
import { selectTopic, setGuideLocation, useGuideLocation, useSubareaAnchor } from '@/lib/guide-location';
import type { Diagram, Guide } from '@/lib/research-guide';
import s from './ResearchGuide.module.css';

// Each symbol illustrates a question in the guide. The adjacent text supplies
// its accessible name and remains usable for entries without custom artwork.
function TopicSymbol({ id }: { id: string }) {
  const accent = 'var(--link-resource)';
  const tint = 'color-mix(in srgb, currentColor 13%, var(--wiki-bg))';
  function drawing() {
    switch (id) {
      case 'ai-for-networks':
        return <>
          <path d="M10 20h7c8 0 7 12 16 12h13c5 0 8-5 8-10" strokeDasharray="3 4" />
          <path d="M10 20h7c8 0 7-12 16-12h11q10 0 10 12m-5-4 5 5 5-5" stroke={accent} />
          <rect x="3" y="15" width="10" height="10" rx="2" fill={tint} />
          <rect x="31" y="4" width="9" height="8" rx="1.5" fill={tint} />
          <path d="m31 28 8 8m-8 0 8-8" />
        </>;
      case 'networks-for-ai':
        return <>
          <path d="m13 26 13-14m12 0 13 14M19 31h26" />
          <path d="m17 12 9 0 0 8m18 4 8 3 0-9M26 26l-6 5 6 5" stroke={accent} />
          <path d="m32 3 8 4v8l-8 4-8-4V7z" fill={tint} />
          <path d="m24 7 8 4 8-4m-8 4v8" />
          <rect x="3" y="25" width="13" height="10" rx="2" fill={tint} />
          <rect x="48" y="25" width="13" height="10" rx="2" fill={tint} />
        </>;
      case 'data-acquisition':
        return <>
          <path d="M13 19 8 31v4h48v-4l-5-12M8 27h15l4 5h10l4-5h15" fill={tint} />
          <path d="M23 4h14l5 5v13H23z" fill="var(--wiki-bg)" />
          <path d="M36 4v6h6M28 12h4m-4 5h8" />
          <path d="M13 5v10m-4-4 4 4 4-4m34-6v10m-4-4 4 4 4-4" stroke={accent} />
        </>;
      case 'data-use':
        return <>
          <path d="M32 4v31m-11 1h22M9 12l46-5M7 26l6-14 7 14m24-4 6-14 7 14" />
          <path d="M3 26h21a11 8 0 0 1-21 0Zm37-4h21a11 8 0 0 1-21 0Z" fill={tint} />
          <path d="m32 5 5 5-5 5-5-5Z" fill="var(--wiki-bg)" stroke={accent} />
        </>;
      case 'data-deletion':
        return <>
          <path d="M5 7h22M5 16h14M5 25h9M5 35h52" />
          <path d="M35 35h-9l-9-9 20-21a4 4 0 0 1 6 0l10 10a4 4 0 0 1 0 5L38 35Z" fill={tint} />
          <path d="m27 16 17 17M22 25l7-7" stroke={accent} />
        </>;
      case 'reliability':
        return <>
          <path d="M32 3q8 6 19 7c0 14-5 22-19 27C18 32 13 24 13 10q11-1 19-7Z" fill={tint} />
          <path d="m24 19 6 6 11-12" stroke={accent} strokeWidth="3" />
        </>;
      case 'interpretability':
        return <>
          <path d="M41 27 53 37" strokeWidth="5" />
          <circle cx="29" cy="17" r="14" fill={tint} />
          <path d="m20 22 6-7 6 4 6-8" stroke={accent} />
          <path d="M33 11h5v5" stroke={accent} />
        </>;
      case 'controllability':
        return <>
          <path d="M10 9h44M10 20h44M10 31h44" />
          <rect x="17" y="5" width="9" height="8" rx="2" fill={tint} />
          <rect x="38" y="16" width="9" height="8" rx="2" stroke={accent} fill="var(--wiki-bg)" />
          <rect x="23" y="27" width="9" height="8" rx="2" fill={tint} />
        </>;
      default:
        return <path d="m14 13 18-9 18 9-18 9zM14 20l18 9 18-9M14 27l18 9 18-9" />;
    }
  }
  return (
    <svg aria-hidden="true" className={s.symbol} viewBox="0 0 64 40" fill="none" stroke="currentColor"
      strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      {drawing()}
    </svg>
  );
}

export function ResearchGuide({ guide, language, introductions }: {
  guide: Guide;
  language: 'zh' | 'en';
  introductions: string[];
}) {
  const { areas, entries, problems } = guide;
  const query = useGuideLocation();
  const subarea = useSubareaAnchor();
  const router = useRouter();
  const list = useRef<HTMLOListElement>(null);

  // Preserve each reader's open sections on Back and when switching language.
  // The native disclosures also work before hydration and without JavaScript.
  useEffect(() => {
    const [key] = query.split('.');
    // Old bookmarks selected an illustration on the overview. Its article now owns it.
    if (Object.hasOwn(problems, key)) {
      if (query !== key && !(problems[key].comparison && query === key + '.alternate')) return;
      const url = new URL(entries[key].href, window.location.origin);
      url.searchParams.set('guide', query);
      url.hash = 'problem-heading';
      router.replace(url.pathname + url.search + url.hash);
      return;
    }
    const selected = query.split(',');
    const anchor = subarea ? document.getElementById(subarea.slice(1)) : null;
    list.current?.querySelectorAll('details').forEach((details, index) => {
      details.open = selected.includes(areas[index].slug) || details.contains(anchor);
    });
  }, [areas, entries, problems, query, router, subarea]);

  useEffect(() => {
    if (subarea) document.getElementById(subarea.slice(1))?.scrollIntoView({ block: 'start' });
  }, [subarea]);

  function rememberSections() {
    const groups = list.current?.querySelectorAll('details');
    if (!groups) return;
    const url = new URL(window.location.href);
    // An anchored subarea already opens its parent. Do not duplicate it in the query.
    const anchored = document.getElementById(url.hash.slice(1))?.closest('details');
    const selected = areas.filter((_, index) => groups[index].open && groups[index] !== anchored);
    const value = selected.map(area => area.slug).join(',');
    if (anchored && !anchored.open) url.hash = '';
    else if (value === (url.searchParams.get('guide') || '')) return;
    setGuideLocation(value, url);
  }

  return (
    <ol role="list" ref={list} className={s.guide} data-research-guide="">
      {areas.map((area, index) => {
        const entry = entries[area.slug];
        const count = area.subareas.length;
        const countLabel = language === 'zh' ? count + ' 个研究子方向' : count + (count === 1 ? ' subarea' : ' subareas');
        const names = area.subareas.map(topic => topic.label).join(language === 'zh' ? '、' : ', ');
        return (
          <li className={s.area} key={area.slug} data-guide-area={area.slug}>
            <div className={s.intro}>
              {entry.image && <img fetchPriority="low" srcSet={thumbnailSrcSet(entry.image)} src={entry.image} alt={entry.alt} width="112" height="112" decoding="async" />}
              <h3><WikiLink href={entry.href} className="wiki-subject-research">{area.label}</WikiLink></h3>
              <p>{introductions[index]}</p>
            </div>
            <details onToggle={rememberSections}>
              <summary aria-label={countLabel + (language === 'zh' ? '，' : ', ') + names}>
                <span className={s.topics}>
                  {area.subareas.map(row => (
                    <span key={row.id}><TopicSymbol id={row.id} />{row.label}</span>
                  ))}
                </span>
              </summary>
              {area.subareas.map(row => {
                const art = entries[row.image];
                return <section className={s.subarea} id={row.id} key={row.id} data-subarea={row.id}>
                  {art.image && <img loading="lazy" fetchPriority="low" srcSet={thumbnailSrcSet(art.image)} src={art.image} alt={art.alt} width="104" height="104" decoding="async" />}
                  <div>
                    <h4>{row.label}</h4>
                    <p>{row.overview}</p>
                    <div className={s.problems}>
                      {row.example && <WikiLink className="wiki-subject-research" href={entries[row.id].href}>{row.example}</WikiLink>}
                      {row.problems.map(key =>
                        <WikiLink key={key} className="wiki-subject-research" href={entries[key].href}>
                          {problems[key].heading}
                        </WikiLink>
                      )}
                    </div>
                  </div>
                </section>;
              })}
            </details>
          </li>
        );
      })}
    </ol>
  );
}

export function ProblemIllustration({ diagram, slug, language }: { diagram: Diagram; slug: string; language: 'zh' | 'en' }) {
  const { problem, artwork } = diagram;
  const selection = useGuideLocation();
  const alternate = selection === slug + '.alternate';
  const steps = alternate && problem.comparison ? [problem.steps[0], ...problem.comparison.steps] : problem.steps;
  return (
    <section className={s.guide} data-problem={slug} aria-labelledby="problem-heading">
      <h2 id="problem-heading">{problem.heading}</h2>
      {problem.comparison && (
        <div className={s.scenarios} data-comparison="" role="group" aria-label={language === 'zh' ? '比较筛选方式' : 'Compare filters'}>
          {problem.comparison.labels.map((label, i) => (
            <button key={label} type="button" aria-pressed={alternate === (i === 1)}
              aria-controls="guide-steps" onClick={() => selectTopic(slug, i === 1)}>{label}</button>
          ))}
        </div>
      )}
      <div id="guide-steps" className={s.steps} data-parallel={!!problem.parallel} aria-live="polite">
        {steps.map((step, index) => {
          const art = artwork[step.image];
          return (
            <div className={s.frame} key={step.image}>
              {art.image && <img fetchPriority="low" srcSet={thumbnailSrcSet(art.image)} src={art.image} alt={art.alt} width="144" height="144" decoding="async" loading="lazy" />}
              <div><strong>{step.title}</strong><span>{step.text}</span></div>
              {!problem.parallel && index < steps.length - 1 &&
                <svg className={s.arrow} viewBox="0 0 32 16" fill="none" aria-hidden="true">
                  <path d="M1 8h29m-7-6 7 6-7 6" stroke="currentColor" strokeWidth="1.5"/>
                </svg>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
