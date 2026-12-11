// The keyword map: one search intent, one URL. This file is what keeps our pages from competing with each other in Google.
//
// The rules (test/seo-map.test.js fails the build when one is broken):
//  1. Every indexable URL has exactly one `primary` phrase, and no other URL may use it, or one of its `secondary` phrases, in its title, H1 or description.
//  2. A phrase belongs to one URL only, across live pages and the planned ones in PLANNED. Plan the page here BEFORE writing it.
//  3. One page per rival. "X alternative", "X vs Owned Map" and "X review"-style searches are the same intent, so they are answered by that rival's single page
//     (its primary plus its secondaries). Never a second page for the same rival, and never a separate "alternative" page.
//  4. The hub (/compare/) targets only the category phrase. Home targets the product phrase. Legal pages target nothing.
//  5. Each page's title, H1 and description are unique, and the primary appears in the title, the H1 and the first 100 words of the text.
//  6. Retired or renamed URLs answer with a permanent redirect (vercel.json) to the page that now owns the intent. Every live page has a self-referencing canonical.
//  7. Links from one page to another use anchor text that describes the target (its own phrase), never the phrase another URL owns.
//
// `brand` is allowed everywhere: it is our name, not a topic.
export const BRAND = 'owned map';

export const SEO_MAP = [
  { path: '/', type: 'home', primary: 'agencia seo ia', secondary: ['agencia de seo con ia', 'agencia aeo', 'agencia geo', 'agencia de seo para chatgpt'] },
  { path: '/activos', type: 'home', primary: 'track every asset you own', secondary: ['asset tracker', 'personal asset tracker', 'asset tracking app', 'real asset tracker'] },
  { path: '/recursos', type: 'hub', primary: 'recursos de seo para ia', secondary: ['guias de seo para ia'] },
  { path: '/herramientas/calculadora-trafico-ai-overviews', type: 'tool', primary: 'calculadora de trafico perdido por ai overviews', secondary: ['calculadora ai overviews', 'cuanto trafico quitan los ai overviews'] },
  { path: '/guias/aparecer-en-chatgpt-clinica-dental', type: 'guide', primary: 'aparecer en chatgpt siendo una clinica dental', secondary: ['chatgpt para clinicas dentales', 'posicionamiento en chatgpt clinica dental'] },
  { path: '/guias/aparecer-en-chatgpt-inmobiliaria', type: 'guide', primary: 'aparecer en chatgpt siendo una inmobiliaria', secondary: ['chatgpt para inmobiliarias', 'posicionamiento en chatgpt inmobiliaria'] },
  { path: '/guias/aparecer-en-chatgpt-despacho-de-abogados', type: 'guide', primary: 'aparecer en chatgpt siendo un despacho de abogados', secondary: ['chatgpt para despachos de abogados'] },
  { path: '/guias/aparecer-en-chatgpt-clinica-estetica', type: 'guide', primary: 'aparecer en chatgpt siendo una clinica estetica', secondary: ['chatgpt para clinicas esteticas'] },
  { path: '/herramientas/comprobador-robots-txt-bots-ia', type: 'tool', primary: 'comprobador de robots txt para bots de ia', secondary: ['comprobar si bloqueo gptbot'] },
  { path: '/privacy.html', type: 'legal' },
  { path: '/terms.html', type: 'legal' },
  { path: '/privacidad.html', type: 'legal' },
  { path: '/terminos.html', type: 'legal' },
];

/** The content backlog: pages we intend to write, each already owning its phrases so no two pages ever compete.
 *  Order = priority (lowest competition and highest buyer intent first). Move an entry to SEO_MAP when the page goes live. */
export const PLANNED = [
  // Sector guides: same intent, different buyer, so each owns its own vertical phrase
  { path: '/guias/aparecer-en-chatgpt-asesoria-fiscal', type: 'guide', primary: 'aparecer en chatgpt siendo una asesoria', secondary: ['chatgpt para asesorias y gestorias'] },
  { path: '/guias/aparecer-en-chatgpt-empresa-de-reformas', type: 'guide', primary: 'aparecer en chatgpt siendo una empresa de reformas', secondary: ['chatgpt para empresas de reformas'] },
  { path: '/guias/aparecer-en-chatgpt-clinica-de-fisioterapia', type: 'guide', primary: 'aparecer en chatgpt siendo una clinica de fisioterapia', secondary: ['chatgpt para fisioterapeutas'] },
  { path: '/guias/aparecer-en-chatgpt-psicologo', type: 'guide', primary: 'aparecer en chatgpt siendo psicologo', secondary: ['chatgpt para psicologos'] },
  { path: '/guias/aparecer-en-chatgpt-clinica-veterinaria', type: 'guide', primary: 'aparecer en chatgpt siendo una clinica veterinaria', secondary: ['chatgpt para veterinarios'] },
  { path: '/guias/aparecer-en-chatgpt-academia', type: 'guide', primary: 'aparecer en chatgpt siendo una academia', secondary: ['chatgpt para academias y centros de formacion'] },
  { path: '/guias/aparecer-en-chatgpt-empresa-saas', type: 'guide', primary: 'aparecer en chatgpt siendo una empresa saas', secondary: ['chatgpt para empresas de software b2b'] },
  { path: '/guias/aparecer-en-chatgpt-tienda-online', type: 'guide', primary: 'aparecer en chatgpt siendo una tienda online', secondary: ['chatgpt shopping para ecommerce'] },
  { path: '/guias/aparecer-en-chatgpt-hotel', type: 'guide', primary: 'aparecer en chatgpt siendo un hotel', secondary: ['chatgpt para hoteles'] },
  { path: '/guias/aparecer-en-chatgpt-abogado-de-inmigracion-estados-unidos', type: 'guide', primary: 'aparecer en chatgpt siendo abogado de inmigracion', secondary: ['chatgpt para abogados de inmigracion'] },
  // Tools: free, linkable, each answers one task
  { path: '/herramientas/generador-schema-negocio-local', type: 'tool', primary: 'generador de schema para negocio local', secondary: ['generador de datos estructurados localbusiness'] },
  { path: '/herramientas/plantilla-medir-visibilidad-en-ia', type: 'tool', primary: 'plantilla para medir la visibilidad en ia', secondary: ['plantilla de prompts para medir marca en chatgpt'] },
  { path: '/herramientas/calculadora-roi-seo', type: 'tool', primary: 'calculadora de roi de seo', secondary: ['calcular rentabilidad del seo'] },
  // How-to and money guides (informational with buyer intent)
  { path: '/guias/precio-posicionamiento-en-ia', type: 'guide', primary: 'cuanto cuesta aparecer en chatgpt', secondary: ['precio del posicionamiento en ia', 'precio geo seo'] },
  { path: '/guias/medir-trafico-de-chatgpt-en-ga4', type: 'guide', primary: 'medir el trafico de chatgpt en google analytics 4', secondary: ['trafico de chatgpt en ga4'] },
  { path: '/guias/diferencia-entre-seo-aeo-y-geo', type: 'guide', primary: 'diferencia entre seo aeo y geo', secondary: ['que es aeo y geo'] },
  { path: '/guias/permitir-gptbot-robots-txt', type: 'guide', primary: 'permitir gptbot en robots txt', secondary: ['oai searchbot robots txt'] },
  { path: '/guias/datos-estructurados-para-ia', type: 'guide', primary: 'datos estructurados para buscadores de ia', secondary: ['schema para chatgpt'] },
  { path: '/guias/salir-en-ai-overviews', type: 'guide', primary: 'como salir en los ai overviews de google', secondary: ['aparecer en el resumen de ia de google'] },
  { path: '/guias/aparecer-en-perplexity', type: 'guide', primary: 'como aparecer en perplexity', secondary: ['posicionar en perplexity'] },
  { path: '/guias/aparecer-en-gemini', type: 'guide', primary: 'como aparecer en gemini', secondary: ['posicionar en gemini'] },
  // Local pages: one city each, phrased so none overlaps the home's agency phrases
  { path: '/posicionamiento-en-ia/madrid', type: 'local', primary: 'posicionamiento en ia en madrid', secondary: ['seo para chatgpt en madrid'] },
  { path: '/posicionamiento-en-ia/barcelona', type: 'local', primary: 'posicionamiento en ia en barcelona', secondary: ['seo para chatgpt en barcelona'] },
  { path: '/posicionamiento-en-ia/valencia', type: 'local', primary: 'posicionamiento en ia en valencia', secondary: ['seo para chatgpt en valencia'] },
  { path: '/posicionamiento-en-ia/malaga', type: 'local', primary: 'posicionamiento en ia en malaga', secondary: ['seo para chatgpt en malaga'] },
  { path: '/posicionamiento-en-ia/ciudad-de-mexico', type: 'local', primary: 'posicionamiento en ia en ciudad de mexico', secondary: ['seo para chatgpt en mexico'] },
  { path: '/posicionamiento-en-ia/miami', type: 'local', primary: 'posicionamiento en ia en miami', secondary: ['seo para chatgpt en miami'] },
];

/** The phrases a page claims: its primary first, then its secondaries. */
export const phrases = e => [e.primary, ...(e.secondary || [])].filter(Boolean);

export const CLUSTERS = [];
export function groupLinks() { return []; }
