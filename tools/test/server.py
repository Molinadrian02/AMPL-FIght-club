# Test server for the headless-Chrome harness (see run.sh). Serves the repo, plus /__t.html (index.html with the
# scenario script) and /__scen.js; scenario results are POSTed back and saved in out/ (name.png / name.json).
import http.server, socketserver, os, json, base64
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); OUT = os.path.join(HERE, 'out')
os.makedirs(OUT, exist_ok=True)
def page():
    src = open(os.path.join(ROOT, 'index.html')).read().replace('<head>', '<head><base href="/">', 1)
    return src.replace('<script src="js/main.js"></script>', '<script>window.requestAnimationFrame=()=>0;window.__errs=[];window.addEventListener("error",e=>__errs.push(String(e.message)+" "+e.filename+":"+e.lineno));</script>\n<script src="js/main.js"></script>\n<script src="/__scen.js"></script>').encode()
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(s, *a): pass
    def send(s, b, ct): s.send_response(200); s.send_header('Content-Type', ct); s.send_header('Cache-Control', 'no-store'); s.end_headers(); s.wfile.write(b)
    def do_GET(s):
        if s.path.startswith('/__t.html'): return s.send(page(), 'text/html')
        if s.path.startswith('/__scen.js'): return s.send(open(os.path.join(HERE, 'scen.js'), 'rb').read(), 'text/javascript')
        super().do_GET()
    def do_POST(s):
        d = json.loads(s.rfile.read(int(s.headers['Content-Length'])))
        if 'png' in d: open(os.path.join(OUT, d['name'] + '.png'), 'wb').write(base64.b64decode(d['png'].split(',')[1]))
        else: open(os.path.join(OUT, d['name'] + '.json'), 'w').write(json.dumps(d['data'], indent=1, ensure_ascii=False))
        s.send_response(200); s.end_headers()
class S(socketserver.ThreadingMixIn, http.server.HTTPServer): request_queue_size = 128; daemon_threads = True; allow_reuse_address = True
S(("127.0.0.1", 8799), H).serve_forever()
