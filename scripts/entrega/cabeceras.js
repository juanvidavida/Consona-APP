/**
 * Cabeceras HTTP de la app, en un solo sitio (CON-030 §9.3; revisión del 08-12, CE-01).
 *
 * De aquí salen el .htaccess de Apache, las directivas de nginx de Plesk y la CSP que va
 * dentro de index.html. La CSP va también en la página porque, en Plesk, nginx puede servir
 * los archivos estáticos sin pasar por Apache, y entonces el .htaccess no se aplica (lo vio
 * el banco de dispositivos).
 *
 * connect-src: hoy 'self', porque la app no habla con nadie más. Cuando exista el servidor
 * intermediario, se añade su origen exacto, y solo ese (§10.1).
 */

export const DIRECTIVAS_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
]

/** La CSP de la cabecera HTTP. */
export const CSP = DIRECTIVAS_CSP.join('; ')

/** La de la página: frame-ancestors no vale en una etiqueta <meta>, solo en la cabecera. */
export const CSP_META = DIRECTIVAS_CSP.filter((d) => !d.startsWith('frame-ancestors')).join('; ')

/**
 * Solo este subdominio, sin includeSubDomains ni preload: la precarga se decide para todo el
 * dominio, con la página de presentación (CE-02).
 */
export const HSTS = 'max-age=31536000'

export const CABECERAS = {
  'Content-Security-Policy': CSP,
  'Strict-Transport-Security': HSTS,
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  // Siempre se revalida: la actualización es automática (D-04) y debe verse al momento
  'Cache-Control': 'no-cache',
  // La app de ella no debe aparecer en buscadores (V-09)
  'X-Robots-Tag': 'noindex, nofollow',
}

const comillas = (v) => `"${v.replaceAll('"', '\\"')}"`

/** El .htaccess de Apache. */
export function htaccess() {
  return [
    '# Generado por scripts/entrega/preparar.js desde cabeceras.js. No editar a mano.',
    '<IfModule mod_headers.c>',
    ...Object.entries(CABECERAS).map(([k, v]) => `  Header always set ${k} ${comillas(v)}`),
    '</IfModule>',
    'Options -Indexes',
    'AddType application/manifest+json .webmanifest',
    'AddType text/javascript .js',
    '',
  ].join('\n')
}

/** Las «directivas adicionales de nginx» del subdominio en Plesk. */
export function nginx() {
  return [
    '# Generado por scripts/entrega/preparar.js desde cabeceras.js. No editar a mano.',
    ...Object.entries(CABECERAS).map(([k, v]) => `add_header ${k} ${comillas(v)} always;`),
    '',
  ].join('\n')
}
