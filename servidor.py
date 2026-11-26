"""
Servidor local para ver el sitio:  python servidor.py
Abre http://localhost:8000
A diferencia de "python -m http.server", le dice al navegador que no guarde
copias viejas: cada cambio se ve al recargar.
"""
import http.server, socketserver, webbrowser, os

PORT = 8000
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

with socketserver.TCPServer(("", PORT), NoCache) as httpd:
    print(f"EZE ESTUDIO en http://localhost:{PORT}  (Ctrl + C para detener)")
    webbrowser.open(f"http://localhost:{PORT}")
    httpd.serve_forever()
