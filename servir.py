"""Servidor del juego.   python servir.py          -> solo este ordenador
                      python servir.py --wifi   -> tambien moviles y teles de la misma Wi-Fi"""
import os, socket, sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = next((int(a) for a in sys.argv[1:] if a.isdigit()), 8775)
WIFI = '--wifi' in sys.argv


class Juego(SimpleHTTPRequestHandler):
    # Con HTTP/1.0 (lo normal en http.server) se cortaban a veces los archivos de mas de 64 KB
    protocol_version = 'HTTP/1.1'
    timeout = 30
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript', '.webmanifest': 'application/manifest+json'}

    def send_head(self):
        if any(p.startswith('.') for p in self.path.split('?')[0].split('/')):   # nada de carpetas ocultas
            self.send_error(404)
            return None
        return super().send_head()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def log_message(self, *a):
        pass


class Servidor(ThreadingHTTPServer):
    daemon_threads = True
    request_queue_size = 64


def ip_local():
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:   # no envia nada: solo mira que red se usaria
        try:
            s.connect(('192.168.1.1', 9))
            return s.getsockname()[0]
        except OSError:
            return 'IP-de-este-ordenador'


if __name__ == '__main__':
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    srv = Servidor(('0.0.0.0' if WIFI else '127.0.0.1', PORT), Juego)
    print(f'En este ordenador: http://localhost:{PORT}', flush=True)
    if WIFI:
        print(f'En el movil (misma Wi-Fi): http://{ip_local()}:{PORT}', flush=True)
    print('Ctrl+C para cerrar', flush=True)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
