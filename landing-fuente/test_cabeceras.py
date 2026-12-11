"""
Pruebas de las cabeceras de la landing (revisión del 08-12, CE-02).

    python3 -m unittest discover -s landing-fuente -p "test_*.py"
"""

import sys
import threading
import unittest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build  # noqa: E402
import comprobar_cabeceras  # noqa: E402


class Servidor:
    """Un alojamiento de prueba que responde 200 con las cabeceras dadas (lista de pares)."""

    def __init__(self, cabeceras):
        class Manejador(BaseHTTPRequestHandler):
            def do_GET(self):
                self.send_response(200)
                for k, v in cabeceras:
                    self.send_header(k, v)
                self.send_header("Content-Length", "0")
                self.end_headers()

            def log_message(self, *args):
                pass

        self.httpd = ThreadingHTTPServer(("127.0.0.1", 0), Manejador)
        self.base = f"http://127.0.0.1:{self.httpd.server_address[1]}"
        threading.Thread(target=self.httpd.serve_forever, daemon=True).start()

    def cerrar(self):
        self.httpd.shutdown()
        self.httpd.server_close()


def comprobar(cabeceras):
    s = Servidor(cabeceras)
    try:
        return comprobar_cabeceras.comprobar(s.base, rutas=["/", "/ca/"], pausa=0)
    finally:
        s.cerrar()


TODAS = list(build.CABECERAS.items())


class Cabeceras(unittest.TestCase):
    def test_la_csp_del_servidor_prohibe_marcos_y_la_de_la_pagina_no_la_lleva(self):
        self.assertIn("frame-ancestors 'none'", build.CABECERAS["Content-Security-Policy"])
        self.assertNotIn("frame-ancestors", build.CSP)
        self.assertIn("base-uri 'none'", build.CSP)
        self.assertNotIn("script-src", build.CABECERAS["Content-Security-Policy"], "la landing no tiene JavaScript")

    def test_hsts_de_la_fase_1_sin_subdominios_ni_precarga(self):
        self.assertEqual(build.HSTS, "max-age=31536000")

    def test_apache_y_nginx_llevan_todas_las_cabeceras_y_nginx_quita_la_de_apache(self):
        for k, v in build.CABECERAS.items():
            self.assertIn(f'Header set {k} "{v}"', build.htaccess())
            self.assertIn(f"proxy_hide_header {k};", build.nginx())
            self.assertIn(f'add_header {k} "{v}" always;', build.nginx())

    def test_un_sitio_con_todas_las_cabeceras_pasa(self):
        self.assertEqual(comprobar(TODAS), [])

    def test_falta_una_cabecera(self):
        sin_csp = [(k, v) for k, v in TODAS if k != "Content-Security-Policy"]
        self.assertIn("/: falta Content-Security-Policy", comprobar(sin_csp))

    def test_una_cabecera_repetida(self):
        self.assertIn("/ca/: Referrer-Policy repetida (2 veces)", comprobar(TODAS + [("Referrer-Policy", "no-referrer")]))

    def test_una_cabecera_con_otro_valor(self):
        otra = [(k, "default-src *" if k == "Content-Security-Policy" else v) for k, v in TODAS]
        self.assertIn("/: Content-Security-Policy es «default-src *»", comprobar(otra))


if __name__ == "__main__":
    unittest.main()
