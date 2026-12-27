'use client';

import { thumbnailSrcSet } from '@/lib/thumbnail';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { WikiLink } from '@/components/WikiLink';
import { selectTopic, setGuideLocation, useGuideLocation, useSubareaAnchor } from '@/lib/guide-location';
import type { Diagram, Guide } from '@/lib/research-guide';
import s from './ResearchGuide.module.css';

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
        return (
          <li className={s.area} key={area.slug} data-guide-area={area.slug}>
            <div className={s.intro}>
              {entry.image && <img fetchPriority="low" srcSet={thumbnailSrcSet(entry.image)} src={entry.image} alt={entry.alt} width="112" height="112" decoding="async" />}
              <h3><WikiLink href={entry.href} className="wiki-subject-research">{area.label}</WikiLink></h3>
              <p>{introductions[index]}</p>
            </div>
            <details onToggle={rememberSections}>
              <summary>
                {language === 'zh' ? count + ' 个研究子方向' : count + (count === 1 ? ' subarea' : ' subareas')}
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
