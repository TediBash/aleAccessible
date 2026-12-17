import React, { useEffect, useState } from 'react';
import { ViteReactSSG, type RouteRecord } from 'vite-react-ssg';
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  yellowBoxesList,
  scriptShowcasesList,
  profile,
  email,
  linkedin,
  notion,
} from './data/portfolioData';
import { blogPosts } from './data/blogData';
import type { TagType } from './models';
import '@fontsource/syne/600.css';
import '@fontsource/syne/700.css';
import '@fontsource/atkinson-hyperlegible/400.css';
import '@fontsource/atkinson-hyperlegible/700.css';
import '@fontsource/jetbrains-mono/400.css';
import './style.css';
import './luxury.css';

const origin = 'https://aleaccessibile-portfolio.tedi-bashuri.chatgpt.site';
const youtubeUrl = 'https://youtube.com/@aleaudiodescriber?si=kGkZzcrH8qZnUBzI';
const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;

function scrollToPageTop() {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, left: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' as ScrollBehavior : 'smooth' });
  }
}

/* ==========================================================================
   OFFICIAL BRAND & SOCIAL SVG LOGOS
   ========================================================================== */
function LinkedInLogo({ className = 'social-svg' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        fill="#FFFFFF"
        d="M7.12 9.48H4.36V19h2.76V9.48ZM5.74 8.21c.92 0 1.62-.71 1.62-1.61-.02-.92-.7-1.61-1.6-1.61-.92 0-1.62.69-1.62 1.61 0 .9.68 1.61 1.58 1.61h.02Zm13.9 4.98c0-2.89-1.54-4.24-3.6-4.24-1.66 0-2.4.91-2.82 1.55V9.48H10.5c.04.88 0 9.52 0 9.52h2.72v-5.32c0-.28.02-.57.1-.77.23-.57.75-1.16 1.62-1.16 1.15 0 1.6.88 1.6 2.16V19h2.74v-5.81Z"
      />
    </svg>
  );
}

function YouTubeLogo({ className = 'social-svg' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#FF0000"
        d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81Z"
      />
      <path fill="#FFFFFF" d="m9.55 15.57 6.27-3.57-6.27-3.57v7.14Z" />
    </svg>
  );
}

function PlatformLogoSVG({ id }: { id: string }) {
  switch (id) {
    case 'netflix':
      return (
        <svg viewBox="0 0 220 56" className="platform-logo-svg" aria-hidden="true">
          {/* Iconic Netflix N Ribbon + Wordmark */}
          <g transform="translate(8, 6)">
            <path d="M0 0h7.5v44H0z" fill="#B1060F" />
            <path d="M15 0h7.5v44H15z" fill="#B1060F" />
            <path d="M0 0h7.5l15 44H15z" fill="#E50914" />
          </g>
          <text
            x="44"
            y="39"
            fill="#E50914"
            fontFamily="'Syne', 'Arial Black', sans-serif"
            fontWeight="800"
            fontSize="30"
            letterSpacing="2.5"
          >
            NETFLIX
          </text>
        </svg>
      );
    case 'crunchyroll':
      return (
        <svg viewBox="0 0 240 56" className="platform-logo-svg" aria-hidden="true">
          {/* Official Crunchyroll Eye Emblem + Wordmark */}
          <g transform="translate(8, 8)">
            <circle cx="20" cy="20" r="19" fill="#F47521" />
            <circle cx="22.5" cy="20" r="14.5" fill="var(--surface)" />
            <circle cx="24.5" cy="21" r="9.5" fill="#F47521" />
            <circle cx="20.5" cy="16.5" r="3.2" fill="var(--surface)" />
          </g>
          <text
            x="56"
            y="36"
            fill="#F47521"
            fontFamily="'Atkinson Hyperlegible', sans-serif"
            fontWeight="700"
            fontSize="26"
            letterSpacing="-0.5"
          >
            crunchyroll
          </text>
        </svg>
      );
    case 'disney':
      return (
        <svg viewBox="0 0 220 60" className="platform-logo-svg" aria-hidden="true">
          <defs>
            <linearGradient id="disneyArc" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0063E5" stopOpacity="0.2" />
              <stop offset="65%" stopColor="#38BDF8" stopOpacity="1" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
            </linearGradient>
          </defs>
          {/* Shooting Star Arch */}
          <path
            d="M32 18 C 72 2, 138 2, 174 22"
            fill="none"
            stroke="url(#disneyArc)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="174" cy="22" r="2.5" fill="#38BDF8" />
          <text
            x="28"
            y="45"
            fill="currentColor"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontWeight="700"
            fontStyle="italic"
            fontSize="33"
            letterSpacing="0.5"
          >
            Disney
          </text>
          <text
            x="148"
            y="43"
            fill="#38BDF8"
            fontFamily="'Syne', sans-serif"
            fontWeight="700"
            fontSize="30"
          >
            +
          </text>
        </svg>
      );
    case 'paramount':
      return (
        <svg viewBox="0 0 245 60" className="platform-logo-svg" aria-hidden="true">
          {/* Paramount Mountain Peak & Stars */}
          <g transform="translate(8, 7)">
            <circle
              cx="23"
              cy="23"
              r="21"
              fill="none"
              stroke="#0064FF"
              strokeWidth="1.8"
              strokeDasharray="3 3"
            />
            <polygon points="23,7 7,37 39,37" fill="#0064FF" />
            <polygon points="23,12 14,30 23,26 32,30" fill="#60A5FA" />
          </g>
          <text
            x="60"
            y="40"
            fill="currentColor"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontStyle="italic"
            fontSize="26"
          >
            Paramount
          </text>
          <text
            x="198"
            y="39"
            fill="#0064FF"
            fontFamily="'Syne', sans-serif"
            fontWeight="800"
            fontSize="26"
          >
            +
          </text>
        </svg>
      );
    case 'prime':
    default:
      return (
        <svg viewBox="0 0 225 60" className="platform-logo-svg" aria-hidden="true">
          <text
            x="22"
            y="33"
            fill="currentColor"
            fontFamily="'Atkinson Hyperlegible', sans-serif"
            fontWeight="700"
            fontSize="25"
            letterSpacing="-0.4"
          >
            prime video
          </text>
          {/* Iconic Smile Arrow */}
          <path
            d="M44 42 Q 102 55 162 41"
            fill="none"
            stroke="#00A8E1"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M153 38 L 164 40 L 158 49"
            fill="none"
            stroke="#00A8E1"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/* ==========================================================================
   SPECTACULAR PLATFORMS SHOWCASE COMPONENT (Shared on Portfolio & Chi Sono)
   ========================================================================== */
function PlatformsShowcase() {
  const platforms = [
    {
      id: 'netflix',
      name: 'Netflix',
      accent: '#E50914',
      glow: 'rgba(229, 9, 20, 0.24)',
      role: 'Audio Description & CC',
      credits: 'The Witcher S1–S4 · Old Money · Off Track 1 & 2 · Bad Boas',
    },
    {
      id: 'crunchyroll',
      name: 'Crunchyroll',
      accent: '#F47521',
      glow: 'rgba(244, 117, 33, 0.24)',
      role: 'Closed Captions & Anime',
      credits: 'SPY × FAMILY · Chainsaw Man · Gachiakuta · Dorohedoro',
    },
    {
      id: 'disney',
      name: 'Disney+',
      accent: '#0063E5',
      glow: 'rgba(0, 99, 229, 0.26)',
      role: 'AD & Localization',
      credits: 'Streaming Catalogue · Disney-Pixar Luca (AD Research)',
    },
    {
      id: 'paramount',
      name: 'Paramount+',
      accent: '#0064FF',
      glow: 'rgba(0, 100, 255, 0.25)',
      role: 'Audio Description & SDH',
      credits: 'Feature Films · International Streaming Originals',
    },
    {
      id: 'prime',
      name: 'Amazon Prime Video',
      accent: '#00A8E1',
      glow: 'rgba(0, 168, 225, 0.25)',
      role: 'AD · SDH · Subtitles',
      credits: 'Global Series · Feature Releases & Documentaries',
    },
  ];

  return (
    <section className="ink-tools wide" lang="en" aria-labelledby="platforms-title">
      <div className="ink-section-header">
        <span className="eyebrow">CREDITS &amp; STREAMING ECOSYSTEM</span>
        <h2 id="platforms-title">
          Crafted For Major <span className="accent-gradient-text">Platforms</span>
        </h2>
        <p className="ink-section-sub">
          Over <strong>4,000+ minutes</strong> of professional Italian Audio Description,
          SDH, and Closed Captions delivered for the world’s leading streaming networks.
        </p>
      </div>

      <div className="ink-platforms-grid">
        {platforms.map((plat) => (
          <article
            key={plat.id}
            className="ink-platform-card"
            style={
              {
                '--plat-accent': plat.accent,
                '--plat-glow': plat.glow,
              } as React.CSSProperties
            }
          >
            <div className="ink-platform-top-line" aria-hidden="true" />
            <div className="ink-platform-logo-box" aria-label={plat.name}>
              <PlatformLogoSVG id={plat.id} />
            </div>
            <div className="ink-platform-meta">
              <span className="ink-platform-role">{plat.role}</span>
              <p className="ink-platform-credits">{plat.credits}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function SEO({ title, description }: { title: string; description: string }) {
  const loc = useLocation();
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="keywords"
        content="Audiodescrizione, Audiodescription Writer, Italian Audiodescriber, AD, SDH, SHD, CC, Accessibilità, Controllo Qualità Audiodescrizione"
      />
      <link rel="canonical" href={origin + loc.pathname} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={origin + loc.pathname} />
      <meta property="og:image" content={origin + '/images/cover.webp'} />
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          mainEntity: {
            '@type': 'Person',
            name: 'Alessia Bosio',
            alternateName: 'AleAccessibile',
            jobTitle: 'Italian Audio Description and CC writer',
            url: origin,
            sameAs: [linkedin, youtubeUrl, notion],
            knowsAbout: [
              'Audio description',
              'SDH',
              'CC',
              'Transcription',
              'EN>IT subtitles',
            ],
          },
        })}
      </script>
    </Helmet>
  );
}

function Layout() {
  const [light, setLight] = useState(false);
  const [large, setLarge] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const savedLight = localStorage.getItem('aa-light') === 'true';
    const savedLarge = localStorage.getItem('aa-large') === 'true';
    setLight(savedLight);
    setLarge(savedLarge);
    document.documentElement.setAttribute('data-theme', savedLight ? 'light' : 'dark');
    document.documentElement.classList.toggle('large-type', savedLarge);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.setAttribute('data-theme', light ? 'light' : 'dark');
    localStorage.setItem('aa-light', String(light));
  }, [light, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.classList.toggle('large-type', large);
    localStorage.setItem('aa-large', String(large));
  }, [large, hydrated]);

  useEffect(() => {
    if (!loc.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [loc.pathname, loc.key]);

  const toggleLarge = () => {
    setLarge((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('large-type', next);
      localStorage.setItem('aa-large', String(next));
      return next;
    });
  };

  const toggleTheme = () => {
    setLight((prev) => {
      const next = !prev;
      document.documentElement.setAttribute('data-theme', next ? 'light' : 'dark');
      localStorage.setItem('aa-light', String(next));
      return next;
    });
  };

  return (
    <>
      <a href="#main" className="skip">
        Salta al contenuto principale
      </a>
      <header className="nav">
        <Link
          className="brand"
          to="/"
          onClick={scrollToPageTop}
          aria-label="AleAccessibile — Torna in cima alla home"
        >
          <span className="brandmark" aria-hidden="true">
            a<span>)))</span>
          </span>
          <span>
            Ale<span className="yellow">Accessibile</span>
          </span>
        </Link>
        <nav aria-label="Navigazione principale">
          <NavLink to="/" end onClick={scrollToPageTop}>
            Portfolio
          </NavLink>
          <NavLink to="/chi-sono">Chi sono</NavLink>
          <NavLink to="/blog">Blog</NavLink>
          <a href={loc.pathname === '/' ? '#samples' : asset('/#samples')}>
            Script AD
          </a>
          <a
            href={loc.pathname === '/' ? '#contact' : asset('/#contact')}
            className="nav-cta-pill"
          >
            Contatti <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <div className="tools">
          <button
            type="button"
            onClick={toggleLarge}
            aria-pressed={large}
            aria-label={
              large
                ? 'Ripristina dimensione testo standard'
                : 'Ingrandisci tutto il testo della pagina'
            }
            title={large ? 'Testo standard' : 'Ingrandisci tutto il testo'}
          >
            A<span className="small-a">A</span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={light}
            aria-label={
              light
                ? 'Attiva tema cinematografico scuro'
                : 'Attiva tema chiaro'
            }
            title={
              light
                ? 'Passa al tema scuro cinematografico'
                : 'Passa al tema chiaro'
            }
          >
            {light ? '☾' : '☼'}
          </button>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer>
        <Link className="footer-brand" to="/" onClick={scrollToPageTop}>
          AleAccessibile<span className="yellow">.</span>
        </Link>
        <p>Alessia Bosio · Italian Audio Description &amp; CC writer · Turin, Italy</p>
        <a
          href={linkedin}
          target="_blank"
          rel="noreferrer"
          className="footer-social-link"
        >
          <LinkedInLogo className="footer-social-icon" />
          <span>LinkedIn ↗</span>
        </a>
        <a href={notion} target="_blank" rel="noreferrer">
          Portfolio su Notion ↗
        </a>
        <a href="#main" onClick={scrollToPageTop}>
          Torna all’inizio ↑
        </a>
      </footer>
    </>
  );
}

function Profile() {
  return (
    <section className="profile" aria-labelledby="profile-title" lang="en">
      <div className="profile-top">
        <h2 id="profile-title">
          <span aria-hidden="true">◉</span> Professional Profile
        </h2>
        <span className="profile-label">ITALIAN · CET</span>
      </div>
      <dl>
        {profile.map((row, i) => {
          const n = row.indexOf(':');
          return (
            <div className={i === 4 ? 'experience' : ''} key={row}>
              <dt>{row.slice(0, n)}</dt>
              <dd>{row.slice(n + 1).trim()}</dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact wide" id="contact">
      <div className="contact-card">
        <div className="contact-grid">
          <div className="contact-left">
            <span className="eyebrow">LET’S WORK TOGETHER</span>
            <h2 lang="en">
              How to contact <span className="accent-gradient-text">me.</span>
            </h2>
            <div lang="en" className="contact-copy">
              <p>
                I am available for freelance audio description, transcription, CC,
                SDH, and English/German into Italian subtitle translation projects
                (series, film, animation).
              </p>
              <p>
                Happy to complete test assignments or provide references upon
                request.
              </p>
            </div>
            <a className="email" href={'mailto:' + email}>
              <span>{email}</span> <span aria-hidden="true">↗</span>
            </a>
            <div className="contact-bottom">
              <span>📍 Turin, Piedmont, Italy · Time zone: CET</span>
            </div>
          </div>

          {/* Prominent LinkedIn & YouTube Action Cards */}
          <div className="contact-social-panel">
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="linkedin-featured-card"
              aria-label="Visita il profilo LinkedIn ufficiale di Alessia Bosio (si apre in una nuova scheda)"
            >
              <div className="linkedin-card-header">
                <LinkedInLogo className="linkedin-big-logo" />
                <span className="linkedin-connect-pill">
                  Connect on LinkedIn <span aria-hidden="true">↗</span>
                </span>
              </div>
              <div className="linkedin-card-body">
                <strong>Alessia Bosio</strong>
                <span>
                  Italian Audio Description Writer &amp; SDH Subtitler 🎬 Audiovisual
                  Accessibility Expert
                </span>
                <small>Torino, Piemonte, Italia · 500+ connections</small>
              </div>
            </a>

            <a
              href={youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="youtube-featured-card"
              aria-label="Visita il canale YouTube @aleaudiodescriber di Alessia Bosio (si apre in una nuova scheda)"
            >
              <YouTubeLogo className="youtube-big-logo" />
              <div>
                <strong>@aleaudiodescriber</strong>
                <span>Watch Audio Description works &amp; reels on YouTube ↗</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<'ALL' | TagType>('ALL');

  return (
    <div className="inkspire-portfolio">
      <SEO
        title="Alessia Bosio (AleAccessibile) | Italian Audiodescriber, AD Writer & SDH Specialist"
        description="Portfolio di Alessia Bosio: audiodescrizione italiana, SDH, CC e traduzione EN>IT. Progetti, 11 estratti di scrittura e contatti."
      />

      <section className="luxury-hero" lang="en" aria-labelledby="luxury-title">
        <div className="luxury-atmosphere" aria-hidden="true" />
        <div className="luxury-hero-grid wide">
          <div className="luxury-copy">
            <div className="luxury-kicker"><span /> THE ART OF AUDIOVISUAL ACCESSIBILITY</div>
            <p className="luxury-statement">Cinema.<br/>In every <em className="accent-gradient-text">word.</em></p>
            <h1 id="luxury-title">Alessia Bosio <span>is AleAccessibile.</span></h1>
            <p className="luxury-role">Italian Audio Description and CC writer</p>
            <p className="luxury-description">Audio description · SDH &amp; CC · Transcription · EN → IT subtitles. I blend narrative sensitivity with technical precision to craft accessible cinema that evokes emotion and leaves a lasting impression.</p>
            <div className="luxury-actions">
              <a href="#projects-title" className="luxury-primary">Explore the portfolio <span aria-hidden="true">↗</span></a>
              <a href="#samples" className="luxury-secondary">Read the scripts <span aria-hidden="true">↓</span></a>
            </div>
            <a href={linkedin} target="_blank" rel="noreferrer" className="luxury-byline" aria-label="Profilo LinkedIn di Alessia Bosio">
              <img src={asset('/images/alessia-profile.webp')} alt="" width="44" height="44" />
              <span>Alessia Bosio <small>Connect on LinkedIn ↗</small></span>
            </a>
          </div>
          <div className="luxury-stage" aria-label="Selected works: The Witcher, Bad Boas and Se7en">
            <div className="luxury-stage-label" aria-hidden="true"><span>SELECTED STORIES</span><span>01 — 03</span></div>
            <div className="luxury-poster luxury-poster-left"><img src={asset('/images/seven.webp')} alt="Se7en film poster" width="287" height="462" /></div>
            <div className="luxury-poster luxury-poster-right"><img src={asset('/images/bad-boas.webp')} alt="Bad Boas: Almost Cops film poster" width="287" height="428" /></div>
            <div className="luxury-poster luxury-poster-main"><img src={asset('/images/witcher.webp')} alt="The Witcher season 4 poster" width="287" height="361" fetchPriority="high" /><span className="luxury-ad-mark" aria-hidden="true">AD )))</span></div>
            <div className="luxury-stage-caption"><span>THE SCREEN IS ONLY THE BEGINNING.</span><span aria-hidden="true">✦</span></div>
          </div>
        </div>
        <div className="luxury-hero-footer wide"><span>ITALIAN VOICE. UNIVERSAL STORIES.</span><a href="#spotlight-heading">Discover the craft <span aria-hidden="true">↓</span></a><span>AD / SDH / CC</span></div>
      </section>

      {/* 3. ABOUT / SPOTLIGHT SECTION */}
      <section className="ink-about wide" lang="en" aria-labelledby="spotlight-heading">
        <div className="ink-about-grid">
          <div className="ink-about-copy">
            <span className="eyebrow">ABOUT ME · PROFESSIONAL PROFILE</span>
            <h2 id="spotlight-heading">
              Turning Visual Frames Into{' '}
              <span className="accent-gradient-text">Accessible Stories</span>
            </h2>
            <p className="ink-about-text">
              With over <strong>4,000+ minutes</strong> of audio description and
              captioning across Netflix, Crunchyroll, Disney+, Paramount+, and Prime
              Video, I translate visual direction, silence, and pacing into vivid
              spoken and written imagery.
            </p>

            <div className="ink-profile-card">
              <dl>
                {profile.map((row, i) => {
                  const n = row.indexOf(':');
                  return (
                    <div className={i === 4 ? 'experience' : ''} key={row}>
                      <dt>{row.slice(0, n)}</dt>
                      <dd>{row.slice(n + 1).trim()}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div className="ink-signature" aria-hidden="true">
              — AleAccessibile
            </div>

            <div className="ink-stats-row">
              <div className="ink-stat-item">
                <span className="ink-stat-icon" aria-hidden="true">
                  ◉
                </span>
                <div>
                  <strong>4,000+</strong>
                  <span>Minutes Described</span>
                </div>
              </div>
              <div className="ink-stat-item">
                <span className="ink-stat-icon" aria-hidden="true">
                  ✦
                </span>
                <div>
                  <strong>20+</strong>
                  <span>Featured Titles</span>
                </div>
              </div>
              <div className="ink-stat-item">
                <span className="ink-stat-icon" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <strong>11</strong>
                  <span>Script Excerpts</span>
                </div>
              </div>
            </div>
          </div>

          <div className="ink-about-showcase">
            <div className="dot-matrix dot-top-right" aria-hidden="true" />
            <div className="dot-matrix dot-bottom-left" aria-hidden="true" />
            <div className="ink-showcase-frame">
              <img
                src={asset('/images/witcher.webp')}
                alt="Featured Case Study: The Witcher Season 4 Audio Description"
                loading="lazy"
              />
              <div className="ink-showcase-bar">
                <span className="yellow">● FEATURED CASE STUDY</span>
                <span>The Witcher · S4 / Se7en / Bad Boas</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PORTFOLIO CREATIONS (OOP YellowBoxSection[]) */}
      <section
        className="ink-portfolio-section wide"
        aria-labelledby="projects-title"
        lang="en"
      >
        <div className="ink-section-header">
          <span className="eyebrow">01 / SELECTED CREDITS</span>
          <h2 id="projects-title">
            Stories I’ve <span className="accent-gradient-text">Worked On.</span>
          </h2>
          <p className="ink-section-sub">
            Each collection box preserves the full Notion accessibility metadata and
            WCAG 2.2 contrast standards.
          </p>

          <div
            className="ink-filter-pills"
            role="group"
            aria-label="Filter projects by accessibility service"
          >
            {(
              [
                { label: 'All Works (20)', value: 'ALL' },
                { label: 'Audio Description (AD)', value: 'AD' },
                { label: 'Closed Captions (CC)', value: 'CC' },
              ] as const
            ).map((pill) => (
              <button
                key={pill.value}
                type="button"
                onClick={() => setActiveFilter(pill.value)}
                aria-pressed={activeFilter === pill.value}
                className={
                  activeFilter === pill.value ? 'ink-pill active' : 'ink-pill'
                }
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        <div className="ink-collections-stack" aria-live="polite">
          {yellowBoxesList.map((box, i) => {
            const items = box
              .getItems()
              .filter(
                (item) =>
                  activeFilter === 'ALL' ||
                  item.tags.some((t) => t.type === activeFilter)
              );

            if (items.length === 0) return null;

            return (
              <section
                key={box.id}
                className="yellow-box ink-yellow-box"
                aria-labelledby={box.id + '-title'}
                aria-describedby={box.id + '-desc'}
              >
                <div className="collection-head">
                  <h3 id={box.id + '-title'}>
                    <span className="collection-index">0{i + 1}</span> {box.title}
                  </h3>
                  <span className="collection-badge">
                    {i === 0
                      ? 'AD + CC'
                      : i === 3
                      ? 'CLOSED CAPTIONS'
                      : 'AUDIO DESCRIPTION'}
                  </span>
                </div>

                <p className="sr-only" id={box.id + '-desc'}>
                  {box.boxAltText}
                </p>

                <div className={`poster-grid count-${items.length}`}>
                  {items.map((item) => (
                    <figure key={item.id} className="poster-card ink-poster-card">
                      <div className="poster-image">
                        <img
                          src={asset(item.imageUrl)}
                          alt={item.imageAltText}
                          loading="lazy"
                          width="240"
                          height="360"
                        />
                        {item.tags.map((tag) => (
                          <span
                            key={tag.type}
                            className={'tag ' + tag.getPositionClasses()}
                            style={{
                              background: tag.bgColor,
                              color: tag.textColor,
                            }}
                            aria-label={tag.getAriaLabel()}
                          >
                            {tag.type}
                            {tag.type === 'AD' && (
                              <span aria-hidden="true"> )))</span>
                            )}
                          </span>
                        ))}
                      </div>
                      <figcaption>
                        {item.sampleId ? (
                          <a href={'#' + item.sampleId}>
                            {item.title} <span aria-hidden="true">↗</span>
                          </a>
                        ) : (
                          item.title
                        )}
                      </figcaption>
                    </figure>
                  ))}
                </div>

                <details className="collection-alt">
                  <summary>
                    ALT <span className="sr-only">Read collection description</span>
                  </summary>
                  <p>{box.boxAltText}</p>
                </details>
              </section>
            );
          })}
        </div>

        <div className="ink-center-cta">
          <a href="#samples" className="ink-btn-pill">
            <span>Explore 11 Writing Samples</span>
            <span className="ink-btn-arrow" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>
      </section>

      {/* 5. SERVICES SECTION */}
      <section className="ink-services wide" lang="en" aria-labelledby="services-title">
        <div className="ink-section-header">
          <span className="eyebrow">SERVICES · EXPERTISE</span>
          <h2 id="services-title">
            What I Can Do <span className="accent-gradient-text">For You</span>
          </h2>
        </div>

        <div className="ink-services-grid">
          {[
            {
              icon: 'AD',
              title: 'Audio Description Writing',
              desc: 'Cinematic Italian AD scripts for series, feature films, and animation — timed precisely between dialogue to convey action, facial micro-expressions, and visual tone.',
            },
            {
              icon: 'SDH',
              title: 'SDH & Closed Captions',
              desc: 'Deaf and Hard-of-Hearing subtitles featuring accurate speaker identification, atmospheric soundscapes, music cues, and optimal reading speed.',
            },
            {
              icon: 'EN→IT',
              title: 'Subtitle Translation',
              desc: 'Nuanced English-to-Italian audiovisual translation and dialogue adaptation that preserves humor, cultural register, and character voice.',
            },
            {
              icon: 'QC',
              title: 'Quality Control & Review',
              desc: 'Rigorous linguistic and technical QC of AD scripts, audio tracks, and caption files according to Netflix, Disney+, Prime Video, and WCAG guidelines.',
            },
          ].map((srv) => (
            <div key={srv.title} className="ink-service-card">
              <div className="ink-service-icon" aria-hidden="true">
                {srv.icon}
              </div>
              <h3>{srv.title}</h3>
              <p>{srv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SPECTACULAR PLATFORMS & ORIGINAL BRAND LOGOS */}
      <PlatformsShowcase />

      {/* 7. MY PROCESS */}
      <section className="ink-process wide" lang="en" aria-labelledby="process-title">
        <div className="ink-section-header">
          <span className="eyebrow">MY WORKFLOW</span>
          <h2 id="process-title">
            From Visual Frame To <span className="accent-gradient-text">Audio Script</span>
          </h2>
        </div>

        <ol className="ink-process-steps">
          {[
            {
              num: '01. Visual Analysis',
              desc: 'Studying cinematography, narrative beats, character intent, and key visual reveals.',
            },
            {
              num: '02. Spotting & Timing',
              desc: 'Mapping dialogue pauses, sound effects, and breathing room for natural vocal delivery.',
            },
            {
              num: '03. Script Crafting',
              desc: 'Writing vivid, objective, and emotionally resonant Italian descriptions that fit the exact timecode.',
            },
            {
              num: '04. QC & Delivery',
              desc: 'Verifying pronunciation, synchronicity, and platform compliance for recording studio readiness.',
            },
          ].map((step, idx) => (
            <li key={step.num} className="ink-process-step">
              <div className="ink-step-circle" aria-hidden="true">
                0{idx + 1}
              </div>
              <h3>{step.num}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 8. WRITING SAMPLES & CASE STUDIES */}
      <section className="samples wide" id="samples" lang="en">
        <div className="ink-section-header">
          <span className="eyebrow">02 / THE WORDS BEHIND THE IMAGES</span>
          <h2>
            Selected Writing <span className="accent-gradient-text">Samples.</span>
          </h2>
        </div>

        <aside className="confidential ink-confidential">
          <span className="lock" aria-hidden="true">
            ▣
          </span>
          <div>
            <h3>About sample confidentiality</h3>
            <p>
              Due to platform confidentiality, audio materials cannot be shared. The
              following samples present{' '}
              <strong>
                written audio description excerpts with contextual and creative
                breakdowns.
              </strong>
            </p>
          </div>
        </aside>

        <nav className="sample-jumps" aria-label="Writing samples">
          {scriptShowcasesList.map((x) => (
            <a key={x.id} href={'#' + x.id} className="ink-jump-chip">
              {x.title} <span aria-hidden="true">↓</span>
            </a>
          ))}
        </nav>

        <div className="ink-cases-stack">
          {scriptShowcasesList.map((work, i) => (
            <article
              key={work.id}
              id={work.id}
              className={'case-study ink-case-card case-' + i}
            >
              <div className="dot-matrix dot-case-corner" aria-hidden="true" />
              <div className="case-head">
                <span className="eyebrow">CASE STUDY / 0{i + 1}</span>
                <h3>{work.title}</h3>
              </div>

              <div className="case-grid">
                <div className="case-visual">
                  <ul className="metadata">
                    {work.metadata.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                  <div className="case-poster-wrap">
                    <img
                      className="case-poster"
                      src={asset(work.imageUrl)}
                      alt={work.imageAltText}
                      loading="lazy"
                      width="287"
                      height="430"
                    />
                  </div>
                </div>

                <div className="context">
                  <h4>Context</h4>
                  {work.context.split('\n').map((p, n) => (
                    <p key={n}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="script-heading">
                <h4>
                  Audio Description Script <span>(Excerpt)</span>
                </h4>
                <span>IT / ORIGINAL SCRIPT</span>
              </div>

              <div className="scripts">
                {work.samples.map((sample, n) => (
                  <details key={sample.title} open={n === 0}>
                    <summary>
                      <span className="sample-number">
                        {String(n + 1).padStart(2, '0')}
                      </span>
                      <span>{sample.title}</span>
                      <span className="plus" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <div className="script-paper" lang="it">
                      {sample.text.split('\n').map((line, k) => (
                        <div
                          key={k}
                          className={
                            /^\d+:\d/.test(line.trim()) ? 'timecode' : 'script-line'
                          }
                        >
                          {line || '\u00a0'}
                        </div>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <Contact />
    </div>
  );
}

/* ==========================================================================
   CHI SONO PAGE (Inspired by audiodescriber.co.uk + Full LinkedIn Ground Truth)
   ========================================================================== */
function About() {
  const [bioLang, setBioLang] = useState<'en' | 'it'>('en');

  const netflixCredits = [
    { title: 'The Witcher · Season 1', platform: 'Netflix', type: 'AD' },
    { title: 'The Witcher · Season 2', platform: 'Netflix', type: 'AD' },
    { title: 'The Witcher · Season 3', platform: 'Netflix', type: 'AD' },
    { title: 'The Witcher · Season 4', platform: 'Netflix', type: 'AD' },
    { title: 'Off Track', platform: 'Netflix', type: 'AD' },
    { title: 'Off Track 2', platform: 'Netflix', type: 'AD' },
    { title: 'Bad Boas: Almost Cops', platform: 'Netflix', type: 'AD' },
    { title: 'Old Money · Season 1', platform: 'Netflix', type: 'AD' },
  ];

  const academicAndFestivalCredits = [
    {
      title: 'Luca (Disney-Pixar)',
      role: 'Master’s Thesis Project (2023–2024)',
      desc: 'Translation strategies to create the Italian audio description of the animated children’s film Luca (University of Turin, graduated with distinction).',
    },
    {
      title: 'Il medico della Mutua (1968)',
      role: '+culturaaccessibile Internship (2023)',
      desc: 'Created the Italian audio description and subtitles during the Accessible Filmmaking Training & Internship.',
    },
    {
      title: 'Se7en (1995)',
      role: 'Senza Barriere Onlus Training',
      desc: 'In-depth Italian audio description script and tension-building visual analysis.',
    },
    {
      title: 'Emma e il Giaguaro Nero',
      role: 'Accessible Cinema Internship',
      desc: 'Italian audio description scriptwriting for family and adventure cinema.',
    },
  ];

  return (
    <div className="about-page">
      <SEO
        title="Chi sono | Alessia Bosio — Italian Audio Describer, SDH Subtitler & Translator"
        description="Profilo professionale di Alessia Bosio (AleAccessibile): Italian Audio Description writer, SDH Subtitler, EN/DE>IT Translator, ricercatrice InCinema Festival e collaboratrice Politecnico di Torino."
      />

      {/* 1. HERO BANNER INSPIRED BY AUDIODESCRIBER.CO.UK + LINKEDIN HEADER */}
      <section className="aduk-hero">
        <div className="wide aduk-hero-grid">
          {/* Left Portrait & Credentials Card */}
          <aside className="aduk-portrait-card" aria-label="Scheda profilo Alessia Bosio">
            <div className="aduk-avatar-ring">
              <img
                src={asset('/images/alessia-profile.webp')}
                alt="Ritratto di Alessia Bosio (AleAccessibile), Italian Audio Describer e SDH Subtitler"
                width="220"
                height="220"
                className="aduk-avatar-img"
              />
              <span className="aduk-avatar-badge" aria-hidden="true">
                AD))) · CC
              </span>
            </div>

            <div className="aduk-person-meta">
              <h2>Alessia Bosio</h2>
              <p className="aduk-headline" lang="en">
                Italian Audio Description Writer &amp; SDH Subtitler 🎬 Audiovisual
                Accessibility Expert
              </p>
              <p className="aduk-subheadline" lang="en">
                EN / DE → IT Translator · Control Quality
              </p>

              <ul className="aduk-quick-facts">
                <li>📍 Torino, Piemonte, Italia (CET)</li>
                <li>🏛️ Fondazione Italia USA Awardee</li>
                <li>🎓 MA Translation Studies · Cum Laude (UniTo)</li>
                <li>🎙️ 4,000+ Minutes Audio Described</li>
              </ul>

              <div className="aduk-social-stack">
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="aduk-linkedin-btn"
                >
                  <LinkedInLogo className="aduk-btn-icon" />
                  <span>LinkedIn Profile · 500+ connections ↗</span>
                </a>
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="aduk-youtube-btn"
                >
                  <YouTubeLogo className="aduk-btn-icon" />
                  <span>YouTube @aleaudiodescriber ↗</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Right Narrative Column: "About Alessia — Trained Audio Describer" */}
          <div className="aduk-story-column">
            <div className="eyebrow hero-eyebrow">
              <span className="dot" /> CHI SONO · ABOUT ALESSIA BOSIO
            </div>
            <h1>
              Furthering Creative{' '}
              <span className="accent-gradient-text">Audio Description</span> &amp;
              Accessible Cinema<span className="yellow">.</span>
            </h1>
            <p className="aduk-tagline" lang="en">
              Creating tailored visual and hearing access services for films,
              streaming series, animation, and cultural festivals.
            </p>

            {/* Language Switcher for LinkedIn Bio */}
            <div
              className="aduk-lang-tabs"
              role="group"
              aria-label="Seleziona la lingua della biografia"
            >
              <button
                type="button"
                aria-pressed={bioLang === 'en'}
                onClick={() => setBioLang('en')}
                className={bioLang === 'en' ? 'ink-pill active' : 'ink-pill'}
              >
                🇬🇧 Original LinkedIn Bio (EN)
              </button>
              <button
                type="button"
                aria-pressed={bioLang === 'it'}
                onClick={() => setBioLang('it')}
                className={bioLang === 'it' ? 'ink-pill active' : 'ink-pill'}
              >
                🇮🇹 Biografia in Italiano (IT)
              </button>
            </div>

            {bioLang === 'en' ? (
              <div className="aduk-bio-prose" lang="en">
                <p>
                  <strong>
                    Hello, my name is Alessia and I am an Italian Translator
                    specialised in Audiovisual accessibility.
                  </strong>
                </p>
                <p>
                  My passion for audiovisual translation began as soon as I learned
                  to read the Italian subtitles of all the English language reality
                  shows on <strong>MTV</strong>, which in the mid-2000s was the only
                  channel in Italy to broadcast programs in their original language.
                  Many years later, during the first year of my Master in
                  Translation, I learned about <strong>audiovisual accessibility</strong>{' '}
                  and immediately fell in love with the field. Audiovisual
                  accessibility offers me the opportunity to combine my professional
                  ambition to work in audiovisual communication and my desire to help
                  others access these products.
                </p>
                <p>
                  In <strong>2023</strong>, I had my first experience in filmmaking
                  during the{' '}
                  <strong>
                    Accessible Filmmaking Training and Internship at
                    +culturaaccessibile
                  </strong>
                  . I learned about different aspects of filmmaking such as film
                  language, camera movements and complex storytelling and created the
                  Italian audio description and subtitles for the Italian film{' '}
                  <em>“Il medico della Mutua”</em> (1968). During this time I also
                  attended the <strong>ADLAB PRO</strong> course, which focuses on
                  the creation of audio description and its variants.
                </p>
                <p>
                  In <strong>2024</strong> I graduated with distinction (
                  <em>cum laude</em>) from the <strong>University of Turin</strong>{' '}
                  with a Master’s degree in <strong>Translation Studies</strong>. My
                  Master’s thesis focused on the use of translation strategies to
                  create the Italian audio description of the Disney-Pixar animated
                  children’s film <em>Luca</em>.
                </p>
                <p>
                  On my LinkedIn profile I share insights from my two years of
                  research on audio description. Some of the results of my research
                  were presented at the <strong>InCinema Festival</strong>, the first
                  Italian festival of accessible cinema, held in Turin in{' '}
                  <strong>January 2024</strong>.
                </p>
                <p>
                  Finally, I can effectively translate texts related to{' '}
                  <strong>information technology and telecommunications</strong>,
                  thanks to my passion for this field and my higher technical diploma
                  in <strong>energy systems</strong>. I have collaborated with the{' '}
                  <strong>Politecnico of Turin</strong> as a translator of papers on
                  satellite communications. I consult with AI, data science, and
                  aerospace engineers to ensure the best accuracy for each project.
                </p>
              </div>
            ) : (
              <div className="aduk-bio-prose" lang="it">
                <p>
                  <strong>
                    Ciao, mi chiamo Alessia e sono una traduttrice italiana
                    specializzata in accessibilità audiovisiva.
                  </strong>
                </p>
                <p>
                  La mia passione per la traduzione audiovisiva è nata non appena ho
                  imparato a leggere i sottotitoli in italiano di tutti i reality
                  show in lingua inglese su <strong>MTV</strong>, che a metà degli
                  anni 2000 era l’unico canale in Italia a trasmettere programmi in
                  lingua originale. Molti anni dopo, durante il primo anno di laurea
                  magistrale in Traduzione, ho scoperto l’
                  <strong>accessibilità audiovisiva</strong> e me ne sono innamorata
                  immediatamente: un settore che mi permette di unire l’ambizione di
                  lavorare nella comunicazione audiovisiva al desiderio di rendere la
                  cultura e il cinema accessibili a tutti.
                </p>
                <p>
                  Nel <strong>2023</strong> ho vissuto la mia prima esperienza nel
                  mondo del cinema durante il percorso di{' '}
                  <strong>
                    Accessible Filmmaking Training and Internship presso
                    +culturaaccessibile
                  </strong>
                  . Ho approfondito il linguaggio cinematografico, i movimenti di
                  macchina e lo storytelling complesso, realizzando
                  l’audiodescrizione e i sottotitoli in italiano per il film{' '}
                  <em>«Il medico della Mutua»</em> (1968). Nello stesso periodo ho
                  frequentato il corso europeo <strong>ADLAB PRO</strong>, dedicato
                  alla creazione dell’audiodescrizione e delle sue varianti.
                </p>
                <p>
                  Nel <strong>2024</strong> mi sono laureata con lode presso l’
                  <strong>Università degli Studi di Torino</strong> in{' '}
                  <strong>Translation Studies (Traduzione)</strong> con una tesi
                  sulle strategie traduttive applicate alla creazione
                  dell’audiodescrizione italiana del film d’animazione Disney-Pixar{' '}
                  <em>Luca</em>.
                </p>
                <p>
                  Sul mio profilo LinkedIn condivido regolarmente spunti tratti dai
                  miei due anni di ricerca sull’audiodescrizione, i cui risultati
                  sono stati presentati all’<strong>InCinema Festival</strong>, il
                  primo festival italiano di cinema accessibile tenutosi a Torino nel{' '}
                  <strong>gennaio 2024</strong>.
                </p>
                <p>
                  Infine, traduco con precisione testi relativi a{' '}
                  <strong>informatica e telecomunicazioni</strong> grazie al mio
                  diploma tecnico superiore in <strong>sistemi energetici</strong>.
                  Ho collaborato con il <strong>Politecnico di Torino</strong> nella
                  traduzione di pubblicazioni scientifiche sulle comunicazioni
                  satellitari, confrontandomi con ingegneri aerospaziali, di
                  intelligenza artificiale e data science per garantire il massimo
                  rigore terminologico.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. "WHAT IS AUDIO DESCRIPTION?" SECTION (Inspired by audiodescriber.co.uk) */}
      <section className="aduk-what-is wide" aria-labelledby="what-is-ad-title">
        <div className="aduk-what-grid">
          <div>
            <span className="eyebrow">THE CRAFT OF ACCESSIBILITY</span>
            <h2 id="what-is-ad-title">
              What is <span className="accent-gradient-text">Audio Description</span>{' '}
              &amp; SDH?
            </h2>
            <p className="aduk-what-lead">
              Audio Description (AD) is the art of interweaving concise, evocative
              verbal imagery between dialogue pauses so blind and visually impaired
              audiences experience every camera movement, unspoken glance, and
              dramatic reveal.
            </p>
            <p className="aduk-what-body">
              Combined with <strong>SDH (Subtitles for the Deaf and Hard of Hearing)</strong>{' '}
              and <strong>Closed Captions (CC)</strong>—which translate sound effects,
              musical tension, and vocal tone into visual text—audiovisual
              accessibility ensures that cinema remains a shared universal language.
            </p>
          </div>

          <div className="aduk-pillars-cards">
            <div className="aduk-pillar">
              <span className="aduk-pillar-badge">AD)))</span>
              <div>
                <h3>Filmmaker-Aware Description</h3>
                <p>
                  Trained in camera movements, editing rhythm, and film language so
                  every description respects the director’s vision.
                </p>
              </div>
            </div>
            <div className="aduk-pillar">
              <span className="aduk-pillar-badge">SDH / CC</span>
              <div>
                <h3>Sonic &amp; Emotional Subtitling</h3>
                <p>
                  Capturing non-verbal cues, atmospheric soundscapes, and speaker
                  identities with crystal-clear reading timing.
                </p>
              </div>
            </div>
            <div className="aduk-pillar">
              <span className="aduk-pillar-badge">EN/DE → IT</span>
              <div>
                <h3>Audiovisual &amp; Technical Translation</h3>
                <p>
                  From creative animation and reality TV to satellite communications
                  and aerospace research with Politecnico di Torino.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPLETE CREDITS SHOWCASE FROM LINKEDIN & NOTION */}
      <section className="aduk-credits wide" aria-labelledby="credits-list-title">
        <div className="ink-section-header">
          <span className="eyebrow">TRACK RECORD · FILMOGRAPHY</span>
          <h2 id="credits-list-title">
            Italian Audio Description <span className="accent-gradient-text">Writer Of</span>
          </h2>
          <p className="ink-section-sub">
            Selected streaming series, feature films, and academic/festival
            productions featured in my LinkedIn and Notion portfolio.
          </p>
        </div>

        <div className="aduk-credits-columns">
          {/* Column A: Netflix & Streaming Productions */}
          <div className="aduk-credit-box">
            <div className="aduk-credit-box-head">
              <h3>🎬 Netflix &amp; Streaming Credits</h3>
              <span className="collection-badge">COMMERCIAL RELEASES</span>
            </div>
            <ul className="aduk-credit-list">
              {netflixCredits.map((item) => (
                <li key={item.title}>
                  <span className="credit-title">{item.title}</span>
                  <span className="credit-tags">
                    <small className="credit-platform">{item.platform}</small>
                    <strong className="credit-badge">{item.type}</strong>
                  </span>
                </li>
              ))}
              <li>
                <span className="credit-title">
                  SPY × FAMILY · Chainsaw Man · Gachiakuta · Dorohedoro
                </span>
                <span className="credit-tags">
                  <small className="credit-platform">Crunchyroll</small>
                  <strong className="credit-badge">CC</strong>
                </span>
              </li>
            </ul>
            <Link to="/#samples" className="text-link aduk-samples-link">
              Read the 11 Audio Description script excerpts in Portfolio →
            </Link>
          </div>

          {/* Column B: Academic, Festival & Internship Projects */}
          <div className="aduk-credit-box">
            <div className="aduk-credit-box-head">
              <h3>🏛️ Film Training, Thesis &amp; Festival Works</h3>
              <span className="collection-badge">RESEARCH &amp; ARCHIVE</span>
            </div>
            <div className="aduk-academic-cards">
              {academicAndFestivalCredits.map((proj) => (
                <article key={proj.title} className="aduk-academic-item">
                  <div className="aduk-academic-top">
                    <h4>{proj.title}</h4>
                    <span>{proj.role}</span>
                  </div>
                  <p>{proj.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. EDUCATION, RESEARCH & AWARDS TIMELINE */}
      <section className="aduk-timeline-section wide" aria-labelledby="edu-title">
        <div className="ink-section-header">
          <span className="eyebrow">EDUCATION · TRAINING · HONORS</span>
          <h2 id="edu-title">
            Academic &amp; Professional <span className="accent-gradient-text">Journey</span>
          </h2>
        </div>

        <ol className="aduk-timeline-grid">
          <li className="aduk-milestone">
            <span className="milestone-year">2024 · UNIVERSITY OF TURIN</span>
            <h3>Master’s Degree in Translation Studies (Cum Laude)</h3>
            <p>
              Graduated with distinction. Master’s thesis dedicated to translation
              strategies for the Italian audio description of Disney-Pixar’s animated
              film <em>Luca</em>.
            </p>
          </li>

          <li className="aduk-milestone">
            <span className="milestone-year">JANUARY 2024 · INCINEMA FESTIVAL</span>
            <h3>Research Presenter · First Italian Accessible Cinema Festival</h3>
            <p>
              Presented findings from two years of academic research on audio
              description at the InCinema Festival in Turin.
            </p>
          </li>

          <li className="aduk-milestone">
            <span className="milestone-year">SEPTEMBER 2024 · CAMERA DEI DEPUTATI</span>
            <h3>Premio «America Giovani» · Fondazione Italia USA</h3>
            <p>
              Awarded for university excellence and talent at the Italian Parliament
              (Camera dei Deputati, Rome).
            </p>
          </li>

          <li className="aduk-milestone">
            <span className="milestone-year">2023 · +CULTURAACCESSIBILE &amp; ADLAB PRO</span>
            <h3>Accessible Filmmaking Internship &amp; AD Training</h3>
            <p>
              Trained in film language, camera movements, and complex storytelling;
              created Italian AD &amp; subtitles for <em>Il medico della Mutua</em>{' '}
              (1968), completed the ADLAB PRO course, and trained with Senza Barriere
              Onlus (<em>Se7en</em>).
            </p>
          </li>

          <li className="aduk-milestone">
            <span className="milestone-year">POLITECNICO DI TORINO &amp; STEM</span>
            <h3>Satellite Communications, IT &amp; Energy Systems</h3>
            <p>
              Higher technical diploma in Energy Systems. Collaborated with
              Politecnico di Torino translating research papers on satellite
              communications in consultation with AI, data science, and aerospace
              engineers.
            </p>
          </li>

          <li className="aduk-milestone">
            <span className="milestone-year">4,000+ MINUTES · STREAMING</span>
            <h3>Italian Audio Description &amp; CC Writer</h3>
            <p>
              Active freelance Audio Describer and SDH/CC Subtitler with credits on
              Netflix, Crunchyroll, Disney+, Paramount+, and Amazon Prime Video.
            </p>
          </li>
        </ol>
      </section>

      {/* 5. TOP SKILLS ("Competenze principali" from LinkedIn) */}
      <section className="aduk-skills wide" aria-labelledby="skills-title">
        <div className="ink-section-header">
          <span className="eyebrow">COMPETENZE PRINCIPALI · CORE SKILLS</span>
          <h2 id="skills-title">
            Specialties &amp; <span className="accent-gradient-text">Capabilities</span>
          </h2>
        </div>

        <div className="aduk-skills-cloud">
          {[
            'Audio Descrizione (IT)',
            'Audio Description (EN)',
            'Sottotitoli SDH',
            'Closed Captions (CC)',
            'Traduzione Audiovisiva (EN/DE → IT)',
            'Scrittura Creativa',
            'Controllo Qualità (QC)',
            'Accessible Filmmaking',
            'ADLAB PRO Methodology',
            'IT & Telecommunications Translation',
            'Aerospace & Satellite Papers',
          ].map((skill) => (
            <span key={skill} className="aduk-skill-pill">
              <span className="yellow" aria-hidden="true">
                ✦
              </span>{' '}
              {skill}
            </span>
          ))}
        </div>

        <div className="narrow" style={{ marginTop: '3rem' }}>
          <Profile />
        </div>
      </section>

      {/* 6. PLATFORMS SHOWCASE & CONTACT */}
      <PlatformsShowcase />
      <Contact />
    </div>
  );
}

function Blog() {
  const [filter, setFilter] = useState('Tutti');
  const filtered = blogPosts.filter(
    (x) => filter === 'Tutti' || x.category === filter
  );
  return (
    <div className="inner-page narrow blog">
      <SEO
        title="Blog su Accessibilità, Audiodescription, SDH e CC | AleAccessibile"
        description="Lo spazio editoriale di AleAccessibile dedicato ad audiodescrizione, SDH, CC e controllo qualità."
      />
      <span className="eyebrow">NOTES / AUDIOVISUAL ACCESSIBILITY</span>
      <h1>
        Il blog<span className="yellow">.</span>
      </h1>
      <p className="intro">Parole, immagini, accessibilità.</p>
      <p>Uno spazio dedicato ad audiodescrizione, sottotitoli e controllo qualità.</p>
      <div className="filters" aria-label="Filtra articoli per categoria">
        {['Tutti', 'AD', 'SDH', 'CC', 'Controllo Qualità'].map((x) => (
          <button
            key={x}
            type="button"
            aria-pressed={filter === x}
            onClick={() => setFilter(x)}
          >
            {x}
          </button>
        ))}
      </div>
      <p className="result-count" aria-live="polite">
        {filtered.length} articoli{filter !== 'Tutti' ? ' · ' + filter : ''}
      </p>
      {filtered.length ? (
        filtered.map((post) => (
          <article key={post.id}>
            <h2>
              <Link to={'/blog/' + post.slug}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
          </article>
        ))
      ) : (
        <div className="empty-blog">
          <span aria-hidden="true">✳</span>
          <h2>Le prossime storie, qui.</h2>
          <p>
            Non ci sono ancora articoli pubblicati
            {filter !== 'Tutti' ? ' in questa categoria' : ''}.
          </p>
          <Link to="/#samples" className="text-link">
            Nel frattempo, esplora i campioni di scrittura ↗
          </Link>
        </div>
      )}
    </div>
  );
}

function Post() {
  const { slug } = useParams();
  const post = blogPosts.find((x) => x.slug === slug);
  if (!post) return <NotFound />;
  return (
    <article className="inner-page narrow">
      <SEO title={post.title + ' | AleAccessibile'} description={post.excerpt} />
      <nav aria-label="Breadcrumb">
        <Link to="/" onClick={scrollToPageTop}>
          Home
        </Link>{' '}
        / <Link to="/blog">Blog</Link> / {post.title}
      </nav>
      <h1>{post.title}</h1>
      <time dateTime={post.publishDate}>{post.publishDate}</time>
      <div className="post-content">
        {post.content.split('\n').map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </article>
  );
}

function NotFound() {
  return (
    <section className="inner-page narrow">
      <SEO
        title="Pagina non trovata | AleAccessibile"
        description="La pagina richiesta non è disponibile."
      />
      <span className="eyebrow">404 / FUORI SCENA</span>
      <h1>
        Pagina non trovata<span className="yellow">.</span>
      </h1>
      <Link className="button primary" to="/" onClick={scrollToPageTop}>
        Torna al portfolio
      </Link>
    </section>
  );
}

const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Portfolio /> },
      { path: 'chi-sono', element: <About /> },
      { path: 'blog', element: <Blog /> },
      {
        path: 'blog/:slug',
        element: <Post />,
        getStaticPaths: () => blogPosts.map((x) => 'blog/' + x.slug),
      },
      { path: '404', element: <NotFound /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];

export const createRoot = ViteReactSSG({
  routes,
  basename: import.meta.env.BASE_URL,
});