import fs from 'node:fs';
const origin=process.env.SITE_ORIGIN||'https://aleaccessibile-portfolio.tedi-bashuri.chatgpt.site';
const paths=['/','/chi-sono/','/blog/'];
fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>`<url><loc>${origin}${p}</loc></url>`).join('')+'</urlset>');
fs.writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
fs.copyFileSync('dist/404/index.html','dist/404.html');
