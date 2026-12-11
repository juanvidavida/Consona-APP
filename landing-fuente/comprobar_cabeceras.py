#!/usr/bin/env python3
"""
Comprueba que la landing publicada envía las cabeceras de build.py (revisión
del 08-12, CE-02): cada una, una sola vez y con el valor exacto, en las páginas
estáticas, en la portada en PHP y en un archivo de fuentes.

    python3 landing-fuente/comprobar_cabeceras.py [https://consonaapp.com]

Hace pocas peticiones y espera un momento entre una y otra: el alojamiento
bloquea las IP que hacen ráfagas. Solo usa la biblioteca estándar.
"""

import http.client
import sys
import time
from pathlib import Path
from urllib.parse import urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build import CABECERAS  # noqa: E402

RUTAS = ["/", "/ca/", "/privacidad.html", "/en/gracias.html", "/fonts/inter-latin-wght-normal.woff2"]


def pedir(base, ruta):
    """Una petición GET sin seguir redirecciones; devuelve (estado, {cabecera: [valores]})."""
    partes = urlsplit(base)
    clase = http.client.HTTPSConnection if partes.scheme == "https" else http.client.HTTPConnection
    conexion = clase(partes.netloc, timeout=15)
    try:
        # En castellano, para que la portada no redirija a /ca/ o /en/
        conexion.request("GET", ruta, headers={"Accept-Language": "es"})
        r = conexion.getresponse()
        r.read()
        valores = {}
        for k, v in r.getheaders():
            valores.setdefault(k.lower(), []).append(v)
        return r.status, valores
    finally:
        conexion.close()


def problemas_de(ruta, estado, valores, https):
    problemas = []
    if estado != 200:
        problemas.append(f"{ruta}: estado {estado}")
    for k, v in CABECERAS.items():
        if k == "Strict-Transport-Security" and not https:
            continue
        servidas = valores.get(k.lower(), [])
        if not servidas:
            problemas.append(f"{ruta}: falta {k}")
        elif len(servidas) > 1:
            problemas.append(f"{ruta}: {k} repetida ({len(servidas)} veces)")
        elif servidas[0] != v:
            problemas.append(f"{ruta}: {k} es «{servidas[0]}»")
    return problemas


def comprobar(base, rutas=RUTAS, pausa=1.0):
    https = base.startswith("https:")
    problemas = []
    for i, ruta in enumerate(rutas):
        if i:
            time.sleep(pausa)
        estado, valores = pedir(base, ruta)
        problemas += problemas_de(ruta, estado, valores, https)
    return problemas


if __name__ == "__main__":
    base = (sys.argv[1] if len(sys.argv) > 1 else "https://consonaapp.com").rstrip("/")
    encontrados = comprobar(base)
    if encontrados:
        print("La landing no envía las cabeceras de build.py:\n- " + "\n- ".join(encontrados))
        sys.exit(1)
    print("Las cabeceras de la landing coinciden con build.py.")
