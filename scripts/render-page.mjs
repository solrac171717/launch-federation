// Renders a content page (guide, tool or hub) from content/pages/*.mjs into a full HTML document.
// One template for every article, so each new page gets the same SEO basics: canonical, Open Graph, JSON-LD
// (Article or WebApplication, FAQPage, BreadcrumbList), table of contents, FAQ, related links and the WhatsApp CTA.

export const WA = 'https://wa.me/34691164929?text=Hola%2C%20quiero%20conseguir%20clientes%20a%20trav%C3%A9s%20de%20Google%20y%20ChatGPT%20en%20autom%C3%A1tico%20y%20quiero%20agendar%20una%20llamada%20de%2015%20minutos';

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
  const { html: body, toc } = withToc(p.body);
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
    <a class="g-btn g-btn-sm" href="${WA}" target="_blank" rel="noopener" data-where="g-header">Reservar llamada</a>
  </div>
</header>
<main id="main" class="g-wrap">
  <nav class="g-crumbs" aria-label="Migas de pan">${crumbs.map((c, i) => i < crumbs.length - 1 ? `<a href="${c.path}">${esc(c.name)}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${esc(c.name)}</span>`).join('')}</nav>
  <article class="g-art${p.type === 'tool' ? ' g-tool-page' : ''}">
    <header class="g-head">
      ${p.kicker ? `<p class="g-kick">${esc(p.kicker)}</p>` : ''}
      <h1>${p.h1}</h1>
      <p class="g-lead">${p.lead}</p>
      ${p.type !== 'hub' ? `<p class="g-meta">Por el equipo de Owned Map · Actualizado el <time datetime="${p.updated || p.published}">${fecha(p.updated || p.published)}</time>${p.mins ? ` · ${p.mins} min de lectura` : ''}</p>` : ''}
    </header>
    ${p.tool || ''}
    ${toc.length > 2 ? `<nav class="g-toc" aria-label="En esta página"><p>En esta página</p><ol>${toc.map(t => `<li><a href="#${t.id}">${esc(t.t)}</a></li>`).join('')}</ol></nav>` : ''}
    <div class="g-body">
${body}
    </div>
    ${p.faq?.length ? `<section class="g-faq" aria-labelledby="preguntas"><h2 id="preguntas">Preguntas frecuentes</h2>${p.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>` : ''}
    <aside class="g-cta">
      <p class="g-cta-t">${p.cta || '¿Quieres que lo hagamos por ti?'}</p>
      <p>Te decimos en 15 minutos qué preguntas te están costando clientes y qué haríamos primero. Sin compromiso.</p>
      <a class="g-btn" href="${WA}" target="_blank" rel="noopener" data-where="g-cta">Hablar por WhatsApp</a>
    </aside>
    ${related.length ? `<nav class="g-rel" aria-label="Sigue leyendo"><h2>Sigue leyendo</h2><ul>${related.map(r => `<li><a href="${r.path}">${esc(r.crumb || plain(r.h1))}</a><span>${esc(r.description)}</span></li>`).join('')}</ul></nav>` : ''}
  </article>
</main>
<footer class="g-foot">
  <div class="g-wrap"><a class="g-logo" href="/"><img src="/assets/logo-o.png" alt="" width="22" height="22"><span>OWNED MAP</span></a>
  <p>Agencia de posicionamiento en ChatGPT, Claude, Perplexity, Gemini y Google. <a href="/recursos">Recursos</a> · <a href="/privacidad.html">Privacidad</a> · <a href="/terminos.html">Términos</a> · <a href="mailto:support@ownedmap.com">support@ownedmap.com</a></p></div>
</footer>
${p.script ? `<script type="module">\n${p.script}\n</script>` : ''}
</body>
</html>
`;
}
