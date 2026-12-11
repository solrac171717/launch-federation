// Every content page (guides, tools and the hub). Add a new page by creating its module and listing it here,
// after giving it its own phrases in content/seo-map.mjs (test/seo-map.test.js checks both).
import calculadora from './calculadora-trafico-ai-overviews.mjs';
import dental from './aparecer-en-chatgpt-clinica-dental.mjs';
import inmobiliaria from './aparecer-en-chatgpt-inmobiliaria.mjs';
import abogados from './aparecer-en-chatgpt-despacho-de-abogados.mjs';
import estetica from './aparecer-en-chatgpt-clinica-estetica.mjs';
import robots from './comprobador-robots-txt-bots-ia.mjs';

const ARTICLES = [calculadora, robots, dental, inmobiliaria, abogados, estetica];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const section = (title, items) => items.length ? `<h2>${title}</h2>\n<ul class="g-cards">${items.map(p => `<li><small>${esc(p.kicker || '')}</small><a href="${p.path}">${esc(p.crumb)}</a><p>${esc(p.description)}</p></li>`).join('')}</ul>` : '';

const hub = {
  path: '/recursos',
  type: 'hub',
  crumb: 'Recursos',
  title: 'Recursos de SEO para IA: guías y herramientas gratis | Owned Map',
  h1: 'Recursos de SEO para IA',
  description: 'Recursos de SEO para IA en español: guías por sector y herramientas gratuitas para que ChatGPT, Perplexity, Gemini y Google recomienden tu empresa.',
  lead: 'Recursos de SEO para IA en español, hechos por el equipo de Owned Map: guías prácticas por sector y herramientas gratuitas para medir y mejorar cómo te recomiendan ChatGPT, Perplexity, Gemini y los AI Overviews de Google.',
  body: [section('Herramientas gratuitas', ARTICLES.filter(p => p.type === 'tool')), section('Guías por sector', ARTICLES.filter(p => p.type === 'guide'))].join('\n'),
};

export const PAGES = [hub, ...ARTICLES];
