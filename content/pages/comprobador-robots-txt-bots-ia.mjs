export default {
  path: '/herramientas/comprobador-robots-txt-bots-ia',
  type: 'tool',
  published: '2026-12-11',
  kicker: 'Herramienta gratuita',
  crumb: 'Comprobador de robots.txt para bots de IA',
  title: 'Comprobador de robots.txt para bots de IA (gratis) | Owned Map',
  h1: 'Comprobador de robots.txt para bots de IA',
  description: 'Comprobador de robots.txt para bots de IA: pega tu archivo y mira al instante si GPTBot, OAI-SearchBot, ClaudeBot y PerplexityBot pueden leer tu web.',
  lead: 'Este comprobador de robots.txt para bots de IA te dice, en segundos, qué rastreadores de ChatGPT, Claude, Perplexity y Google pueden leer tu web y cuáles tienes bloqueados sin saberlo. Pega tu archivo, elige una ruta y mira el resultado: si bloqueas a los bots de búsqueda, la IA no puede recomendarte.',
  mins: 5,
  tool: `<section class="g-rb" aria-label="Comprobador">
      <label for="rtxt" style="font-weight:600;font-size:14px">Pega el contenido de tu robots.txt <span style="font-weight:400;color:var(--mut)">(ábrelo en tudominio.com/robots.txt)</span></label>
      <textarea id="rtxt" spellcheck="false" placeholder="User-agent: *&#10;Disallow: /admin/"></textarea>
      <div class="g-rb-row">
        <label for="rpath">Ruta a comprobar</label><input id="rpath" value="/" spellcheck="false">
        <button type="button" id="ex1">Ejemplo: bloquea todo a la IA</button>
        <button type="button" id="ex2">Ejemplo: solo bloquea entrenamiento</button>
        <button type="button" id="ex3">Ejemplo: abierto</button>
      </div>
      <div class="g-score" aria-live="polite"><b id="rs-t">Pega tu robots.txt para empezar</b><div class="g-bar2"><i id="rs-b" style="width:0"></i></div><span id="rs-s">Todo se calcula en tu navegador: no enviamos tu archivo a ningún sitio.</span></div>
      <ul class="g-bots" id="bots"></ul>
      <div class="g-rb-fix" id="fix"><p id="fix-t"></p><a class="g-btn g-wa" id="fix-a" href="#" target="_blank" rel="noopener" data-where="g-tool-result">Que lo arreglen por mí</a></div>
    </section>`,
  script: `const $ = id => document.getElementById(id);
// role: 'search' = decides whether you show up in AI answers; 'train' = model training, optional; 'user' = fetches when a person asks
const BOTS = [
  ['OAI-SearchBot', 'search', 'ChatGPT Search'], ['ChatGPT-User', 'user', 'ChatGPT cuando un usuario pide leer tu página'], ['GPTBot', 'train', 'Entrenamiento de modelos de OpenAI'],
  ['Claude-SearchBot', 'search', 'Búsqueda de Claude'], ['Claude-User', 'user', 'Claude cuando un usuario pide leer tu página'], ['ClaudeBot', 'train', 'Entrenamiento de modelos de Anthropic'],
  ['PerplexityBot', 'search', 'Índice de Perplexity'], ['Perplexity-User', 'user', 'Perplexity cuando un usuario pide leer tu página'],
  ['Googlebot', 'search', 'Google Search y AI Overviews'], ['Google-Extended', 'train', 'Entrenamiento de Gemini (no afecta a Google Search)'],
  ['Bingbot', 'search', 'Bing, base de Copilot y de ChatGPT Search'], ['Applebot-Extended', 'train', 'Entrenamiento de Apple Intelligence'], ['CCBot', 'train', 'Common Crawl, base de muchos modelos']
];
const EX = {
  ex1: 'User-agent: GPTBot\\nDisallow: /\\n\\nUser-agent: OAI-SearchBot\\nDisallow: /\\n\\nUser-agent: ClaudeBot\\nDisallow: /\\n\\nUser-agent: PerplexityBot\\nDisallow: /\\n\\nUser-agent: *\\nDisallow: /admin/',
  ex2: 'User-agent: GPTBot\\nDisallow: /\\n\\nUser-agent: ClaudeBot\\nDisallow: /\\n\\nUser-agent: Google-Extended\\nDisallow: /\\n\\nUser-agent: *\\nAllow: /\\nDisallow: /admin/',
  ex3: 'User-agent: *\\nAllow: /\\nDisallow: /admin/\\n\\nSitemap: https://tudominio.com/sitemap.xml'
};
function parse(txt) {
  const groups = []; let cur = null, lastWasUA = false;
  for (let raw of txt.split(/\\r?\\n/)) {
    const line = raw.replace(/#.*/, '').trim(); if (!line) continue;
    const i = line.indexOf(':'); if (i < 0) continue;
    const k = line.slice(0, i).trim().toLowerCase(), v = line.slice(i + 1).trim();
    if (k === 'user-agent') { if (!cur || !lastWasUA) { cur = { agents: [], rules: [] }; groups.push(cur); } cur.agents.push(v.toLowerCase()); lastWasUA = true; }
    else if (k === 'allow' || k === 'disallow') { if (cur) cur.rules.push([k, v]); lastWasUA = false; }
    else lastWasUA = false;
  }
  return groups;
}
const rx = p => new RegExp('^' + p.replace(/[.+?^\${}()|[\\]\\\\]/g, '\\\\$&').replace(/\\*/g, '.*').replace(/\\\\\\$$/, '$'));
function check(groups, bot, path) {
  const name = bot.toLowerCase();
  let rules = groups.filter(g => g.agents.includes(name)).flatMap(g => g.rules), via = bot;
  if (!rules.length && !groups.some(g => g.agents.includes(name))) { rules = groups.filter(g => g.agents.includes('*')).flatMap(g => g.rules); via = '*'; }
  let best = null;
  for (const [t, p] of rules) { if (!p) continue; if (!rx(p).test(path)) continue; if (!best || p.length > best.p.length || (p.length === best.p.length && t === 'allow')) best = { t, p }; }
  const blockedPaths = rules.filter(([t, p]) => t === 'disallow' && p && p !== '/').length;
  if (best && best.t === 'disallow') return { s: 'bl', via, rule: best.p };
  return { s: 'ok', via, n: blockedPaths };
}
const WAURL = 'https://wa.me/34691164929?text=';
function run() {
  const txt = $('rtxt').value, path = ($('rpath').value || '/').trim().startsWith('/') ? $('rpath').value.trim() : '/' + $('rpath').value.trim();
  if (!txt.trim()) { $('bots').innerHTML = ''; $('rs-t').textContent = 'Pega tu robots.txt para empezar'; $('rs-b').style.width = '0'; $('fix').style.display = 'none'; return; }
  const groups = parse(txt), res = BOTS.map(b => ({ name: b[0], role: b[1], d: b[2], r: check(groups, b[0], path) }));
  const search = res.filter(x => x.role === 'search'), okS = search.filter(x => x.r.s !== 'bl').length;
  const blocked = res.filter(x => x.r.s === 'bl'), blockedSearch = search.filter(x => x.r.s === 'bl');
  $('rs-t').textContent = okS + ' de ' + search.length + ' bots de búsqueda pueden leer ' + path;
  $('rs-b').style.width = Math.round(okS / search.length * 100) + '%'; $('rs-b').style.background = blockedSearch.length ? '#F59E0B' : '#22C55E';
  $('rs-s').textContent = blockedSearch.length ? 'Bloqueas: ' + blockedSearch.map(x => x.name).join(', ') + '. Sin ellos, la IA no puede citar tu web.' : 'Los bots que deciden si apareces en las respuestas de la IA tienen acceso. Bloquear los de entrenamiento es una decisión tuya.';
  const lab = { ok: 'Permitido', bl: 'Bloqueado', pa: 'Permitido (con rutas bloqueadas)' }, ic = { ok: '✅', bl: '⛔', pa: '⚠️' }, role = { search: 'Búsqueda · importa para aparecer', train: 'Entrenamiento · opcional', user: 'Acceso bajo petición' };
  $('bots').innerHTML = res.map(x => '<li class="' + x.r.s + '"><span class="ic">' + ic[x.r.s] + '</span><span><b>' + x.name + '</b><small>' + role[x.role] + ' · ' + x.d + (x.r.s === 'bl' ? ' · regla: Disallow ' + x.r.rule : '') + (x.r.n ? ' · ' + x.r.n + ' ruta(s) con Disallow' : '') + (x.r.via === '*' ? ' · aplica el grupo *' : '') + '</small></span><em>' + lab[x.r.s] + '</em></li>').join('');
  const fix = $('fix');
  if (blockedSearch.length) { fix.style.display = 'flex'; $('fix-t').textContent = 'Tu robots.txt bloquea a ' + blockedSearch.length + ' bot(s) de búsqueda de IA. Te lo arreglamos y revisamos el resto de tu visibilidad en una llamada gratis de 15 minutos.'; $('fix-a').href = WAURL + encodeURIComponent('Hola, quiero conseguir clientes a través de Google y ChatGPT en automático y quiero agendar una llamada de 15 minutos (mi robots.txt bloquea: ' + blockedSearch.map(x => x.name).join(', ') + ')'); }
  else fix.style.display = 'none';
}
for (const id of ['ex1', 'ex2', 'ex3']) $(id).addEventListener('click', () => { $('rtxt').value = EX[id].replace(/\\\\n/g, '\\n'); run(); });
$('rtxt').addEventListener('input', run); $('rpath').addEventListener('input', run);`,
  body: `<h2>Qué bots de IA existen y cuáles importan de verdad</h2>
<p>No todos los rastreadores hacen lo mismo, y confundirlos es el origen de la mayoría de los bloqueos accidentales. Hay tres tipos:</p>
<div class="g-vs">
  <div class="si"><b>Bots de búsqueda</b><ul><li>OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot</li><li>Deciden si apareces en las respuestas. Bloquearlos te saca de ellas.</li></ul></div>
  <div class="no"><b>Bots de entrenamiento</b><ul><li>GPTBot, ClaudeBot, Google-Extended, CCBot</li><li>Alimentan modelos. Bloquearlos es opcional y no te quita de la búsqueda.</li></ul></div>
</div>
<p>Los bots «de usuario» (ChatGPT-User, Claude-User, Perplexity-User) entran solo cuando una persona pide a la IA que lea tu página. Si los bloqueas, la IA no puede abrir tu enlace aunque el usuario se lo pida.</p>

<h2>Cómo usar el comprobador paso a paso</h2>
<ol class="g-steps">
  <li><b>Abre tu robots.txt</b>Escribe tudominio.com/robots.txt en el navegador y copia todo el contenido.</li>
  <li><b>Pégalo en la herramienta</b>Se analiza en tu navegador; no enviamos el archivo a ningún servidor.</li>
  <li><b>Elige la ruta</b>Por defecto se comprueba la portada (/). Prueba también /blog/ o la página de tus servicios.</li>
  <li><b>Lee el resultado</b>Cada bot aparece como permitido, bloqueado o con rutas bloqueadas, con la regla que lo afecta.</li>
</ol>

<h2>Por qué se bloquean bots de IA sin querer</h2>
<ul>
  <li><b>Un plugin de seguridad o de SEO</b> que añade reglas de «protección contra IA» por defecto.</li>
  <li><b>Un CDN o cortafuegos</b> (por ejemplo, reglas de bots) que bloquea a los rastreadores antes de que lleguen a leer el robots.txt.</li>
  <li><b>Un <code>Disallow: /</code> en el grupo <code>*</code></b>, heredado de un entorno de pruebas que se subió a producción.</li>
  <li><b>Copiar listas de «bots a bloquear»</b> de un artículo que mezcla entrenamiento y búsqueda.</li>
</ul>
<blockquote><p>Un robots.txt correcto no garantiza que la IA te recomiende, pero uno incorrecto garantiza que no puede. Es la primera comprobación de cualquier auditoría de visibilidad en IA.</p></blockquote>

<h2>Un robots.txt razonable para una empresa de servicios</h2>
<p>Si quieres aparecer en las respuestas de la IA, esta es una base sensata. Los bots de búsqueda quedan abiertos y solo se protegen las rutas privadas:</p>
<pre><code>User-agent: *
Allow: /
Disallow: /admin/
Disallow: /carrito/

Sitemap: https://tudominio.com/sitemap.xml</code></pre>
<p>Si además no quieres que tu contenido entrene modelos, añade grupos propios para <code>GPTBot</code>, <code>ClaudeBot</code> y <code>Google-Extended</code> con <code>Disallow: /</code>, y deja intactos los de búsqueda.</p>

<h2>Qué mirar después del robots.txt</h2>
<p>El robots.txt es solo la puerta. Una vez que los bots pueden entrar, la IA necesita encontrar páginas claras, datos estructurados, una ficha coherente en Google y reseñas con detalle. Puedes ver cómo hacerlo en nuestra guía para <a href="/guias/aparecer-en-chatgpt-clinica-dental">clínicas dentales</a> y comprobar cuánto tráfico te quitan los resúmenes de IA con la <a href="/herramientas/calculadora-trafico-ai-overviews">calculadora de AI Overviews</a>.</p>`,
  faq: [
    ['¿Cómo sé si mi web bloquea a ChatGPT?', 'Pega tu robots.txt en el comprobador y mira OAI-SearchBot y ChatGPT-User. Si salen como bloqueados, ChatGPT no puede leer tu web para citarla. Si salen permitidos pero la IA no te menciona, el problema está en el contenido o en las fuentes, no en el robots.txt.'],
    ['¿Bloquear GPTBot me quita de ChatGPT?', 'No necesariamente. GPTBot es el rastreador de entrenamiento; la búsqueda de ChatGPT usa OAI-SearchBot. Puedes bloquear uno y permitir el otro, y esta herramienta te muestra cada caso por separado.'],
    ['¿La herramienta envía mi robots.txt a algún servidor?', 'No. El análisis se hace en tu navegador, así que el contenido del archivo no sale de tu ordenador.'],
    ['¿Un robots.txt abierto garantiza aparecer en la IA?', 'No. Es una condición necesaria, no suficiente. Después hacen falta páginas claras que respondan a las preguntas de tus clientes, datos estructurados y fuentes externas que te respalden.'],
  ],
  related: ['/herramientas/calculadora-trafico-ai-overviews', '/guias/aparecer-en-chatgpt-inmobiliaria'],
  cta: '¿Quieres una auditoría completa de tu visibilidad en IA?',
};
