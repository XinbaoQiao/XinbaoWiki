'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { WikiLink } from '@/components/WikiLink';
import { selectTopic, useGuideLocation } from '@/lib/guide-location';
import type { Diagram, Guide } from '@/lib/research-guide';
import s from './ResearchGuide.module.css';

export function ResearchGuide({ guide }: { guide: Guide }) {
  const { areas, entries, problems } = guide;
  const query = useGuideLocation();
  const router = useRouter();
  // Old bookmarks selected an illustration on the overview. Its article now owns it.
  useEffect(() => {
    const [key] = query.split('.');
    if (!Object.hasOwn(problems, key)) return;
    if (query !== key && !(problems[key].comparison && query === key + '.alternate')) return;
    const url = new URL(entries[key].href, window.location.origin);
    url.searchParams.set('guide', query);
    url.hash = 'problem-heading';
    router.replace(url.pathname + url.search + url.hash);
  }, [entries, problems, query, router]);
  return (
    <div className={s.guide} data-research-guide="">
      {areas.map(area => (
        <section className={s.area} key={area.slug} data-guide-area={area.slug}>
          <h3><WikiLink href={entries[area.slug].href} className="wiki-subject-research">{area.label}</WikiLink></h3>
          {area.subareas.map(row => {
            const art = entries[row.image];
            return <section className={s.subarea} id={row.id} key={row.id} data-subarea={row.id}>
              {art.image && <img src={art.image} alt={art.alt} width="104" height="104" decoding="async" />}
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
        </section>
      ))}
    </div>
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
              {art.image && <img src={art.image} alt={art.alt} width="144" height="144" decoding="async" loading="lazy" />}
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
