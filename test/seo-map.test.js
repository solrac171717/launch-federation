import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SEO_MAP, PLANNED, phrases } from '../content/seo-map.mjs';
import { PAGES } from '../content/pages/index.mjs';
import { renderPage } from '../scripts/render-page.mjs';

const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&[a-z]+;/g, ' ').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const grab = (html, re) => { const m = html.match(re); return m ? m[1].replace(/<[^>]*>/g, ' ') : ''; };

// What each live page says about itself: the three places Google reads first.
const pages = {};
for (const f of ['index.html', 'activos.html', 'privacy.html', 'terms.html', 'privacidad.html', 'terminos.html']) {
  const h = readFileSync(f, 'utf8'); pages[f === 'index.html' ? '/' : f === 'activos.html' ? '/activos' : `/${f}`] = { html: h, body: h };
}
for (const p of PAGES) { const h = renderPage(p, { pages: PAGES }); pages[p.path] = { html: h, body: h }; }
for (const [path, pg] of Object.entries(pages)) {
  pg.title = norm(grab(pg.html, /<title>([^<]*)<\/title>/)); pg.h1 = norm(grab(pg.html, /<h1[^>]*>([\s\S]*?)<\/h1>/));
  pg.description = norm(grab(pg.html, /<meta name="description" content="([^"]*)"/));
  const main = (pg.html.match(/<main[\s\S]*?<\/main>/) || [pg.html])[0].replace(/<script[\s\S]*?<\/script>/g, '');
  pg.first100 = norm(main.replace(/<[^>]*>/g, ' ')).split(' ').slice(0, 100).join(' ');
}

test('the map covers every indexable page, and only those', () => {
  assert.deepEqual(SEO_MAP.map(e => e.path).sort(), Object.keys(pages).sort());
  const all = [...SEO_MAP, ...PLANNED]; assert.equal(new Set(all.map(e => e.path)).size, all.length, 'a path is mapped once');
});

test('no phrase is claimed twice: not equal, not contained in another page’s phrase, live or planned', () => {
  const all = [...SEO_MAP, ...PLANNED].filter(e => e.primary);
  const claims = all.flatMap(e => phrases(e).map(ph => ({ path: e.path, ph: norm(ph) })));
  for (const a of claims) for (const b of claims) {
    if (a === b || a.path === b.path) continue;
    assert.ok(a.ph !== b.ph && !a.ph.includes(b.ph) && !b.ph.includes(a.ph), `"${a.ph}" (${a.path}) overlaps "${b.ph}" (${b.path})`);
  }
  for (const e of all) assert.ok(norm(e.primary).split(' ').length >= 3, `${e.path}: a primary phrase is specific (3+ words)`);
});

test('one page per rival, and "alternative" is never a page of its own', () => {
  const rivals = [...SEO_MAP, ...PLANNED].filter(e => e.type === 'comparison').map(e => norm(e.rival));
  assert.equal(new Set(rivals).size, rivals.length, 'each rival has exactly one page');
  for (const e of [...SEO_MAP, ...PLANNED]) assert.doesNotMatch(e.path, /alternative/i, `${e.path}: alternatives are answered by the rival’s own page`);
  for (const e of SEO_MAP.filter(x => x.type === 'comparison')) assert.ok((e.secondary || []).some(s => /alternative/.test(s)), `${e.path} also answers "alternative" searches`);
});

test('each page owns its phrase in the title, the H1 and the first 100 words', () => {
  for (const e of SEO_MAP.filter(x => x.primary)) {
    const pg = pages[e.path], p = norm(e.primary);
    assert.ok(pg.title.includes(p), `${e.path}: title has "${p}" (title: ${pg.title})`);
    if (e.type !== 'home') assert.ok(pg.h1.includes(p), `${e.path}: H1 has "${p}" (h1: ${pg.h1})`); // the home H1 is a styled hero line; its title carries the phrase
    assert.ok(phrases(e).some(ph => pg.description.includes(norm(ph))), `${e.path}: the description uses one of its phrases`);
    if (e.type !== 'home') assert.ok(pg.first100.includes(p), `${e.path}: the first 100 words use "${p}"`);
  }
});

test('no page puts another page’s phrase in its title, H1 or description', () => {
  const all = [...SEO_MAP, ...PLANNED].filter(e => e.primary);
  for (const [path, pg] of Object.entries(pages)) {
    for (const e of all) {
      if (e.path === path) continue;
      for (const ph of phrases(e).map(norm)) for (const where of ['title', 'h1', 'description']) assert.ok(!pg[where].includes(ph), `${path} ${where} contains "${ph}", which belongs to ${e.path}`);
    }
  }
});

test('titles, H1s and descriptions are unique, and the legal pages target nothing', () => {
  for (const where of ['title', 'h1', 'description']) { const v = Object.values(pages).map(p => p[where]); assert.equal(new Set(v).size, v.length, `${where}s are unique`); }
  for (const e of SEO_MAP.filter(x => x.type === 'legal')) assert.ok(!e.primary);
});

test('links between pages describe their target', () => {
  const owner = new Map(); for (const e of SEO_MAP) for (const ph of phrases(e).map(norm)) owner.set(ph, e.path);
  for (const [path, pg] of Object.entries(pages)) {
    for (const m of pg.html.matchAll(/<a [^>]*href="([^"#]*)"[^>]*>([\s\S]*?)<\/a>/g)) {
      const target = m[1].replace(/index\.html$/, '').replace(/^(?!\/|https?:)/, '/'), text = norm(m[2].replace(/<[^>]*>/g, ' '));
      for (const [ph, ownerPath] of owner) if (ownerPath !== target && ownerPath !== path && text.includes(ph)) assert.fail(`${path} links to ${target} with anchor "${text}", which names the phrase "${ph}" owned by ${ownerPath}`);
    }
  }
});


// ---- Content pages: stricter anti-cannibalization and conversion checks --------------------------------
const STOP = new Set(['de', 'la', 'el', 'en', 'y', 'a', 'para', 'por', 'una', 'un', 'los', 'las', 'del', 'como', 'que', 'siendo', 'tu', 'mi', 'con']);
const tokens = ph => new Set(norm(ph).split(' ').filter(w => !STOP.has(w)));
const jaccard = (a, b) => { const A = tokens(a), B = tokens(b); const i = [...A].filter(x => B.has(x)).length; return i / (A.size + B.size - i); };

test('no two pages target near-identical searches (primary phrases share less than 75% of their words)', () => {
  const all = [...SEO_MAP, ...PLANNED].filter(e => e.primary);
  for (const a of all) for (const b of all) if (a !== b && a.path < b.path) {
    for (const pa of phrases(a)) for (const pb of phrases(b)) assert.ok(jaccard(pa, pb) < .75, `"${pa}" (${a.path}) is too close to "${pb}" (${b.path})`);
  }
});

test('no section heading of a page targets another page’s phrase', () => {
  const all = [...SEO_MAP, ...PLANNED].filter(e => e.primary);
  for (const p of PAGES) for (const m of renderPage(p, { pages: PAGES }).matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/g)) {
    const h = norm(m[1].replace(/<[^>]*>/g, ' '));
    for (const e of all) if (e.path !== p.path) for (const ph of phrases(e).map(norm)) assert.ok(!h.includes(ph), `${p.path} heading "${h}" uses "${ph}", owned by ${e.path}`);
  }
});

test('every content page is mapped, and every mapped content page exists', () => {
  const mapped = SEO_MAP.filter(e => ['guide', 'tool', 'hub', 'local'].includes(e.type)).map(e => e.path).sort();
  assert.deepEqual(PAGES.map(p => p.path).sort(), mapped);
});

test('every content page has at least 3 WhatsApp CTAs to book the free call, plus a mid-text one in guides', () => {
  for (const p of PAGES) {
    const h = renderPage(p, { pages: PAGES }), wa = [...h.matchAll(/href="https:\/\/wa\.me\/34691164929\?text=[^"]+"/g)];
    assert.ok(wa.length >= 3, `${p.path}: ${wa.length} WhatsApp CTAs`);
    if (p.type !== 'hub') assert.match(h, /class="g-mid"/, `${p.path}: CTA in the middle of the text`);
    assert.ok(p.description.length <= 160 && p.description.length >= 110, `${p.path}: description length ${p.description.length}`);
    assert.ok(p.title.length <= 70, `${p.path}: title length ${p.title.length}`);
  }
});
