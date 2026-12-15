"""Builds the Regent Bank hub into one file: dist/index.html.

Run it with:  python3 build.py
No installs needed. GitHub runs this for you on every push to main,
so you only need it if you want to preview a change on your own computer.
"""
import base64, mimetypes, pathlib, re, sys

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / 'src'
OUT = ROOT / 'dist'

def read(p): return (SRC / p).read_text(encoding='utf-8')

home = read('pages/home.html')
css = read('css/site.css')
js = {n: read(f'js/{n}.js') for n in ['site', 'brand', 'screens', 'rw', 'photos', 'home', 'router']}

def main_of(s): return re.search(r'<main>(.*)</main>', s, re.S).group(1)

ROUTES = {'./': '#home', '../': '#home', 'market/': '#market', 'brand/': '#brand',
          'regent-watch/': '#regent-watch', 'journey/': '#journey', 'team/': '#team'}
TOP = ('home', 'market', 'brand', 'regent-watch', 'journey', 'team')

def fix_home_links(s):
    """Home page anchors and ids get a 'home-' prefix so they never clash."""
    def rep(m):
        h = m.group(1)
        if h in ROUTES: return f'href="{ROUTES[h]}"'
        if h.startswith('#'):
            if h[1:].split('/')[0] in TOP: return m.group(0)
            return f'href="#home/{h[1:]}"'
        return m.group(0)
    s = re.sub(r'href="([^"]*)"', rep, s)
    return re.sub(r'\bid="([\w-]+)"', lambda m: f'id="home-{m.group(1)}"', s)

head = home.split('<body>')[0]
head = re.sub(r'<link rel="stylesheet" href="[^"]*">',
              f'<style>\n{css}\n[hidden]{{display:none!important}}\n</style>', head)
header = re.search(r'<header class="site-header">.*?</header>', home, re.S).group(0)
header = re.sub(r'href="([^"]*)"', lambda m: f'href="{ROUTES.get(m.group(1), m.group(1))}"', header)
header = header.replace(' aria-current="page"', '')
footer = re.search(r'<footer.*?</footer>', home, re.S).group(0)

TABBAR = '''<nav class="tabbar" aria-label="Quick links">
  <a href="#home"><svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg><span>Home</span></a>
  <a href="#market"><svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h8M10 15h4"/></svg><span>Market</span></a>
  <a href="#brand"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg><span>Brand</span></a>
  <a href="#regent-watch"><svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg><span>Watch</span></a>
  <a href="#team"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9.5" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 1.8 6 5"/></svg><span>Team</span></a>
</nav>'''

body = f'''<body>
{header}
<main>
<div class="page" data-route="home">{fix_home_links(main_of(home))}</div>
{read('pages/market.html')}
{read('pages/brand.html')}
{read('pages/regent-watch.html')}
{read('pages/journey-team.html')}
</main>
{footer}
{TABBAR}
<script>
{js['site']}
{js['brand']}
{js['screens']}
{js['rw']}
{js['photos']}
{js['home']}
{js['router']}
</script>
</body>
</html>'''
out = head + body

# Inline every image so the whole hub stays one file that works anywhere.
def inline(m):
    p = SRC / 'images' / m.group(1)
    if not p.exists(): sys.exit(f'Missing image: src/images/{m.group(1)}')
    mime = mimetypes.guess_type(p.name)[0] or 'image/jpeg'
    return f'"data:{mime};base64,{base64.b64encode(p.read_bytes()).decode()}"'
out = re.sub(r'"@img:([^"]+)"', inline, out)

# House rules: no em dashes or en dashes anywhere.
bad = [c for c in ('–', '—') if c in out]
if bad:
    for i, line in enumerate(out.splitlines(), 1):
        if any(c in line for c in bad): print(f'  line {i}: {line.strip()[:120]}')
    sys.exit('Build stopped: replace the em dash or en dash above with a comma, period, or "to".')

OUT.mkdir(exist_ok=True)
(OUT / 'index.html').write_text(out, encoding='utf-8')
(OUT / '.nojekyll').write_text('')
(OUT / 'share-card.png').write_bytes((SRC / 'images' / 'share-card.png').read_bytes())
# Link previews need a full address. Set SITE_URL in site.txt once the domain is live.
site = (ROOT / 'site.txt').read_text().strip().rstrip('/') if (ROOT / 'site.txt').exists() else ''
if site:
    out = out.replace('content="share-card.png"', f'content="{site}/share-card.png"')
    (OUT / 'index.html').write_text(out, encoding='utf-8')
cname = ROOT / 'CNAME'
if cname.exists(): (OUT / 'CNAME').write_text(cname.read_text())
print(f'Built dist/index.html ({len(out) / 1e6:.1f} MB)')
