'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { SlidingSelection } from '@/components/SlidingSelection';

// Avoid an empty frame at the handoff, even when the next paint is delayed.
const handoffOpacity = .12;

type Props = {
  chinese: boolean;
  header: ReactNode;
  rows: ReactNode[];
  years: string[];
  cofirst: boolean[];
};

export function PublicationTable({ chinese, header, rows, years, cofirst }: Props) {
  const [selected, selectYear] = useState('');
  const [page, setPage] = useState({ year: '', height: 0, offset: 0 });
  const list = useRef<HTMLDivElement>(null);
  const outgoing = useRef<{ animation: Animation; year: string } | null>(null);
  const options = ['', ...Array.from(new Set(years)).sort().reverse()];
  const visible = rows.map((_, i) => i).filter(i => !page.year || years[i] === page.year);
  const count = visible.length;

  // A filter is part of the list's address, not an extra Back step.
  useLayoutEffect(() => {
    function restore() {
      const year = new URLSearchParams(window.location.search).get('year');
      const valid = year && years.includes(year) ? year : '';
      selectYear(valid);
      setPage(current => current.year === valid && !outgoing.current
        ? current : { year: valid, height: 0, offset: 0 });
    }
    restore();
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, [years]);

  function filter(year: string) {
    const url = new URL(window.location.href);
    if (year) url.searchParams.set('year', year);
    else url.searchParams.delete('year');
    if (url.href !== window.location.href) {
      window.history.replaceState(null, '', url);
      window.dispatchEvent(new Event('publicationyearchange'));
    }
    selectYear(year);
    const root = list.current;
    const body = root?.querySelector('tbody');
    if (!root || !body?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPage({ year, height: 0, offset: 0 });
      return;
    }
    // Coalesce rapid clicks while the current page leaves. Only the final
    // destination enters, and there is never a second table of live links.
    if (outgoing.current) {
      outgoing.current.year = year;
      return;
    }
    if (year === page.year) return;
    const distance = Math.min(64, root.clientWidth * .105);
    const offset = (target: string) => Math.sign(options.indexOf(target) - options.indexOf(page.year)) * distance;
    const style = getComputedStyle(body);
    const animation = body.animate([
      { opacity: style.opacity, transform: style.transform },
      { opacity: handoffOpacity, transform: 'translateX(' + (-offset(year) * .6) + 'px)' }
    ], { duration: 115, easing: 'ease-in', fill: 'forwards' });
    outgoing.current = { animation, year };
    animation.onfinish = () => {
      const target = outgoing.current?.year;
      if (target === undefined) return;
      setPage({ year: target, height: root.getBoundingClientRect().height, offset: offset(target) });
    };
  }

  useLayoutEffect(() => {
    const root = list.current;
    const body = root?.querySelector('tbody');
    if (!root || !body) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const incoming: Animation[] = [];
    if (page.height && !motion.matches) {
      const height = root.getBoundingClientRect().height;
      const timing = { duration: 285, easing: 'cubic-bezier(.2, .72, .25, 1)' };
      if (Math.abs(page.height - height) > 1) {
        incoming.push(root.animate([{ height: page.height + 'px' }, { height: height + 'px' }], timing));
      }
      incoming.push(body.animate([
        { opacity: handoffOpacity, transform: 'translateX(' + page.offset + 'px)' },
        { opacity: 1, transform: 'translateX(0)' }
      ], timing));
    }
    const stop = () => {
      for (const animation of incoming) animation.cancel();
      if (outgoing.current) {
        outgoing.current.animation.onfinish = null;
        outgoing.current.animation.cancel();
        outgoing.current = null;
      }
    };
    const onPreferenceChange = () => {
      if (!motion.matches) return;
      const target = outgoing.current?.year;
      stop();
      if (target !== undefined) setPage({ year: target, height: 0, offset: 0 });
    };
    motion.addEventListener('change', onPreferenceChange);
    return () => {
      motion.removeEventListener('change', onPreferenceChange);
      stop();
    };
  }, [page]);

  return (
    <>
      <SlidingSelection className="publication-years" role="group" aria-label={chinese ? '按会议年份筛选' : 'Filter by conference year'}>
        {options.map(year => (
          <button key={year} data-publication-year={year} type="button" aria-pressed={year === selected} onClick={() => filter(year)}>
            {year || (chinese ? '全部' : 'All')}
          </button>
        ))}
        <span role="status">{chinese ? `${count} 篇` : `${count} ${count === 1 ? 'paper' : 'papers'}`}</span>
      </SlidingSelection>
      <div className="publication-results" ref={list} aria-busy={selected !== page.year} data-cofirst={visible.some(i => cofirst[i])}>
        <table>
          {header}
          <tbody inert={selected !== page.year}>{visible.map(i => rows[i])}</tbody>
        </table>
      </div>
    </>
  );
}
