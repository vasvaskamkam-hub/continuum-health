from pathlib import Path
import re

root = Path(__file__).resolve().parent
css = re.sub(r"@import[^;]+;", "", (root / 'dist/styles.css').read_text()) + '\n' + (root / 'dist/clinical.css').read_text()
scripts = []
for filename in ['scene.js', 'body.js', 'pathways.js', 'app.js']:
    text = (root / 'dist' / filename).read_text()
    text = re.sub(r"^import .+?;\n", "", text, flags=re.M)
    text = re.sub(r"^export ", "", text, flags=re.M)
    scripts.append(text)
html = (root / 'dist/index.html').read_text()
html = html.replace('<link rel="stylesheet" href="styles.css"><link rel="stylesheet" href="clinical.css">', '<style>' + css + '</style>')
html = html.replace('<script type="module" src="app.js"></script>', '<script type="module">' + '\n'.join(scripts) + '</script>')
(root / 'Continuum.html').write_text(html)
(root / 'index.html').write_text(html)
print('Created Continuum.html and the GitHub Pages entry point index.html')
