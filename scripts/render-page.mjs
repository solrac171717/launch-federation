// Renders a content page (guide, tool or hub) from content/pages/*.mjs into a full HTML document.
// One template for every article, so each new page gets the same SEO basics: canonical, Open Graph, JSON-LD
// (Article or WebApplication, FAQPage, BreadcrumbList), table of contents, FAQ, related links and the WhatsApp CTA.

export const WA = 'https://wa.me/34691164929?text=Hola%2C%20quiero%20conseguir%20clientes%20a%20trav%C3%A9s%20de%20Google%20y%20ChatGPT%20en%20autom%C3%A1tico%20y%20quiero%20agendar%20una%20llamada%20de%2015%20minutos';

/** WhatsApp link with the generic message plus the page the lead comes from, so the owner knows what they read. */
export const waFor = p => `${WA}%20(vengo%20de%3A%20${encodeURIComponent((p.crumb || p.h1).replace(/<[^>]*>/g, ''))})`;
const ctaBtn = (p, where, label = 'Agendar llamada gratis por WhatsApp') => `<a class="g-btn g-wa" href="${waFor(p)}" target="_blank" rel="noopener" data-where="${where}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.2Z"/></svg>${label}</a>`;
/** A CTA in the middle of the text: shown before the third section of every guide. */
const midCta = p => `<aside class="g-mid"><div><p class="g-mid-t">¿Prefieres que lo hagamos por ti?</p><p>Agenda una llamada gratis de 15 minutos y te decimos qué te está costando clientes en ChatGPT y Google.</p></div>${ctaBtn(p, 'g-mid')}</aside>`;
const midCta2 = p => `<aside class="g-mid g-mid-dark"><div><p class="g-mid-t">+30 % en 90 días o el trabajo es gratis</p><p>Esa es nuestra garantía por escrito. Cuéntanos tu caso por WhatsApp y te decimos por dónde empezar.</p></div>${ctaBtn(p, 'g-mid2', 'Hablar ahora por WhatsApp')}</aside>`;
const withMidCta = (html, p) => { let n = 0; return html.replace(/<h2 id=/g, m => (++n === 3 ? midCta(p) + '\n' : n === 6 ? midCta2(p) + '\n' : '') + m); };

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = h => String(h).replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
export const slugify = s => plain(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fecha = iso => new Date(iso + 'T12:00:00Z').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Adds ids to the H2s of the body and returns the table of contents. */
function withToc(body) {
  const toc = [];
  const html = body.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, t) => { const id = slugify(t); toc.push({ id, t: plain(t) }); return `<h2 id="${id}">${t}</h2>`; });
  return { html, toc };
}

export function renderPage(p, { site = '', pages = [] } = {}) {
  const url = `${site}${p.path}`;
  const { html: tocBody, toc } = withToc(p.body);
  const body = p.type === 'hub' ? tocBody : withMidCta(tocBody, p);
  const crumbs = [{ name: 'Inicio', path: '/' }, ...(p.type === 'hub' ? [] : [{ name: 'Recursos', path: '/recursos' }]), { name: p.crumb || p.h1, path: p.path }];
  const related = (p.related || []).map(path => pages.find(x => x.path === path)).filter(Boolean);

  const graph = [
    { '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: plain(c.name), item: `${site}${c.path}` })) },
  ];
  const author = { '@type': 'Organization', '@id': `${site}/#org`, name: 'Owned Map', url: `${site}/` };
  if (p.type === 'tool') graph.push({ '@type': 'WebApplication', name: plain(p.h1), url, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: 'es', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, publisher: author, description: p.description });
  if (p.type !== 'hub') graph.push({ '@type': 'Article', headline: plain(p.h1), description: p.description, inLanguage: 'es-ES', datePublished: p.published, dateModified: p.updated || p.published, author, publisher: author, mainEntityOfPage: url, image: `${site}/assets/og-image.png` });
  if (p.faq?.length) graph.push({ '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });
  const ld = site ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('</', '<\\/')}</script>` : '';
  const head = site ? `<link rel="canonical" href="${url}">\n<meta property="og:url" content="${url}">\n<meta property="og:image" content="${site}/assets/og-image.png">\n` : '';

  return `<!doctype html>
<html lang="es-ES">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
${head}<meta property="og:type" content="article">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="Owned Map">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/favicon.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Geist:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/guia.css">
${ld}
</head>
<body>
<a class="g-skip" href="#main">Saltar al contenido</a>
<header class="g-top">
  <div class="g-wrap g-bar">
    <a class="g-logo" href="/"><img src="/assets/logo-o.png" alt="" width="28" height="28"><span>OWNED MAP</span></a>
    <nav aria-label="Principal"><a href="/recursos">Recursos</a><a href="/#planes">Planes</a></nav>
    <a class="g-btn g-btn-sm" href="${waFor(p)}" target="_blank" rel="noopener" data-where="g-header">Llamada gratis</a>
  </div>
</header>
<main id="main" class="g-wrap">
  <nav class="g-crumbs" aria-label="Migas de pan">${crumbs.map((c, i) => i < crumbs.length - 1 ? `<a href="${c.path}">${esc(c.name)}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${esc(c.name)}</span>`).join('')}</nav>
  <article class="g-art${p.type === 'tool' ? ' g-tool-page' : ''}">
    <header class="g-head">
      ${p.kicker ? `<p class="g-kick">${esc(p.kicker)}</p>` : ''}
      <h1>${p.h1}</h1>
      <p class="g-lead">${p.lead}</p>
      <div class="g-hero-cta">${ctaBtn(p, 'g-hero', 'Agenda tu llamada gratis por WhatsApp')}<ul class="g-trust"><li>Respuesta rápida</li><li>15 min, sin compromiso</li><li>Garantía +30 % en 90 días</li></ul></div>
      ${p.type !== 'hub' ? `<p class="g-meta">Por el equipo de Owned Map · Actualizado el <time datetime="${p.updated || p.published}">${fecha(p.updated || p.published)}</time>${p.mins ? ` · ${p.mins} min de lectura` : ''}</p>` : ''}
    </header>
    ${p.tool ? p.tool + `\n    <aside class="g-mid g-after-tool"><div><p class="g-mid-t">¿Quieres recuperar ese tráfico?</p><p>En una llamada gratis de 15 minutos te decimos cómo hacerlo en tu caso.</p></div>${ctaBtn(p, 'g-tool')}</aside>` : ''}
    ${toc.length > 2 ? `<nav class="g-toc" aria-label="En esta página"><p>En esta página</p><ol>${toc.map(t => `<li><a href="#${t.id}">${esc(t.t)}</a></li>`).join('')}</ol></nav>` : ''}
    <div class="g-body">
${body}
    </div>
    ${p.faq?.length ? `<section class="g-faq" aria-labelledby="preguntas"><h2 id="preguntas">Preguntas frecuentes</h2>${p.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>` : ''}
    <aside class="g-cta">
      <p class="g-cta-t">${p.cta || '¿Quieres que lo hagamos por ti?'}</p>
      <p>Llamada gratis de 15 minutos: te decimos qué preguntas te están costando clientes y qué haríamos primero. Sin compromiso.</p>
      ${ctaBtn(p, 'g-cta')}
    </aside>
    ${related.length ? `<nav class="g-rel" aria-label="Sigue leyendo"><h2>Sigue leyendo</h2><ul>${related.map(r => `<li><a href="${r.path}">${esc(r.crumb || plain(r.h1))}</a><span>${esc(r.description)}</span></li>`).join('')}</ul></nav>` : ''}
  </article>
</main>
<footer class="g-foot">
  <div class="g-wrap"><a class="g-logo" href="/"><img src="/assets/logo-o.png" alt="" width="22" height="22"><span>OWNED MAP</span></a>
  <p>Agencia de posicionamiento en ChatGPT, Claude, Perplexity, Gemini y Google. <a href="/recursos">Recursos</a> · <a href="/privacidad.html">Privacidad</a> · <a href="/terminos.html">Términos</a> · <a href="mailto:support@ownedmap.com">support@ownedmap.com</a></p></div>
</footer>
<div class="g-sticky">${ctaBtn(p, 'g-sticky', 'Llamada gratis por WhatsApp')}</div>
${p.script ? `<script type="module">\n${p.script}\n</script>` : ''}
</body>
</html>
`;
}
