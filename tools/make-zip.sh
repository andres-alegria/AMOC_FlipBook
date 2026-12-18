#!/usr/bin/env bash
# Make the ZIP that a host gets for a test: the files the book needs to run,
# a README and a sample page with the book in a frame.
#
#   tools/make-zip.sh [out folder]
#
# It packs the last commit (not the working tree) as AMOC_FlipBook_test_<date>.zip.
# It stops when a packed file has uncommitted changes, when a file the book asks for
# is missing, or when the book would contact another server.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=$(cd "${1:-.}" && pwd)
DAY=$(date +%F)
NAME=AMOC_FlipBook_test_$DAY
ZIP="$OUT/$NAME.zip"
BOOK=amoc-flipbook              # folder name on the server; the README uses it too
[ -e "$ZIP" ] && { echo "Stopped: $ZIP already exists." >&2; exit 1; }

RUNTIME="index.html css js assets fonts"
dirty=$(git status --porcelain -- $RUNTIME tools/handover)
[ -n "$dirty" ] && { echo "Stopped: uncommitted changes in files that go into the ZIP:" >&2; echo "$dirty" >&2; exit 1; }

TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
PACK="$TMP/$NAME"
mkdir -p "$PACK/$BOOK"
git archive HEAD $RUNTIME | tar -x -C "$PACK/$BOOK"
git show HEAD:tools/handover/embed-test.html > "$PACK/embed-test.html"
git show HEAD:tools/handover/README.txt > "$PACK/README.txt"

python3 - "$PACK" "$BOOK" "$DAY ($(git rev-parse --short HEAD))" <<'PY'
import re, sys
from pathlib import Path
pack, book, version = Path(sys.argv[1]), sys.argv[2], sys.argv[3]
site = pack / book
text = {p.relative_to(site).as_posix(): p.read_text(encoding='utf-8')
        for p in site.rglob('*') if p.suffix in ('.html', '.css', '.js')}

# every file the book names is there
need = set()
for name, t in text.items():
    base = (site / name).parent if name.endswith('.css') else site
    found = re.findall(r'url\([\'"]?([^\'")]+)', t) if name.endswith('.css') else \
            re.findall(r'[\'"(]((?:assets|css|js|fonts)/[\w./-]+\.\w+)', t)
    need |= {(base / f).resolve() for f in found if not f.startswith(('data:', '#'))}
missing = sorted(str(p) for p in need if not p.is_file())
if missing:
    sys.exit('Stopped: the book asks for files that are not in the ZIP:\n  ' + '\n  '.join(missing))

# nothing is loaded from another server
outside = [f'{n}: {u}' for n, t in text.items()
           for u in re.findall(r'(?:src|href)=["\'](?:https?:)?//[^"\']+|url\(["\']?(?:https?:)?//[^)]+|@import[^;]+|fetch\([^)]+', t)]
if outside:
    sys.exit('Stopped: the book would contact another server:\n  ' + '\n  '.join(outside))

files = [p for p in site.rglob('*') if p.is_file()]
size = sum(p.stat().st_size for p in files) / 1e6
readme = pack / 'README.txt'
t = readme.read_text(encoding='utf-8')
t = t.replace('{{VERSION}}', version).replace('{{FILES}}', str(len(files))).replace('{{SIZE}}', f'{size:.1f} MB')
readme.write_bytes(t.replace('\n', '\r\n').encode('utf-8'))     # Windows line ends, read everywhere
print(f'{len(need)} files the book asks for: all there. No outside requests. {len(files)} files, {size:.1f} MB.')
print('Search engines: ' + ('kept out (noindex)' if 'noindex' in text['index.html'] else 'ALLOWED (no noindex on the page)'))
PY

find "$PACK" -type d -exec chmod 755 {} + ; find "$PACK" -type f -exec chmod 644 {} +
( cd "$TMP" && zip -q -X -r "$ZIP" "$NAME" )
echo "Wrote $ZIP ($(du -h "$ZIP" | cut -f1 | tr -d ' '))"
