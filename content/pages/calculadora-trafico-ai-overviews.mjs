export default {
  path: '/herramientas/calculadora-trafico-ai-overviews',
  type: 'tool',
  published: '2026-12-10',
  kicker: 'Herramienta gratuita',
  crumb: 'Calculadora de tráfico perdido por AI Overviews',
  title: 'Calculadora de tráfico perdido por AI Overviews (en euros) | Owned Map',
  h1: 'Calculadora de tráfico perdido por AI Overviews',
  description: 'Calculadora de tráfico perdido por AI Overviews: mete tus clics de Search Console y descubre cuántos clics, leads y euros al mes te quitan los resúmenes de IA de Google.',
  lead: 'Esta calculadora de tráfico perdido por AI Overviews convierte tus datos de Google Search Console en lo que de verdad importa: cuántos clics, cuántos contactos y cuántos euros al mes se quedan en el resumen de IA de Google en lugar de llegar a tu web.',
  mins: 6,
  tool: `<section class="g-calc" aria-label="Calculadora">
      <form id="calc" novalidate>
        <label>Clics orgánicos al mes <small>Search Console → Rendimiento, últimos 28 días</small><input id="clics" type="number" min="0" step="1" value="3000" inputmode="numeric"></label>
        <label>% de esos clics de búsquedas con AI Overview <small>Mira tus 20 consultas principales en Google</small><input id="share" type="number" min="0" max="100" step="1" value="30" inputmode="numeric"></label>
        <label>Posición media en esas búsquedas <small>La columna «Posición» de Search Console</small><select id="pos">
          <option value="1">1</option><option value="2">2</option><option value="3" selected>3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option><option value="9">9</option><option value="10">10</option></select></label>
        <label>% de visitas que te contactan <small>Formularios, llamadas o WhatsApp</small><input id="conv" type="number" min="0" max="100" step="0.1" value="2" inputmode="decimal"></label>
        <label>% de contactos que se hacen clientes <small>Tu tasa de cierre</small><input id="cierre" type="number" min="0" max="100" step="1" value="20" inputmode="numeric"></label>
        <label>Valor medio de un cliente (€) <small>Lo que te deja un cliente en su primer año</small><input id="valor" type="number" min="0" step="10" value="1500" inputmode="numeric"></label>
      </form>
      <div class="g-out" aria-live="polite">
        <div><b id="o-clics">0</b><span>clics perdidos al mes</span></div>
        <div><b id="o-leads">0</b><span>contactos perdidos al mes</span></div>
        <div><b id="o-clientes">0</b><span>clientes perdidos al mes</span></div>
        <div><b id="o-ctr">0 %</b><span>caída de CTR en tu posición</span></div>
        <div class="g-big"><b id="o-euros">0 €</b><span>facturación que se queda en el resumen de IA cada año</span></div>
      </div>
      <p class="g-note">Estimación basada en el estudio de Ahrefs de febrero de 2026 (300.000 palabras clave). No sustituye a tus datos reales: úsala para dimensionar el problema.</p>
    </section>`,
  script: `const $ = id => document.getElementById(id);
// CTR drop when an AI Overview is present, by organic position (Ahrefs, Feb 2026)
const DROP = { 1: .58, 2: .508, 3: .464, 4: .388, 5: .326, 6: .305, 7: .297, 8: .288, 9: .297, 10: .194 };
const n = id => Math.max(0, parseFloat($(id).value.replace(',', '.')) || 0);
const fmt = (v, d = 0) => v.toLocaleString('es-ES', { maximumFractionDigits: d, minimumFractionDigits: d });
function calc() {
  const d = DROP[$('pos').value] ?? .4, aio = n('clics') * Math.min(n('share'), 100) / 100;
  const lost = aio * d / (1 - d); // clicks those searches would have brought without the AI Overview
  const leads = lost * Math.min(n('conv'), 100) / 100, clientes = leads * Math.min(n('cierre'), 100) / 100;
  $('o-clics').textContent = fmt(lost); $('o-leads').textContent = fmt(leads, leads < 10 ? 1 : 0);
  $('o-clientes').textContent = fmt(clientes, clientes < 10 ? 1 : 0); $('o-ctr').textContent = '−' + fmt(d * 100, 1) + ' %';
  $('o-euros').textContent = fmt(clientes * n('valor') * 12) + ' €';
}
$('calc').addEventListener('input', calc); calc();`,
  body: `<h2>Cómo calcula la herramienta el tráfico que pierdes</h2>
<p>La calculadora parte de tus clics actuales, no de una estimación de volumen de búsqueda. Así trabaja con lo que ya mides en <a href="https://search.google.com/search-console" rel="noopener" target="_blank">Google Search Console</a> y no con cifras infladas.</p>
<ol>
  <li><b>Clics afectados.</b> Multiplica tus clics mensuales por el porcentaje que viene de búsquedas donde Google muestra un AI Overview.</li>
  <li><b>Caída de CTR según tu posición.</b> Aplica la caída medida por Ahrefs para esa posición (de −58 % en la primera a −19,4 % en la décima).</li>
  <li><b>Clics que ya no llegan.</b> Si con AI Overview recibes <code>C</code> clics y el CTR cayó un <code>d</code>, sin él habrías recibido <code>C / (1 − d)</code>. La diferencia es lo que pierdes: <code>C × d / (1 − d)</code>.</li>
  <li><b>Contactos, clientes y euros.</b> Esos clics perdidos pasan por tu tasa de contacto, tu tasa de cierre y el valor de un cliente, y el total se lleva a un año.</li>
</ol>
<p>Ejemplo con los valores por defecto: 3.000 clics al mes, un 30 % en búsquedas con AI Overview y posición 3. Son 900 clics afectados; con una caída del 46,4 %, sin el resumen habrías recibido unos 1.679. Pierdes unos 779 clics al mes, que con un 2 % de contacto y un 20 % de cierre son 3 clientes al mes.</p>

<h2>Los datos: cuánto reducen los clics los AI Overviews</h2>
<p>La referencia más sólida publicada hasta ahora es el <a href="https://ahrefs.com/blog/es/ai-overviews-reducen-clics-actualizacion" rel="noopener" target="_blank">estudio de Ahrefs de febrero de 2026</a>. Compara 150.000 palabras clave con AI Overview y 150.000 informativas sin él, con datos agregados de Search Console de diciembre de 2023 y diciembre de 2025.</p>
<div class="g-tw"><table>
<thead><tr><th>Posición en Google</th><th>Caída del CTR con AI Overview</th></tr></thead>
<tbody>
<tr><td>1</td><td>−58,0 %</td></tr><tr><td>2</td><td>−50,8 %</td></tr><tr><td>3</td><td>−46,4 %</td></tr><tr><td>4</td><td>−38,8 %</td></tr><tr><td>5</td><td>−32,6 %</td></tr>
<tr><td>6</td><td>−30,5 %</td></tr><tr><td>7</td><td>−29,7 %</td></tr><tr><td>8</td><td>−28,8 %</td></tr><tr><td>9</td><td>−29,7 %</td></tr><tr><td>10</td><td>−19,4 %</td></tr>
</tbody></table></div>
<p>El dato más llamativo: en la primera posición el CTR medio pasó de un 3,7 % previsto a un 1,6 % real cuando aparece el resumen de IA. Estar primero ya no garantiza el clic.</p>
<blockquote><p>Lo que casi ninguna calculadora te dice: la caída es mayor cuanto mejor posicionado estás. Las empresas que más trabajaron su SEO son las que más tráfico pierden en euros.</p></blockquote>

<h2>Cómo saber qué porcentaje de tus búsquedas tiene AI Overview</h2>
<p>Google no separa los AI Overviews en Search Console: sus impresiones y clics se mezclan con los resultados normales. Para rellenar el segundo campo con un dato razonable:</p>
<ol>
  <li>En Search Console, abre <b>Rendimiento → Consultas</b> y ordena por clics.</li>
  <li>Busca en Google, en una ventana de incógnito, tus 20 consultas principales.</li>
  <li>Apunta cuáles muestran un resumen generado por IA arriba del todo.</li>
  <li>Suma los clics de esas consultas y divídelos entre el total de las 20. Ese es tu porcentaje.</li>
</ol>
<p>Las consultas tipo «qué es», «cómo», «cuánto cuesta» o «diferencia entre» suelen tener AI Overview; las de marca y las de compra directa («comprar», «presupuesto», «cerca de mí»), mucho menos.</p>

<h2>Qué hacer si la calculadora te da una cifra alta</h2>
<p>El tráfico que se queda en el resumen no desaparece: alguien lo recibe. El AI Overview cita fuentes y menciona marcas. El objetivo deja de ser solo «salir primero» y pasa a ser <b>estar dentro de la respuesta</b>.</p>
<h3>1. Responde en las dos primeras frases</h3>
<p>Los resúmenes de IA extraen respuestas concretas. Una página que tarda tres párrafos en llegar al grano tiene menos opciones de ser citada que una que contesta la pregunta en su primera frase y luego la desarrolla.</p>
<h3>2. Da datos que nadie más tiene</h3>
<p>Precios reales, plazos, tablas comparativas, casos con cifras. Un modelo de IA necesita una fuente para cada dato concreto; si solo tú lo publicas, te cita a ti.</p>
<h3>3. Deja entrar a los rastreadores de IA</h3>
<p>Revisa tu <code>robots.txt</code>. Bloquear a <code>OAI-SearchBot</code>, <code>PerplexityBot</code> o <code>Claude-SearchBot</code> te saca de las respuestas de ChatGPT, Perplexity y Claude. Ojo: <code>Google-Extended</code> solo controla el uso de tu contenido para entrenar Gemini; no te saca de los AI Overviews.</p>
<h3>4. Mide las visitas que ya te llegan desde la IA</h3>
<p>En Google Analytics 4, filtra por fuente de sesión <code>chatgpt.com</code>, <code>perplexity.ai</code>, <code>gemini.google.com</code> y <code>claude.ai</code>. ChatGPT añade <code>utm_source=chatgpt.com</code> a los enlaces que muestra, así que esas visitas son fáciles de aislar.</p>

<h2>Limitaciones de esta estimación</h2>
<ul>
  <li>El estudio mide CTR de escritorio con datos agregados; en móvil el resumen ocupa más pantalla y la caída puede ser mayor.</li>
  <li>Las caídas son medias. En tu sector pueden ser distintas, sobre todo en búsquedas locales, donde el mapa de Google compite también por el clic.</li>
  <li>No todas las caídas de tráfico son culpa de la IA: una migración, un cambio de <code>robots.txt</code> o una actualización de Google pueden explicar más que el resumen. Descártalas antes.</li>
</ul>`,
  faq: [
    ['¿Cuánto tráfico quitan los AI Overviews de Google?', 'Según el estudio de Ahrefs de febrero de 2026, el CTR de la primera posición cae un 58 % de media cuando aparece un AI Overview. En la tercera posición la caída es del 46,4 % y en la décima del 19,4 %.'],
    ['¿Puedo ver los clics de AI Overviews en Search Console?', 'No por separado. Google mezcla las impresiones y los clics de los AI Overviews con los resultados normales de búsqueda, así que hay que estimarlos revisando qué consultas muestran el resumen.'],
    ['¿Se puede salir citado dentro de un AI Overview?', 'Sí. Los AI Overviews enlazan las fuentes que usan. Las páginas que responden la pregunta de forma directa, con datos propios y bien estructurados, tienen más opciones de ser citadas.'],
    ['¿Bloquear Google-Extended me saca de los AI Overviews?', 'No. Google-Extended controla si tu contenido se usa para entrenar y mejorar Gemini, pero no afecta a la aparición en la Búsqueda de Google ni en los AI Overviews.'],
  ],
  related: ['/guias/aparecer-en-chatgpt-clinica-dental', '/guias/aparecer-en-chatgpt-inmobiliaria'],
  cta: '¿Tu cifra es alta? Recuperemos ese tráfico',
};
