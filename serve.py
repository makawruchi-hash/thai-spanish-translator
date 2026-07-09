import http.server
import socketserver
import os

os.chdir("/Users/makaporn/Documents/translate-spain")

PORT = 8532
Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("127.0.0.1", PORT), Handler) as httpd:
    httpd.serve_forever()
