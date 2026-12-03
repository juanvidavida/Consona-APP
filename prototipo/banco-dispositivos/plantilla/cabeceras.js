/**
 * Cabeceras HTTP del banco de dispositivos, en un solo sitio.
 *
 * Las usan preparar.mjs (para escribir el .htaccess de Apache y la
 * configuración de nginx de Plesk) y servir.mjs (servidor local). Son las de
 * CON-030 §9.3, con connect-src 'none' porque estas páginas no hablan con nadie.
 */

export const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "connect-src 'none'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join('; ')

export const CABECERAS = {
  'Content-Security-Policy': CSP,
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
}

/** Solo en HTTPS. Sin includeSubDomains: afecta únicamente a este subdominio. */
export const HSTS = 'max-age=31536000'
