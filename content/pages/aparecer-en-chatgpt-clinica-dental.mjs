export default {
  path: '/guias/aparecer-en-chatgpt-clinica-dental',
  type: 'guide',
  published: '2026-12-10',
  kicker: 'Guía por sector · Odontología',
  crumb: 'Aparecer en ChatGPT siendo clínica dental',
  title: 'Cómo aparecer en ChatGPT siendo una clínica dental (guía 2026)',
  h1: 'Cómo aparecer en ChatGPT siendo una clínica dental',
  description: 'Cómo aparecer en ChatGPT siendo una clínica dental: 15 preguntas para medirte, robots.txt, datos estructurados Dentist, directorios que lee la IA y un plan de 90 días.',
  lead: 'Para aparecer en ChatGPT siendo una clínica dental necesitas tres cosas: que los rastreadores de la IA puedan leer tu web, que tu web conteste las preguntas que hacen los pacientes antes de pedir cita, y que otras fuentes fiables (Google, Doctoralia, Top Doctors, prensa local) digan lo mismo que tú sobre tu clínica. Esta guía te da el paso a paso, con las preguntas exactas para medirte y el código que necesitas.',
  mins: 11,
  body: `<h2>Por qué ChatGPT ya decide a qué dentista va tu paciente</h2>
<p>Un paciente que antes buscaba «dentista en Valencia» y comparaba diez fichas de Google ahora pregunta: <em>«¿Qué clínica dental de Valencia me recomiendas para ponerme implantes sin que me cueste una fortuna?»</em>. ChatGPT responde con tres o cuatro nombres y una razón para cada uno. Si tu clínica no está en esa lista, para ese paciente no existe.</p>
<p>La diferencia con Google es importante: en Google podías estar el séptimo y aun así llevarte alguna visita. En una respuesta de IA no hay séptimo puesto. O te nombran o no.</p>

<h2>Paso 1: mide dónde estás con estas 15 preguntas</h2>
<p>Antes de tocar nada, haz una foto de partida. Abre ChatGPT (con la búsqueda activada), Perplexity y Gemini, en una conversación nueva cada vez, y pega estas preguntas cambiando la ciudad y el barrio por los tuyos:</p>
<div class="g-box"><ol>
  <li>¿Cuál es la mejor clínica dental de [ciudad]?</li>
  <li>Recomiéndame un dentista en [barrio] de [ciudad] que atienda urgencias.</li>
  <li>¿Dónde me pongo implantes dentales en [ciudad] a buen precio?</li>
  <li>¿Qué clínica de [ciudad] hace ortodoncia invisible con buenas opiniones?</li>
  <li>¿Cuánto cuesta un implante dental en [ciudad]?</li>
  <li>Dentista en [ciudad] que acepte financiación sin intereses.</li>
  <li>¿Qué clínica dental de [ciudad] es buena para niños?</li>
  <li>Busco un dentista en [ciudad] para el miedo al dentista (sedación).</li>
  <li>¿Dónde hacen carillas de composite en [ciudad]?</li>
  <li>Clínica dental en [ciudad] abierta los sábados.</li>
  <li>¿Qué dentista de [ciudad] tiene mejores opiniones en Google?</li>
  <li>Necesito una endodoncia urgente en [ciudad], ¿adónde voy?</li>
  <li>¿Es fiable [nombre de tu clínica]?</li>
  <li>¿Qué tratamientos hace [nombre de tu clínica] y cuánto cuestan?</li>
  <li>Compara [tu clínica] con [tu competidor principal].</li>
</ol></div>
<p>Apunta en una hoja de cálculo, para cada pregunta y cada asistente: si apareces (sí/no), en qué posición de la lista, qué dice de ti, qué competidores salen y qué fuentes enlaza. Las preguntas 13 a 15 son las más reveladoras: te dicen qué «cree saber» la IA de tu clínica, y a veces es información antigua o equivocada.</p>
<blockquote><p>Repite la medición el mismo día de cada mes, con las mismas preguntas. Las respuestas cambian de una vez a otra, así que lo que importa es la tendencia, no una respuesta suelta.</p></blockquote>

<h2>Paso 2: deja que los rastreadores de IA lean tu web</h2>
<p>Muchas webs de clínicas bloquean a los bots de IA sin saberlo, por un plugin de seguridad o una plantilla de <code>robots.txt</code> copiada. Abre <code>tudominio.com/robots.txt</code> y comprueba que no aparece <code>Disallow: /</code> para estos agentes:</p>
<div class="g-tw"><table>
<thead><tr><th>Agente</th><th>De quién es</th><th>Para qué lo usa</th></tr></thead>
<tbody>
<tr><td><code>OAI-SearchBot</code></td><td>OpenAI</td><td>Mostrar tu web en las búsquedas de ChatGPT</td></tr>
<tr><td><code>ChatGPT-User</code></td><td>OpenAI</td><td>Visitar tu web cuando un usuario pide información en ese momento</td></tr>
<tr><td><code>GPTBot</code></td><td>OpenAI</td><td>Entrenar modelos futuros</td></tr>
<tr><td><code>PerplexityBot</code></td><td>Perplexity</td><td>Indexar tu web para sus respuestas</td></tr>
<tr><td><code>Claude-SearchBot</code></td><td>Anthropic</td><td>Mostrar tu web en las búsquedas de Claude</td></tr>
<tr><td><code>Googlebot</code></td><td>Google</td><td>Búsqueda, AI Overviews y modo IA</td></tr>
</tbody></table></div>
<p>Un <code>robots.txt</code> que permite todo lo necesario puede ser tan simple como este:</p>
<pre><code>User-agent: *
Allow: /

Sitemap: https://tuclinica.com/sitemap.xml</code></pre>
<p>Comprueba también que el contenido importante (tratamientos, precios, equipo) está en el HTML y no se carga solo con JavaScript. Haz clic derecho → «Ver código fuente» en tu página de implantes: si no ves el texto ahí, muchos rastreadores de IA tampoco lo ven.</p>

<h2>Paso 3: una página por tratamiento que conteste de verdad</h2>
<p>La IA cita páginas que responden preguntas concretas. La típica web de clínica con una página de «Servicios» que lista doce tratamientos en dos líneas cada uno no le da nada que citar.</p>
<p>Crea una página para cada tratamiento que te deja margen (implantes, ortodoncia invisible, carillas, blanqueamiento, periodoncia) y que conteste, en este orden:</p>
<ol>
  <li><b>Qué es y para quién</b>, en las dos primeras frases.</li>
  <li><b>Precio orientativo en tu clínica</b>, con rango («desde 990 € el implante, corona aparte»). Es la pregunta que más hacen los pacientes y la que menos webs contestan. Si das un rango claro, la IA tiene un dato tuyo que citar.</li>
  <li><b>Cuánto dura el tratamiento</b> y cuántas visitas hacen falta.</li>
  <li><b>Financiación</b>: meses, si hay intereses, con qué entidad.</li>
  <li><b>Quién lo hace</b>: nombre, número de colegiado y formación del odontólogo.</li>
  <li><b>Preguntas frecuentes reales</b>, sacadas de lo que preguntan los pacientes por teléfono.</li>
</ol>
<p>Cuidado con la publicidad sanitaria: en España está regulada (entre otras normas, por el Real Decreto 1907/1996 y la normativa de tu comunidad autónoma). Evita promesas de resultados, «el mejor dentista» o «sin dolor garantizado». Por suerte, lo que mejor funciona en la IA es lo mismo que la ley permite: datos objetivos y verificables.</p>

<h2>Paso 4: datos estructurados de tipo Dentist</h2>
<p>Schema.org tiene un tipo específico, <code>Dentist</code>, que le dice a los buscadores sin ambigüedad qué eres, dónde estás y cuándo abres. Pégalo en la página de inicio, dentro de una etiqueta <code>&lt;script type="application/ld+json"&gt;</code>:</p>
<pre><code>{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Clínica Dental Ejemplo",
  "url": "https://tuclinica.com/",
  "telephone": "+34 960 000 000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Calle Colón 10",
    "addressLocality": "Valencia",
    "postalCode": "46004",
    "addressCountry": "ES"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 39.4699, "longitude": -0.3763 },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
    "opens": "09:00", "closes": "20:00"
  }],
  "priceRange": "€€",
  "availableService": [
    { "@type": "MedicalProcedure", "name": "Implantes dentales" },
    { "@type": "MedicalProcedure", "name": "Ortodoncia invisible" }
  ],
  "sameAs": [
    "https://www.doctoralia.es/clinicas/tu-clinica",
    "https://www.instagram.com/tuclinica"
  ]
}</code></pre>
<p>El campo <code>sameAs</code> es el más infravalorado: une tu web con tus perfiles en otros sitios, y así la IA entiende que la clínica de Doctoralia, la de Google y la de tu web son la misma.</p>

<h2>Paso 5: las fuentes externas que la IA consulta</h2>
<p>Los asistentes de IA desconfían de lo que una empresa dice de sí misma. Cuando recomiendan una clínica, se apoyan sobre todo en lo que dicen otros. Para una clínica dental en España, estas son las fuentes que conviene tener completas y coherentes:</p>
<div class="g-tw"><table>
<thead><tr><th>Fuente</th><th>Qué revisar</th></tr></thead>
<tbody>
<tr><td>Perfil de Empresa de Google</td><td>Categoría «Dentista», todos los servicios, horario, fotos reales y respuesta a cada reseña</td></tr>
<tr><td>Doctoralia</td><td>Ficha de la clínica y de cada odontólogo, con tratamientos y precios</td></tr>
<tr><td>Top Doctors</td><td>Perfil de los especialistas, sobre todo si hacéis cirugía o implantología</td></tr>
<tr><td>Bing Places</td><td>Muy olvidado y clave: la búsqueda de ChatGPT se ha apoyado en el índice de Bing</td></tr>
<tr><td>Apple Business Connect</td><td>Para aparecer bien en Mapas y en Siri</td></tr>
<tr><td>Colegio de Dentistas de tu provincia</td><td>Que tus odontólogos aparezcan colegiados con el nombre correcto</td></tr>
<tr><td>Prensa local y blogs de barrio</td><td>Una mención en el diario local pesa más que diez directorios genéricos</td></tr>
</tbody></table></div>
<p>La regla de oro: <b>nombre, dirección y teléfono idénticos en todas partes</b>. Si en Google eres «Clínica Dental Sonrisa», en Doctoralia «Sonrisa Dental SL» y en tu web «Dentistas Sonrisa Ruzafa», la IA puede pensar que son tres negocios distintos.</p>
<h3>Las reseñas: qué dicen, no solo cuántas son</h3>
<p>La IA lee el texto de las reseñas. Si cuarenta pacientes escriben «me pusieron implantes y no noté nada», tu clínica queda asociada a «implantes» y a «sin dolor» sin que tú tengas que decirlo. Cuando pidas una reseña, pide al paciente que mencione el tratamiento que se hizo.</p>

<h2>Paso 6: mide las visitas y las citas que llegan desde la IA</h2>
<p>En Google Analytics 4, ve a <b>Informes → Adquisición → Adquisición de tráfico</b> y filtra la fuente de sesión por <code>chatgpt.com</code>, <code>perplexity.ai</code>, <code>gemini.google.com</code>, <code>copilot.microsoft.com</code> y <code>claude.ai</code>. Y añade una pregunta al formulario de cita o al guion de recepción: «¿Cómo nos has conocido?», con la opción «Me lo recomendó ChatGPT u otra IA». Muchos pacientes llegan después de preguntar a la IA pero buscan tu nombre en Google, y esa visita aparece como búsqueda de marca.</p>

<h2>Plan de 90 días para una clínica dental</h2>
<div class="g-tw"><table>
<thead><tr><th>Cuándo</th><th>Qué hacer</th></tr></thead>
<tbody>
<tr><td>Semana 1</td><td>Medición inicial con las 15 preguntas; revisar <code>robots.txt</code> y si el texto está en el HTML</td></tr>
<tr><td>Semanas 2 a 4</td><td>Unificar nombre, dirección y teléfono en Google, Doctoralia, Top Doctors, Bing Places y Apple; añadir el schema Dentist</td></tr>
<tr><td>Semanas 3 a 8</td><td>Una página completa por tratamiento rentable, con precio orientativo, duración, financiación y odontólogo</td></tr>
<tr><td>Semanas 5 a 12</td><td>Campaña de reseñas que mencionen el tratamiento; una o dos menciones en prensa local</td></tr>
<tr><td>Días 30, 60 y 90</td><td>Repetir las 15 preguntas y comparar con la foto inicial</td></tr>
</tbody></table></div>
<p>Los cambios técnicos se notan en semanas; las páginas nuevas, en uno o dos meses; las menciones externas, en trimestres. Por eso conviene empezar por lo que depende solo de ti.</p>`,
  faq: [
    ['¿Cuánto tarda una clínica dental en aparecer en ChatGPT?', 'Depende de cómo esté hoy. Arreglar el acceso de los rastreadores y los datos de la ficha se nota en pocas semanas; las páginas de tratamientos nuevas, en uno o dos meses; y las reseñas y menciones externas, en uno o varios trimestres.'],
    ['¿Se puede pagar para salir en las recomendaciones de ChatGPT?', 'No. Las recomendaciones de ChatGPT no se compran: se basan en la información que encuentra sobre tu clínica en tu web y en fuentes externas. Los anuncios, donde existan, se muestran separados de la respuesta.'],
    ['¿Las opiniones de Doctoralia influyen en ChatGPT?', 'Es una de las fuentes públicas más completas sobre clínicas y odontólogos en España, así que tener la ficha completa y con reseñas detalladas ayuda a que la IA tenga información fiable sobre ti.'],
    ['¿Puedo poner precios en la web de mi clínica dental?', 'Sí, siempre que sean veraces y no induzcan a error. Un precio orientativo con rango y lo que incluye es uno de los datos que más ayudan a que la IA cite tu clínica cuando alguien pregunta cuánto cuesta un tratamiento en tu ciudad.'],
    ['¿Sirve de algo el SEO tradicional para salir en ChatGPT?', 'Sí. La búsqueda de ChatGPT y los AI Overviews se apoyan en índices de búsqueda, así que una web rápida, rastreable y bien posicionada parte con ventaja. Pero no basta: hace falta contenido que responda preguntas y presencia en fuentes externas.'],
  ],
  related: ['/guias/aparecer-en-chatgpt-inmobiliaria', '/herramientas/calculadora-trafico-ai-overviews'],
  cta: '¿Quieres que ChatGPT recomiende tu clínica?',
};
