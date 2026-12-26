import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { ArticleTabs } from '@/components/ArticleTabs';
import { LanguageToggle, SitePalette } from '@/components/LanguageToggle';
import { SiteCharacterOceanHost } from '@/components/SiteCharacterOceanHost';
import { Sidebar } from '@/components/Sidebar';
import { SiteIndexLink, FooterNote } from '@/components/SiteIndexLink';
import footer from '@/components/SiteIndexLink.module.css';
import { WikiSearch } from '@/components/WikiSearch';
import { SiteActivityRecorder } from '@/components/SiteActivityRecorder';
import { WikiLink } from '@/components/WikiLink';
import { pathWithBasePath } from '@/lib/wiki';
import { siteConfig } from '@/lib/site-config';
import { ViewTransitions } from 'next-view-transitions';
import { siteAppearanceBootstrapScript } from '@/lib/site-palette';
import './globals.css';


const sitePaletteIcons = {
  text: pathWithBasePath('/mywiki-icon.webp'),
  blue: pathWithBasePath('/site-icons/mywiki-blue.webp'),
  gold: pathWithBasePath('/site-icons/mywiki-gold.webp'),
  rose: pathWithBasePath('/site-icons/mywiki-gold.webp'),
  green: pathWithBasePath('/site-icons/mywiki-green.webp'),
  violet: pathWithBasePath('/site-icons/mywiki-blue.webp'),
  charcoal: pathWithBasePath('/site-icons/mywiki-charcoal.webp')
};

const siteDescription = siteConfig.description;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://example.com'),
  title: {
    default: 'MyWiki',
    template: '%s | MyWiki'
  },
  description: siteDescription,
  alternates: {
    canonical: '/',
    types: {
      'application/atom+xml': '/feed.xml'
    }
  },
  icons: { icon: sitePaletteIcons.blue },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'MyWiki',
    title: 'MyWiki',
    description: siteDescription
  },
  twitter: {
    card: 'summary',
    title: 'MyWiki',
    description: siteDescription
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content'
};

// Short ISR window so static HTML can be served stale-while-revalidate.
// API routes stay force-dynamic and are not affected.
export const revalidate = 60;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  // Visitors default to mixed/auto palette. Shared wallpaper stays available for
  // opt-in through SitePalette's existing /api/site-activity/wallpaper/ fetch, so
  // this layout does not block document TTFB on Redis and can be statically cached.
  const sharedDataset = { 'data-site-custom-bg': 'off' } as Record<string, string>;

  return (
    <ViewTransitions>
      <html lang="en" {...sharedDataset} suppressHydrationWarning>
        <head>
          <script id="site-appearance-bootstrap" dangerouslySetInnerHTML={{ __html: siteAppearanceBootstrapScript() }} />

        </head>
        <body>

          <SiteActivityRecorder />
          <SiteCharacterOceanHost />
          <a className="skip-to-content" href="#main-content">Skip to content / 跳到正文</a>
          <SitePalette icons={sitePaletteIcons} />
          <header className="wiki-topbar">
            <div className="wiki-topbar-inner">
              <WikiLink className="wiki-logo" href={pathWithBasePath('/')}>
                <span className="wiki-logo-word">MyWiki</span>
                <span className="wiki-logo-subtitle">{siteConfig.subtitle}</span>
              </WikiLink>
              <div className="wiki-topbar-controls">
                <WikiSearch hideOnPortal />
                <LanguageToggle />
              </div>
            </div>
          </header>
          <ArticleTabs />
          <div className="wiki-shell">
            <Sidebar />
            <main className="wiki-main" id="main-content">{children}</main>
          </div>
          <footer className="wiki-footer">
            <FooterNote />
            <p className={footer.links}>
              <SiteIndexLink />
              {' · '}
              {siteConfig.footerLinks.map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? ' · ' : null}
                  <a className="external" href={link.href} {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{link.label}</a>
                </span>
              ))}
            </p>
          </footer>
        </body>
      </html>
    </ViewTransitions>
  );
}
