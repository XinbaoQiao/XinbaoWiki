'use client';

import { useRef } from 'react';
import { WikiLink } from '@/components/WikiLink';
import { selectTopic, useGuideLocation } from '@/lib/guide-location';
import type { Guide } from '@/lib/research-guide';
import s from './ResearchGuide.module.css';

export function ResearchGuide({ guide, language }: { guide: Guide; language: 'zh' | 'en' }) {
  const { topics, entries, areas, publications } = guide;
  const reading = useRef<HTMLElement>(null);
  const zh = language === 'zh';
  const [requested, variant] = useGuideLocation().split('.');
  const active = Object.hasOwn(topics, requested) ? requested : guide.initial;
  const area = areas.find(item => item.topics.includes(active))!;
  const topic = topics[active];
  const projects = new Map(topic.papers.map(key => {
    const { project } = publications[key];
    return [project.href, project.title];
  }));
  const alternate = variant === 'alternate' && !!topic.comparison;
  const steps = alternate && topic.comparison ? [topic.steps[0], ...topic.comparison.steps] : topic.steps;

  function link(slug: string, label?: string) {
    const entry = entries[slug];
    return <WikiLink className="wiki-subject-research" href={entry.href} titleMorphOrigin="body">
      {label ?? entry.title}
    </WikiLink>;
  }

  function choose(key: string) {
    selectTopic(key);
    // On small screens keep the controls in view and reveal the new question.
    const top = reading.current?.getBoundingClientRect().top;
    if (top !== undefined && top > window.innerHeight - 190) {
      window.scrollBy({ top: top - window.innerHeight * .46, behavior: 'instant' });
    }
  }

  function choice(key: string) {
    return (
      <button type="button" key={key} className={s.option} data-topic={key}
        aria-pressed={active === key} aria-controls="guide-reading" onClick={() => choose(key)}>
        <span>{topics[key].label}</span>
      </button>
    );
  }

  return (
    <div className={s.guide} data-research-guide="">
      <div className={s.areas} role="group" aria-label={zh ? '研究方向' : 'Research areas'}>
        {areas.map(item => (
          <button type="button" key={item.slug} data-guide-area={item.slug} className={s.area}
            onClick={() => selectTopic(item.initial)} aria-controls="guide-area"
            aria-pressed={item === area} aria-label={entries[item.slug].title}>
            {entries[item.slug].image && <img src={entries[item.slug].image} alt="" width="88" height="88" />}
            <span><strong>{item.label}</strong><small>{item.question}</small></span>
          </button>
        ))}
      </div>
      <div id="guide-area" className={s.scope}>
        <div aria-live="polite"><strong>{link(area.slug)}</strong>
          <span>{area.overview}</span>
        </div>
        <div className={s.topics} role="group" aria-label={zh ? '研究专题' : 'Research topics'}>
          {area.topics.map(choice)}
        </div>
      </div>
      <section ref={reading} className={s.reading} id="guide-reading" aria-labelledby="guide-question">
        <div className={s.breadcrumb}>
          {link(active, topic.label)}
          {topic.related && <><span aria-hidden="true"> × </span>{link(topic.related, topics[topic.related].label)}</>}
        </div>
        <h3 id="guide-question" aria-live="polite">{topic.question}</h3>
        {topic.comparison && (
          <div className={s.scenarios} data-comparison="" role="group" aria-label={zh ? '筛选依据' : 'Reference for filtering'}>
            {topic.comparison.labels.map((label, i) => (
              <button key={label} type="button" aria-pressed={alternate === (i === 1)}
                aria-controls="guide-steps" onClick={() => selectTopic(active, i === 1)}>{label}</button>
            ))}
          </div>
        )}
        <div id="guide-steps" className={s.steps} data-parallel={!!topic.parallel} aria-live="polite">
          {steps.map((step, index) => {
            const art = entries[step.image];
            return (
              <div className={s.frame} key={step.image}>
                {art.image && <img src={art.image} alt={art.alt} width="144" height="144" decoding="async" />}
                <div><strong>{step.title}</strong><span>{step.text}</span></div>
                {!topic.parallel && index < steps.length - 1 &&
                  <svg className={s.arrow} viewBox="0 0 32 16" fill="none" aria-hidden="true">
                    <path d="M1 8h29m-7-6 7 6-7 6" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>}
              </div>
            );
          })}
        </div>
        <div className={s.works} key={active}>
          <div className={s.projects}>
            <span>{zh ? '相关项目' : 'Projects'}</span>
            {[...projects].map(([href, title]) => <WikiLink className="wiki-subject-paper" key={href} href={href}>{title}</WikiLink>)}
          </div>
          <div className={s.workTitle}>{zh ? '代表论文' : 'Selected publications'}</div>
          {topic.papers.map(key => {
            const paper = publications[key];
            const note = guide.papers[key];
            return (
              <details key={key}>
                <summary><span>{note.label}</span><small>{paper.venue}</small></summary>
                <div className={s.finding}>
                  {note.text}
                  <WikiLink className="wiki-subject-paper" href={paper.href} titleMorphOrigin="body">{paper.title}</WikiLink>
                </div>
              </details>
            );
          })}
        </div>
      </section>
    </div>
  );
}
