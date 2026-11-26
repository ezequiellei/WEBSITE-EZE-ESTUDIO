"""
Servidor local para ver el sitio:  doble clic en abrir-sitio.bat  (o: python servidor.py)
Abre http://localhost:8000 en el navegador.

Le dice al navegador que no guarde copias de los archivos y que borre las que ya
tenía de este sitio, así cada cambio se ve al recargar.
"""
import http.server, socketserver, webbrowser, os

PORT = 8000
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, max-age=0")
        # Al pedir una página, el navegador borra las copias viejas de css/js de este sitio
        if self.path.endswith("/") or self.path.endswith(".html"):
            self.send_header("Clear-Site-Data", '"cache"')
        super().end_headers()

socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("", PORT), NoCache) as httpd:
    url = f"http://localhost:{PORT}"
    print(f"EZE ESTUDIO en {url}  (cierra esta ventana para detener)")
    webbrowser.open(url)
    httpd.serve_forever()
