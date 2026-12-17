# Alessia Bosio is AleAccessibile

Portfolio statico React 19 + TypeScript, Tailwind CSS v4, Vite e vite-react-ssg.

## Avvio e build

```sh
npm ci
npm run dev
npm run typecheck
npm run build
```

La build genera HTML prerenderizzato per `/`, `/chi-sono/`, `/blog/` e una pagina 404, oltre a sitemap e robots.txt. I font sono locali.

## Contenuti e manutenzione

- `src/data/original.json`: testi del profilo, contesti, metadati, 11 estratti integrali e descrizioni delle quattro raccolte, recuperati dalla pagina Notion fornita il 7 novembre 2026. Gli script conservano le formulazioni originali, anche quando contengono refusi o note di pronuncia.
- `src/data/portfolioData.ts`: 20 opere nello stesso ordine delle quattro raccolte originali; classi con validazione degli alt text e dei limiti di raccolta.
- `src/models/index.ts`: TagBadge, MediaCardItem, YellowBoxSection, ScriptShowcaseSection e BlogPost. Il contrasto dei badge è verificato nel costruttore.
- `src/data/blogData.ts`: aggiungere qui articoli approvati. Non sono stati creati articoli attribuiti ad Alessia. La vista articolo e i filtri sono già implementati.
- `public/images`: copertina e locandine estratte dagli screenshot forniti. Le descrizioni originali delle raccolte e delle immagini dei case study provengono da Notion. Le singole locandine, originariamente incorporate nelle immagini di raccolta, hanno nuove etichette testuali specifiche.

Non sono stati inventati CV, software utilizzati, ulteriori incarichi, date di lavoro o dati provenienti da un profilo LinkedIn non acquisito. La pagina Chi sono si basa sui fatti presenti in Notion. Il contatto è via email e LinkedIn.

## Compatibilità

È usato React Router 6.30, richiesto da vite-react-ssg 0.9, invece della versione 7 indicata nel documento. react-helmet-async 3 è condiviso con SSG tramite override per evitare contesti duplicati e mantenere compatibilità con React 19. Una migrazione a Router 7 richiede di adottarne anche il sistema di prerendering.

## Hosting

La versione di revisione è ospitata privatamente su Sites. `.github/workflows/deploy.yml` prepara il deploy su GitHub Pages, ma nessun repository GitHub è stato creato o collegato. Dopo aver scelto un repository, abilitare Pages con GitHub Actions. Per un dominio diverso aggiornare `origin` in `src/main.tsx` e `SITE_ORIGIN` nella build. Per un sito utente `username.github.io`, impostare `BASE_PATH=/` nel workflow. Per un repository normale il workflow usa il nome del repository.

## Accessibilità

Elementi semantici, skip link, focus visibile, details/summary da tastiera, descrizioni testuali, preferenze riduzione movimento, tema chiaro e testo script ingrandibile. Interfaccia italiana, contenuti originali inglesi marcati con lang=en e script con lang=it. Una verifica automatica non equivale a certificazione WCAG 2.2 AA/AAA: completare una revisione manuale con tecnologie assistive prima di dichiarare conformità.

## V5 — luxury cinematic update, based on supplied V4

The supplied V4 archive is the content and feature baseline. This update changes the hero, responsive layout and spacing, and the brand gradient. The sampled reference endpoint is `#CA88BE` (RGB 202, 136, 190). The light theme uses the darker related tone `#854576` for readable gradient text; platform and social logos keep their brand colors.

The new hero has serif display typography, framed film posters, a gold-to-orchid CTA, LinkedIn byline and a short entrance animation. Motion ends after the entrance and is disabled for reduced-motion preferences; poster hover effects apply only to pointing devices that support hover.

Section padding now scales from 64px to 120px, with separate heading-to-content and collection gaps. Responsive rules cover 320px compact phones, phones, tablets, laptops and wide monitors. Navigation wraps, columns stack, poster grids change from 5 to 3 to 2 columns, long text wraps, and enlarged text is supported. About-page content, all 20 projects and 11 original script excerpts are retained from V4.

Verification: TypeScript, static build, metadata/image/link checks and original script checks. The managed browser preview daemon is unavailable in this environment; rendered viewport testing and manual screen-reader testing are still required before claiming full cross-device or WCAG conformance.
