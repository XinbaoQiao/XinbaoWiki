'use client';

import { useState, type ReactNode } from 'react';

type Props = {
  chinese: boolean;
  header: ReactNode;
  rows: ReactNode[];
  years: string[];
};

export function PublicationTable({ chinese, header, rows, years }: Props) {
  const [selected, selectYear] = useState('');
  const options = [...new Set(years)].sort().reverse();
  const count = selected ? years.filter(year => year === selected).length : rows.length;
  return (
    <>
      <div className="publication-years" role="group" aria-label={chinese ? '按会议年份筛选' : 'Filter by conference year'}>
        {['', ...options].map(year => (
          <button key={year} type="button" aria-pressed={year === selected} onClick={() => selectYear(year)}>
            {year || (chinese ? '全部' : 'All')}
          </button>
        ))}
        <span role="status">{chinese ? `${count} 篇` : `${count} ${count === 1 ? 'paper' : 'papers'}`}</span>
      </div>
      <table>
        {header}
        <tbody>{rows.filter((_, index) => !selected || years[index] === selected)}</tbody>
      </table>
    </>
  );
}
