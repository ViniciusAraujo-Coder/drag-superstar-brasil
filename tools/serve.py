# Servidor local do jogo (npm run dev). Igual ao "python -m http.server", mas manda o navegador
# NUNCA guardar arquivos em cache: depois de qualquer mudança, basta recarregar a página (F5).
import http.server
import os
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))


class SemCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Expires", "0")
        super().end_headers()


print(f"Drag Superstar Brasil em http://localhost:{PORT}  (Ctrl+C para desligar)")

class Servidor(http.server.ThreadingHTTPServer):
    request_queue_size = 128  # a página pede dezenas de arquivos de uma vez; com a fila padrão (5) alguns eram recusados


Servidor(("", PORT), SemCache).serve_forever()
