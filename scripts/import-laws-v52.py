"""Import the explicit V52 scope from official Chamber consolidated texts.

Run manually when reviewing a new snapshot; never runs during application boot.
Use --cached to reproduce extraction from /tmp/*-oficial.html in this workspace.
For a new collection, supply --retrieved YYYY-MM-DD with the consultation date.
"""
import argparse
from datetime import date
import hashlib
import json
import re
import sys
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCES = {
    'CP': 'https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-2848-7-dezembro-1940-412868-normaatualizada-pe.html',
    'L10826': 'https://www2.camara.leg.br/legin/fed/lei/2003/lei-10826-22-dezembro-2003-490580-normaatualizada-pl.html',
    'L11340': 'https://www2.camara.leg.br/legin/fed/lei/2006/lei-11340-7-agosto-2006-545133-normaatualizada-pl.html',
    'L8069': 'https://www2.camara.leg.br/legin/fed/lei/1990/lei-8069-13-julho-1990-372211-normaatualizada-pl.html',
    'L13869': 'https://www2.camara.leg.br/legin/fed/lei/2019/lei-13869-5-setembro-2019-789094-normaatualizada-pl.html',
}


class Paragraphs(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts, self.current, self.skip = [], [], 0

    def flush(self):
        text = re.sub(r'\s+', ' ', ''.join(self.current)).strip()
        if text:
            self.parts.append(text)
        self.current = []

    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style', 's', 'strike', 'del'):
            self.skip += 1
        if tag in ('p', 'br', 'h1', 'h2', 'h3'):
            self.flush()

    def handle_endtag(self, tag):
        if tag in ('script', 'style', 's', 'strike', 'del'):
            self.skip -= 1
        if tag in ('p', 'h1', 'h2', 'h3'):
            self.flush()

    def handle_data(self, text):
        if not self.skip:
            self.current.append(text)


def selected(law, article):
    number = int(article.split('-')[0])
    return {
        'CP': article in ('135-A', '150', '168', '320', '321', '322'),
        'L10826': number in range(1, 7) or article in ('16', '17', '18'),
        'L11340': article == '12',
        'L8069': number in range(103, 110) or number in range(112, 126) or number in range(225, 259),
        'L13869': number in range(1, 40),
    }[law]


def extract_articles(html, law, required=()):
    parser = Paragraphs()
    parser.feed(html)
    parser.flush()
    articles, current = {}, None
    for para in parser.parts:
        match = re.match(r'^Art\.\s*(\d+)(?:\s*[-–]\s*([A-Z]))?[º°o.]?\s*\.?\s*(.*)', para)
        if match:
            current = match[1] + ('-' + match[2] if match[2] else '')
            # Do not concatenate quoted amending provisions or appendices.
            if current in articles:
                current = None
            else:
                articles[current] = [match[3]]
        elif current and re.match(r'^(?:§|Parágrafo|Pena\b|Medida [Aa]dministrativa\b|[IVXLCDM]+\s*[-–.]|[a-z]\)|\d+\s*[-–])', para, re.I):
            articles[current].append(para)
    picked = {a: '\n'.join(parts) for a, parts in articles.items() if selected(law, a)}
    missing = set(required) - picked.keys()
    if missing or not picked or any(not t.strip() for t in picked.values()):
        raise ValueError(f'{law}: extração incompleta; artigos ausentes: {sorted(missing)}')
    return picked


def main(argv=None):
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--cached', action='store_true', help='Reproduzir a coleta registrada, validando o hash do HTML local')
    cli.add_argument('--retrieved', help='Data efetiva da consulta em YYYY-MM-DD; obrigatória para coleta nova')
    args = cli.parse_args(argv)
    if args.retrieved:
        try:
            if date.fromisoformat(args.retrieved).isoformat() != args.retrieved:
                raise ValueError('Noncanonical date')
        except ValueError:
            cli.error('--retrieved deve ser uma data válida em YYYY-MM-DD')
    if not args.cached and not args.retrieved:
        cli.error('Informe --retrieved com a data efetiva da nova consulta; a data da V52 não é reutilizada.')
    manifest_path = ROOT / 'scripts' / 'laws-v52-sources.json'
    previous = json.loads(manifest_path.read_text())
    bundle, manifest = {}, {}
    for law, url in SOURCES.items():
        cache = Path('/tmp') / (law + '-oficial.html')
        if args.cached:
            html = cache.read_text()
            digest = hashlib.sha256(html.encode()).hexdigest()
            if previous[law]['url'] != url or digest != previous[law]['sha256']:
                raise ValueError(f'{law}: HTML local não corresponde à coleta registrada')
            retrieved = previous[law]['retrieved']
            if args.retrieved and args.retrieved != retrieved:
                raise ValueError('Reprodução de cache não pode alterar a data da consulta registrada')
        else:
            html = urllib.request.urlopen(url, timeout=30).read().decode('utf-8')
            cache.write_text(html)
            retrieved = args.retrieved
        picked = extract_articles(html, law, previous[law]['articles'])
        bundle[law] = {a: {'title': 'Art. ' + a, 'text': t, 'retrieved': retrieved, 'origin': 'Câmara dos Deputados — texto atualizado, com notas editoriais', 'updateSource': url} for a, t in picked.items()}
        manifest[law] = {'url': url, 'retrieved': retrieved, 'sha256': hashlib.sha256(html.encode()).hexdigest(), 'articles': list(picked)}
    # Validate every source before writing either deliverable.
    (ROOT / 'laws-v52.js').write_text('/* Official V52 snapshot. Regenerate with scripts/import-laws-v52.py. */\nconst V52_LAW_ADDITIONS=' + json.dumps(bundle, ensure_ascii=False, indent=2) + ';\nfor(const [law,articles] of Object.entries(V52_LAW_ADDITIONS)) Object.assign(LAW_TEXTS[law].articles,articles);\n')
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')
    print({law: len(articles) for law, articles in bundle.items()})


if __name__ == '__main__':
    main()
