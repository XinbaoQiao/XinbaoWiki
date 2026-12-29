import assert from 'node:assert/strict';
import fs from 'node:fs';
import sharp from 'sharp';
import matter from 'gray-matter';
import { getRecentSiteUpdates, siteUpdates, staticHomepageUpdatesAsOf } from '../lib/site-updates.ts';

const current = new Date('2026-10-19T03:00:00Z');
for (const language of ['en', 'zh']) {
  const recent = getRecentSiteUpdates(language, current);
  assert.equal(recent.length, 8);
  assert.equal(siteUpdates[language].length, 11, 'The full archive retains both 2022 milestones');
  assert.ok(!recent.some(item => item.dateTime.startsWith('2022-')));
  assert.ok(siteUpdates[language].some(item => item.dateTime === '2022-09'));
  assert.ok(getRecentSiteUpdates(language, new Date('2026-09-30T03:00:00Z')).some(item => item.dateTime === '2022-09'), 'A month-only event is retained while its month overlaps the window');
  assert.ok(!getRecentSiteUpdates(language, new Date('2026-10-01T03:00:00Z')).some(item => item.dateTime === '2022-09'), 'The same event leaves Latest Updates at the month boundary');
  assert.ok(getRecentSiteUpdates(language, new Date('2030-08-01T03:00:00Z')).some(item => item.dateTime === '2026-08-01'), 'An exact date is included on its fourth anniversary');
  assert.ok(!getRecentSiteUpdates(language, new Date('2030-08-02T03:00:00Z')).some(item => item.dateTime === '2026-08-01'), 'An exact date expires after its fourth anniversary');
  assert.deepEqual(getRecentSiteUpdates(language, new Date('2031-01-01T03:00:00Z')), [], 'A future empty window is supported');
  assert.ok(getRecentSiteUpdates(language, new Date('2025-01-01T03:00:00Z')).every(item => item.dateTime <= '2025-01-01'), 'Future events are excluded');
}
assert.deepEqual(getRecentSiteUpdates('en', current).map(item => item.dateTime), getRecentSiteUpdates('zh', current).map(item => item.dateTime));
const staticAsOf = staticHomepageUpdatesAsOf();
assert.match(staticAsOf, /^\d{4}-\d{2}-\d{2}T00:00:00\+09:00$/);
assert.ok(getRecentSiteUpdates('en', new Date(staticAsOf)).some((item) => item.dateTime === siteUpdates.en[0].dateTime), 'the static homepage stamp includes the latest published update');

for (const lang of ['en', 'zh']) {
  const acceptances = siteUpdates[lang].filter(item => item.dateTime === '2026-12-17');
  assert.equal(acceptances.length, 1);
  assert.equal(getRecentSiteUpdates(lang, new Date('2026-12-18T03:00:00Z')).find(item => item.papers?.length), acceptances[0], 'The first paper preview is the latest ICLR acceptance');
  assert.equal(getRecentSiteUpdates(lang, current).find(item => item.papers?.length).dateTime, '2026-09', 'The previous verified preview is still prioritized before the December acceptance exists');
  for (const item of acceptances) {
    assert.ok(item.title.includes('ICLR 2027'));
    assert.ok(item.title.includes('Decentralized Free-Support Wasserstein Barycenter'));
    assert.ok(item.title.includes('EviCon: How Evidence Quality Shapes Beneficial and Harmful Conformity in LLM-Based Multi-Agent Systems'));
    assert.equal(item.date, lang === 'en' ? 'Dec 2026' : '2026年12月');
    assert.deepEqual(item.papers.map(({ slug }) => slug), ['Decentralized_Free_Support_Wasserstein_Barycenter', 'EviCon'], 'Both author-cleared first pages retain the published order');
    assert.equal(item.papers[0].pageKind, undefined);
    assert.equal(item.papers[0].pdf, 'https://arxiv.org/pdf/2612.35021');
    assert.equal(item.papers[0].pdfKind, 'arxiv-preprint', 'The public arXiv download is distinct from the camera-ready cover');
    assert.equal(item.papers[1].pageKind, 'first-page', 'The unchanged EviCon snapshot is not identified as camera-ready');
    assert.equal(item.papers[1].pdf, undefined, 'No private EviCon PDF is exposed');
    for (const paper of item.papers) {
      const data = matter(fs.readFileSync('wiki/' + paper.slug + (lang === 'zh' ? '_zh' : '') + '.md', 'utf8')).data;
      assert.equal(data.title, paper.title, 'The disclosure uses the verified publication title');
      assert.equal(data.venue, 'ICLR 2027');
      if (paper.pdf) assert.ok(data.links.some(link => link.url === paper.pdf));
    }
    assert.ok(fs.existsSync(item.href.slice(1, -1) + '.md'));
  }
}
const papers = siteUpdates.en.flatMap(item => item.papers || []);
assert.equal(papers.length, 7);
assert.equal(papers.filter(paper => paper.pageKind === 'first-page').length, 1);
for (const item of siteUpdates.en) {
  const m = item.dateTime.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/);
  assert.ok(m);
  const [, year, month] = m;
  const short = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(Number(year), Number(month) - 1, 1)));
  assert.equal(item.date, short + ' ' + year, 'English month/year is uniform even when the exact day is known');
  const localized = siteUpdates.zh.find(update => update.dateTime === item.dateTime);
  assert.equal(localized?.date, year + '年' + Number(month) + '月', 'Chinese month/year is uniform even when the exact day is known');
}
const iclr = siteUpdates.en.find(item => item.dateTime === '2025-01');
const iclr2027Papers = siteUpdates.en.find(item => item.dateTime === '2026-12-17').papers;
assert.deepEqual(iclr.papers.map(paper => paper.slug), ['Hessian_Free_Online_Certified_Unlearning', 'DynFrs'], 'Shared acceptances retain the specified left-to-right paper order');
for (const paper of papers) {
  if (paper.pdf) assert.ok(new URL(paper.pdf).protocol === 'https:');
  else assert.equal(paper.slug, 'EviCon');
  const image = fs.readFileSync(`public${paper.image}`);
  const metadata = await sharp(image).metadata();
  assert.equal(metadata.format, 'webp');
  assert.equal(metadata.width, paper.width);
  assert.equal(metadata.height, paper.height);
  assert.ok(metadata.width >= 1200, 'A full-page preview remains readable when enlarged');
  assert.ok(fs.existsSync(`wiki/${paper.slug}.md`) && fs.existsSync(`wiki/${paper.slug}_zh.md`));
  if (iclr2027Papers.includes(paper)) {
    const thumb = await sharp('public' + paper.image.replace(/\.webp$/, '-720.webp')).metadata();
    assert.equal(thumb.width, 720);
    assert.equal(thumb.format, 'webp');
    assert.equal(metadata.exif, undefined);
    assert.equal(metadata.xmp, undefined);
  }
  let englishImage;
  for (const language of ['en', 'zh']) {
    const slug = language === 'zh' ? `${paper.slug}_zh` : paper.slug;
    const { data } = matter(fs.readFileSync(`wiki/${slug}.md`, 'utf8'));
    const highlight = data.paper_highlight;
    assert.ok(highlight?.tldr?.length >= 60, `${slug}: a substantive canonical TL;DR is required`);
    assert.ok(highlight.image.startsWith('/papers/') && highlight.image_alt);
    assert.equal(highlight.figures.length, 3, 'Every detailed card has three source-backed supporting images');
    assert.ok(!highlight.image_caption, 'Redundant teaser descriptions are omitted');
    const figure = await sharp(`public${highlight.image}`).metadata();
    assert.equal(figure.width, highlight.width);
    assert.equal(figure.height, highlight.height);
    assert.equal(figure.format, 'webp');
    assert.ok(figure.width >= 1000, 'Paper diagrams stay readable when opened at full size');
    for (const image of [...highlight.figures, ...(highlight.poster ? [highlight.poster] : [])]) {
      assert.ok(image.image.startsWith('/papers/') && image.image_alt);
      const media = await sharp(`public${image.image}`).metadata();
      assert.equal(media.width, image.width);
      assert.equal(media.height, image.height);
      assert.equal(media.format, 'webp');
      assert.ok(media.width >= 800, 'Supporting figures retain original labels for in-page enlargement');
    }
    assert.equal(Boolean(highlight.poster), ['When_Sample_Selection_Bias_Precipitates_Model_Collapse', 'Hessian_Free_Online_Certified_Unlearning', 'DynFrs'].includes(paper.slug), 'Use approved posters where available, otherwise a source-backed framework');
    if (iclr2027Papers.includes(paper)) {
      assert.equal(new Set([highlight.image, ...highlight.figures.map(({ image }) => image)]).size, 4, 'The new displays use four distinct, genuine figures');
      for (const { image } of [highlight, ...highlight.figures]) {
        const thumb = await sharp('public' + image.replace(/\.webp$/, '-720.webp')).metadata();
        assert.equal(thumb.width, 720, 'The original image has a responsive WebP sibling');
        assert.equal(thumb.format, 'webp');
      }
    }
    if (language === 'en') englishImage = highlight.image;
    else assert.equal(highlight.image, englishImage, 'Both languages use the same authoritative figure');
  }
}
console.log('Updates: rolling four-year boundaries, full bilingual archive, two new full showcases, five historic showcases and shared-acceptance order passed.');
