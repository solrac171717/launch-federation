export default {
  path: '/guias/aparecer-en-chatgpt-despacho-de-abogados',
  type: 'guide',
  published: '2026-12-11',
  kicker: 'Guía por sector · Despachos de abogados',
  crumb: 'Aparecer en ChatGPT siendo un despacho de abogados',
  title: 'Cómo aparecer en ChatGPT siendo un despacho de abogados (2026)',
  h1: 'Cómo aparecer en ChatGPT siendo un despacho de abogados',
  description: 'Cómo aparecer en ChatGPT siendo un despacho de abogados: qué preguntan los clientes, qué páginas crear por área, schema LegalService y reseñas.',
  lead: 'Para aparecer en ChatGPT siendo un despacho de abogados hay que ser la respuesta más clara a una pregunta muy concreta: «¿qué abogado me recomiendas para mi problema en mi ciudad?». La IA no recomienda al despacho más grande, sino al que explica mejor un área, deja claro dónde ejerce y tiene reseñas y fuentes que lo respaldan. Esta guía te dice cómo conseguirlo, paso a paso y sin saltarte la deontología.',
  mins: 10,
  body: `<div class="g-stats">
  <div><b>12</b><span>preguntas reales para medir si tu despacho ya sale en la IA</span></div>
  <div><b>1 por área</b><span>una página por área de práctica, no una lista de servicios</span></div>
  <div><b>90 días</b><span>para repetir la medición y ver qué ha cambiado</span></div>
</div>

<h2>Así pregunta un cliente a la IA (y así responde)</h2>
<p>Un cliente con un despido, una herencia con conflicto o una reclamación a un banco no teclea «abogado laboralista». Cuenta su caso entero. Y la IA contesta con nombres:</p>
<div class="g-chat">
  <small>Cliente</small><p class="u">Me han despedido sin avisar tras 6 años en la empresa en Sevilla. ¿Con qué abogado laboralista hablo?</p>
  <small>ChatGPT</small><p class="a">Hay varios despachos en Sevilla especializados en derecho laboral. <b>Despacho Ejemplo</b> explica en su web los plazos del despido y publica reseñas de casos similares; <span class="g-bad">el despacho B</span> no detalla sus áreas…</p>
</div>
<p>Si tu despacho no está en esa respuesta, el cliente ni siquiera llega a compararte. La buena noticia: la IA se fija en cosas que puedes arreglar, y la mayoría de los despachos no las tiene hechas.</p>

<h2>Mide tu punto de partida con 12 preguntas reales</h2>
<p>Hazlas en ChatGPT (con búsqueda activada), Perplexity y Gemini, cada una en una conversación nueva, cambiando [ciudad] y [área] por las tuyas:</p>
<div class="g-tw"><table>
<thead><tr><th>Para captar casos</th><th>Para comparar y decidir</th></tr></thead>
<tbody>
<tr><td>Me han despedido en [ciudad], ¿qué abogado laboralista me recomiendas?</td><td>¿Cuánto cobra un abogado de [área] en [ciudad]?</td></tr>
<tr><td>Abogado de herencias en [ciudad] para un testamento con conflicto</td><td>¿Qué opiniones tiene [tu despacho]?</td></tr>
<tr><td>Abogado de divorcios en [ciudad] con experiencia en custodia compartida</td><td>[Tu despacho] o [competidor] para un divorcio</td></tr>
<tr><td>Abogado para reclamar a mi banco por cláusulas abusivas</td><td>¿Qué debo preguntar a un abogado en la primera consulta?</td></tr>
<tr><td>Abogado mercantil para una empresa en [ciudad]</td><td>¿Puedo hacer la primera consulta gratis o por videollamada?</td></tr>
<tr><td>Abogado de extranjería en [ciudad] para arraigo o nacionalidad</td><td>¿Qué despacho de [ciudad] lleva más casos de [área]?</td></tr>
</tbody></table></div>
<p>Apunta tres cosas por pregunta: si sales, con qué descripción y qué fuentes cita la IA. Esas fuentes son tu lista de trabajo.</p>

<h2>Una página por área de práctica, no una página de «servicios»</h2>
<p>El error más común en webs de despachos es una sola página con una lista de áreas en viñetas. La IA no puede recomendarte para «despido improcedente en Sevilla» si tu web solo dice «Derecho laboral». Crea una página por cada área en la que quieras clientes, y que cada una conteste lo que el cliente pregunta antes de llamar:</p>
<ol class="g-steps">
  <li><b>Qué casos llevas exactamente</b>Despido improcedente, despido disciplinario, ERE… no «derecho laboral» en general.</li>
  <li><b>Plazos y pasos reales</b>Por ejemplo, el plazo para impugnar un despido y qué documentos reunir. Es lo que la IA cita.</li>
  <li><b>Cuánto cuesta y cómo cobras</b>Un rango claro, honorarios fijos o a éxito si aplica. La pregunta del precio es la que casi nadie contesta.</li>
  <li><b>Quién lo lleva</b>Nombre, colegiación y experiencia del abogado responsable, con enlace a su ficha.</li>
  <li><b>Dónde ejerces</b>Ciudad, juzgados y provincias. Si atiendes por videollamada en toda España, dilo.</li>
</ol>
<p>Una página así, de 800 a 1.200 palabras, vale más que diez entradas de blog genéricas sobre «novedades legislativas».</p>

<h2>Datos estructurados: LegalService y el abogado como Person</h2>
<p>Schema.org tiene el tipo <code>LegalService</code> para despachos y bufetes. Añádelo a tu portada, con las áreas y el territorio donde ejerces:</p>
<pre><code>{
  "@context": "https://schema.org",
  "@type": "LegalService",
  "name": "Despacho Ejemplo Abogados",
  "url": "https://despachoejemplo.es/",
  "telephone": "+34 950 000 000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Calle Sierpes 10",
    "addressLocality": "Sevilla",
    "postalCode": "41004",
    "addressCountry": "ES"
  },
  "areaServed": ["Sevilla", "Provincia de Sevilla"],
  "knowsAbout": ["Despido improcedente", "Herencias", "Divorcios"],
  "sameAs": ["https://www.linkedin.com/company/despacho-ejemplo"]
}</code></pre>
<p>Marca además a cada abogado con una página propia y datos de <code>Person</code> (nombre, colegio profesional y áreas). La IA recomienda a menudo a una persona, no a una marca.</p>

<h2>Reseñas, colegio y prensa: lo que la IA usa para fiarse de ti</h2>
<div class="g-vs">
  <div class="no"><b>Reseña que no ayuda</b><ul><li>«Muy buen servicio, recomendable.»</li><li>Sin área, sin ciudad, sin resultado.</li></ul></div>
  <div class="si"><b>Reseña que sí ayuda</b><ul><li>«Me llevaron mi despido en Sevilla y lo resolvieron en 4 meses.»</li><li>Área, ciudad y plazo en una frase.</li></ul></div>
</div>
<p>Pide a cada cliente satisfecho que cuente qué caso llevasteis, dónde y cómo acabó. Respeta siempre el secreto profesional: no pidas ni publiques detalles que identifiquen el asunto, y deja que sea el cliente quien lo escriba. Para el resto de fuentes:</p>
<ul>
  <li><b>Perfil de Empresa de Google y Bing Places</b> con el mismo nombre, dirección y teléfono que tu web.</li>
  <li><b>Directorio de tu colegio de abogados</b>: es una fuente institucional, de las que más pesa.</li>
  <li><b>Prensa local y especializada</b>: una columna firmada en un medio de tu ciudad vale más que veinte enlaces de directorios.</li>
  <li><b>Perfiles profesionales</b> de cada abogado (LinkedIn y publicaciones) coherentes con la web.</li>
</ul>

<h2>Lo que tienes que vigilar: publicidad y deontología</h2>
<p>La abogacía tiene límites claros en la comunicación: no se promete un resultado, no se capta clientela de forma indebida y la información debe ser veraz. Cumple las normas deontológicas de tu colegio y evita frases como «ganamos todos los casos» o «éxito garantizado». Escribir contenido útil, preciso y con la experiencia real del despacho no solo respeta esas normas: es exactamente lo que la IA premia.</p>

<h2>Plan de 90 días para un despacho</h2>
<ol class="g-steps">
  <li><b>Semana 1: medir</b>Las 12 preguntas en tres IA, y revisión de si tu web deja pasar a los bots de búsqueda.</li>
  <li><b>Semanas 2 a 4: base técnica</b>Perfiles de Google, Bing y colegio unificados; schema LegalService; fichas de cada abogado.</li>
  <li><b>Semanas 3 a 8: páginas por área</b>Empieza por las 2 o 3 áreas que más facturan, con plazos, honorarios y casos tipo.</li>
  <li><b>Semanas 6 a 12: autoridad</b>Reseñas detalladas, una columna en prensa local y menciones de tus abogados.</li>
  <li><b>Días 30, 60 y 90: repetir</b>Las mismas 12 preguntas, para ver qué ha cambiado y qué falta.</li>
</ol>`,
  faq: [
    ['¿Puede un despacho pequeño aparecer en ChatGPT frente a bufetes grandes?', 'Sí, sobre todo en áreas y ciudades concretas. La IA recomienda por especialización y claridad, así que un despacho de tres abogados con una página excelente sobre herencias en su ciudad puede salir antes que un bufete grande con una página genérica.'],
    ['¿Hay problema deontológico en intentar aparecer en la IA?', 'No, mientras tu comunicación sea veraz, no prometa resultados y respete el secreto profesional. Comprueba siempre la normativa de tu colegio. Lo que funciona en IA, contenido útil y verificable, encaja con esas normas.'],
    ['¿Sirven los directorios jurídicos de pago?', 'Solo si son fuentes reales que la IA cita en tus preguntas de prueba. Mira qué fuentes aparecen en las respuestas de tus 12 preguntas y empieza por esas, en lugar de pagar por cualquier directorio.'],
    ['¿Cuánto tarda un despacho en notar resultados?', 'Los arreglos técnicos y las páginas por área suelen notarse en uno o dos meses. Las reseñas y la prensa local se acumulan durante varios trimestres, por eso medimos cada 30 días.'],
  ],
  related: ['/guias/aparecer-en-chatgpt-clinica-dental', '/herramientas/calculadora-trafico-ai-overviews'],
  cta: '¿Quieres que ChatGPT recomiende tu despacho?',
};
