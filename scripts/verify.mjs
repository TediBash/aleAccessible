import fs from 'node:fs';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
const data=JSON.parse(fs.readFileSync('src/data/original.json'));
for(const page of ['index.html','chi-sono/index.html','blog/index.html','404.html']){
 const doc=new JSDOM(fs.readFileSync('dist/'+page,'utf8')).window.document;
 assert.equal(doc.querySelectorAll('h1').length,1);
 assert.ok(doc.title,`Missing title in ${page}`);
 assert.ok(doc.querySelector('meta[name="description"]'),`Missing description in ${page}`);
 for(const img of doc.images){assert.ok(img.hasAttribute('alt'));assert.ok(fs.existsSync('dist/'+img.getAttribute('src').replace(/^\//,'')))}
 console.log(page+': metadata, heading and image checks passed');
}
const doc=new JSDOM(fs.readFileSync('dist/index.html','utf8')).window.document;
const content=doc.body.textContent;
for(const c of data.cases)for(const s of c.samples)for(const line of s.text.split('\n'))if(line.trim())assert.ok(content.includes(line.trim()),'Missing original line in '+s.title);
assert.equal(doc.querySelectorAll('.scripts details').length,11);
assert.equal(doc.querySelectorAll('.poster-card').length,20);
for(const a of doc.querySelectorAll('a[href^="#"]'))assert.ok(doc.getElementById(a.hash.slice(1)),`Broken anchor ${a.hash}`);
console.log('20 posters, 11 complete original scripts and all section links verified');
