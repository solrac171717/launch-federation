export default {
  path: '/guias/aparecer-en-chatgpt-inmobiliaria',
  type: 'guide',
  published: '2026-12-11',
  kicker: 'Guía por sector · Inmobiliario',
  crumb: 'Aparecer en ChatGPT siendo inmobiliaria',
  title: 'Cómo aparecer en ChatGPT siendo una inmobiliaria (guía 2026)',
  h1: 'Cómo aparecer en ChatGPT siendo una inmobiliaria',
  description: 'Cómo aparecer en ChatGPT siendo una inmobiliaria: preguntas de compradores y vendedores para medirte, páginas de barrio con datos propios, schema RealEstateAgent y portales.',
  lead: 'Para aparecer en ChatGPT siendo una inmobiliaria no basta con tener pisos publicados en los portales: la IA recomienda agencias que demuestran conocer una zona concreta, con datos propios del mercado, reseñas que hablan de operaciones reales y una ficha coherente en Google y en los portales. Esta guía te explica cómo conseguirlo, tanto si captas compradores como si buscas propietarios que quieren vender.',
  mins: 10,
  body: `<h2>Lo que cambia cuando el cliente pregunta a la IA</h2>
<p>El comprador ya no solo filtra en un portal. Pregunta: <em>«Quiero comprar un piso de tres habitaciones en Ruzafa por menos de 300.000 euros, ¿con qué inmobiliaria hablo?»</em>. Y el propietario, que es el cliente que más vale para una agencia, pregunta: <em>«¿Qué inmobiliaria de Málaga vende más rápido y cobra menos comisión?»</em>.</p>
<p>A la primera pregunta un portal puede responder con anuncios. A la segunda, no. Ahí la IA tiene que recomendar agencias por su nombre, y lo hace con lo que encuentra sobre ellas en la web: su conocimiento de la zona, sus reseñas y lo que dicen otros sitios.</p>
<blockquote><p>La captación de propietarios es donde la IA más pesa para una inmobiliaria: el vendedor investiga semanas antes de firmar una exclusiva, y cada vez más lo hace preguntando a ChatGPT.</p></blockquote>

<h2>Mide tu punto de partida: 12 preguntas de compradores y vendedores</h2>
<p>Haz estas preguntas en ChatGPT (con búsqueda), Perplexity y Gemini, cada una en una conversación nueva, con tu ciudad y tus barrios:</p>
<div class="g-tw"><table>
<thead><tr><th>Preguntas de vendedores (captación)</th><th>Preguntas de compradores</th></tr></thead>
<tbody>
<tr><td>¿Qué inmobiliaria me recomiendas para vender mi piso en [barrio]?</td><td>¿Qué inmobiliaria de [ciudad] tiene más pisos en [barrio]?</td></tr>
<tr><td>¿Cuánto cobra de comisión una inmobiliaria en [ciudad]?</td><td>Busco casa con jardín en [zona], ¿con qué agencia hablo?</td></tr>
<tr><td>¿Qué agencia vende más rápido en [ciudad]?</td><td>Inmobiliaria en [ciudad] que ayude a extranjeros a comprar</td></tr>
<tr><td>¿Cuánto vale mi piso de 90 m² en [barrio]?</td><td>¿Es buen momento para comprar en [barrio]?</td></tr>
<tr><td>¿Me conviene firmar una exclusiva con una inmobiliaria?</td><td>¿Qué opiniones tiene [tu agencia]?</td></tr>
<tr><td>[Tu agencia] o [tu competidor], ¿cuál es mejor para vender?</td><td>Inmobiliaria en [ciudad] que gestione la hipoteca</td></tr>
</tbody></table></div>
<p>Anota si apareces, con qué descripción, qué competidores salen y qué fuentes cita. En las preguntas de valoración («¿cuánto vale mi piso?») fíjate en qué webs usa la IA para dar cifras: esas son las fuentes que tienes que superar con tus propios datos.</p>

<h2>Páginas de barrio con datos que solo tú tienes</h2>
<p>Esta es la palanca más potente y la que casi ninguna inmobiliaria usa bien. Los portales publican precios medios de oferta por zona. Lo que no tienen es lo que tú sabes por tus operaciones: a qué precio se cierra de verdad, cuánto se negocia y cuánto tarda en venderse un piso en cada calle.</p>
<p>Crea una página por cada barrio o zona donde trabajas, y actualízala cada trimestre con:</p>
<ul>
  <li><b>Precio de cierre medio</b> por metro cuadrado de tus operaciones, frente al precio de oferta de los portales. La diferencia (el margen de negociación) es un dato que la IA no encuentra en ningún otro sitio.</li>
  <li><b>Días medios hasta la venta</b> en la zona, según tus operaciones.</li>
  <li><b>Qué tipo de comprador busca ahí</b>: familias, inversores, extranjeros, primera vivienda.</li>
  <li><b>Calles y edificios con más demanda</b>, colegios, transporte y lo que cambia en la zona (obras, nuevas líneas, licencias).</li>
  <li><b>Pisos vendidos recientemente</b> en la zona, sin datos personales: superficie, habitaciones, precio de salida, precio de cierre y plazo.</li>
</ul>
<p>Con unas pocas operaciones al trimestre ya tienes datos propios. Indica siempre el periodo y cuántas operaciones lo respaldan: la transparencia hace el dato más citable, no menos.</p>
<h3>Una página para el propietario que quiere vender</h3>
<p>Además de las páginas de barrio, crea una página clara de «vender tu piso en [ciudad]» que conteste lo que el vendedor pregunta antes de llamar: qué comisión cobras y qué incluye, si trabajas en exclusiva y por qué, cuánto tardas de media en vender, qué gastos tiene la venta y cómo haces la valoración. La pregunta de la comisión es la que más esquiva el sector; contestarla con un rango claro te diferencia.</p>

<h2>Datos estructurados RealEstateAgent</h2>
<p>Schema.org tiene el tipo <code>RealEstateAgent</code> para agencias inmobiliarias. Añádelo a tu página de inicio y declara las zonas que cubres con <code>areaServed</code>:</p>
<pre><code>{
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "Inmobiliaria Ejemplo",
  "url": "https://tuinmobiliaria.com/",
  "telephone": "+34 950 000 000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Calle Larios 5",
    "addressLocality": "Málaga",
    "postalCode": "29005",
    "addressCountry": "ES"
  },
  "areaServed": [
    { "@type": "Place", "name": "Centro, Málaga" },
    { "@type": "Place", "name": "El Palo, Málaga" },
    { "@type": "Place", "name": "Teatinos, Málaga" }
  ],
  "knowsLanguage": ["es", "en", "de"],
  "sameAs": [
    "https://www.idealista.com/pro/tu-agencia/",
    "https://www.instagram.com/tuagencia"
  ]
}</code></pre>
<p>El campo <code>knowsLanguage</code> importa más de lo que parece: en zonas con mucho comprador extranjero, la IA responde a preguntas como «inmobiliaria en Málaga que hable alemán», y ese dato estructurado le ayuda a responder con tu nombre.</p>

<h2>Portales, Google y reseñas: dónde lee la IA sobre tu agencia</h2>
<div class="g-tw"><table>
<thead><tr><th>Mercado</th><th>Fuentes que conviene tener completas</th></tr></thead>
<tbody>
<tr><td>España</td><td>Perfil de Empresa de Google, Idealista, Fotocasa, Habitaclia, pisos.com, Bing Places</td></tr>
<tr><td>México</td><td>Perfil de Empresa de Google, Inmuebles24, Lamudi, Vivanuncios, Bing Places</td></tr>
<tr><td>Hispanos en EE. UU.</td><td>Perfil de Empresa de Google, Zillow, Realtor.com, Yelp, Bing Places</td></tr>
</tbody></table></div>
<p>En todos los casos, mismo nombre comercial, misma dirección y mismo teléfono en cada perfil. Y en las reseñas, igual que con las páginas de barrio, lo que cuenta es el detalle: una reseña que dice «vendieron nuestro piso de Teatinos en 3 semanas y por encima de lo que esperábamos» le da a la IA una zona, un plazo y un resultado asociados a tu nombre. Pide a cada cliente que cuente qué operación hicisteis y dónde.</p>
<p>Las menciones en prensa local (informes de mercado, declaraciones sobre precios de la zona) son el siguiente escalón. Si publicas tus datos trimestrales de barrio, tienes algo que ofrecer a los periodistas, y cada artículo que te cita es otra fuente fiable que la IA puede usar.</p>

<h2>Los errores técnicos más comunes en webs inmobiliarias</h2>
<ul>
  <li><b>Fichas de inmuebles que se cargan con JavaScript</b> desde el CRM o un iframe. Si el texto no está en el código fuente, los rastreadores de IA no lo leen.</li>
  <li><b>Miles de fichas vendidas sin redirigir</b>, que devuelven errores o páginas vacías. Redirige cada ficha vendida a la página de su barrio.</li>
  <li><b>Descripciones copiadas del portal</b>. Si tu ficha dice lo mismo que la de Idealista, la IA cita a Idealista.</li>
  <li><b>Bots de IA bloqueados</b> en <code>robots.txt</code> por el proveedor del CRM o un plugin. Comprueba que <code>OAI-SearchBot</code>, <code>PerplexityBot</code> y <code>Claude-SearchBot</code> tienen acceso.</li>
</ul>

<h2>Plan de 90 días para una inmobiliaria</h2>
<div class="g-tw"><table>
<thead><tr><th>Cuándo</th><th>Qué hacer</th></tr></thead>
<tbody>
<tr><td>Semana 1</td><td>Medición con las 12 preguntas; revisión técnica de fichas, redirecciones y <code>robots.txt</code></td></tr>
<tr><td>Semanas 2 a 4</td><td>Unificar datos en Google, portales y Bing Places; schema RealEstateAgent con zonas e idiomas</td></tr>
<tr><td>Semanas 3 a 8</td><td>Página de vender tu piso con comisión y plazos; páginas de tus 3 a 5 barrios principales con datos propios</td></tr>
<tr><td>Semanas 6 a 12</td><td>Reseñas detalladas por operación; enviar tus datos trimestrales a la prensa local</td></tr>
<tr><td>Días 30, 60 y 90</td><td>Repetir las preguntas y comparar apariciones, descripciones y competidores</td></tr>
</tbody></table></div>`,
  faq: [
    ['¿Los portales inmobiliarios me quitan visibilidad en ChatGPT?', 'En las búsquedas de pisos concretos, los portales suelen ganar porque tienen más anuncios. Pero cuando alguien pide que le recomienden una agencia, sobre todo para vender, la IA nombra inmobiliarias, y ahí compites con otras agencias, no con los portales.'],
    ['¿Qué datos de mercado puedo publicar sin incumplir la protección de datos?', 'Datos agregados de tus operaciones: precios de cierre medios por zona, plazos de venta y márgenes de negociación, y operaciones sin datos que permitan identificar a compradores o vendedores, como nombres o portal y piso exactos.'],
    ['¿Sirve tener la web en varios idiomas para aparecer en ChatGPT?', 'Sí, si tus clientes preguntan en esos idiomas. Un comprador alemán que pregunta en alemán recibe recomendaciones basadas en contenido en alemán, así que una versión traducida de tus páginas de barrio puede ponerte en esas respuestas.'],
    ['¿Cuánto tarda una inmobiliaria en aparecer en las respuestas de la IA?', 'Los arreglos técnicos y de fichas se notan en semanas; las páginas de barrio con datos propios, en uno o dos meses; y las reseñas y menciones en prensa, a lo largo de varios trimestres.'],
  ],
  related: ['/guias/aparecer-en-chatgpt-clinica-dental', '/herramientas/calculadora-trafico-ai-overviews'],
  cta: '¿Quieres que ChatGPT recomiende tu inmobiliaria?',
};
