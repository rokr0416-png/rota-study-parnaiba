"""Regression checks for official-text extraction and collection metadata."""
import contextlib
import hashlib
import importlib.util
import io
import json
from pathlib import Path
import sys
sys.dont_write_bytecode = True
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location('law_importer', Path(__file__).with_name('import-laws-v52.py'))
importer = importlib.util.module_from_spec(spec)
spec.loader.exec_module(importer)


class ImportChecks(unittest.TestCase):
    def test_article_letters_penalty_measure_and_repealed_notice(self):
        html = '<p>Art. 258-C. Descumprir proibição:</p><p>Pena - multa.</p><p>Medida Administrativa - interdição.</p><p>DISPOSIÇÕES FINAIS</p><p>Art. 259. Outro título.</p><p>Art. 233. (Revogado).</p>'
        articles = importer.extract_articles(html, 'L8069', ['258-C', '233'])
        self.assertIn('Medida Administrativa - interdição.', articles['258-C'])
        self.assertNotIn('DISPOSIÇÕES FINAIS', articles['258-C'])
        self.assertIn('Revogado', articles['233'])

    def test_missing_required_article_aborts(self):
        with self.assertRaisesRegex(ValueError, '150'):
            importer.extract_articles('<p>Art. 168. Texto.</p>', 'CP', ['150', '168'])

    def test_struck_text_is_excluded(self):
        result = importer.extract_articles('<p>Art. 168. <s>Redação antiga.</s>Redação atual.</p><p>Pena - multa.</p>', 'CP', ['168'])
        self.assertNotIn('antiga', result['168'])
        self.assertIn('atual', result['168'])

    def test_fresh_collection_requires_explicit_iso_date(self):
        for args in ([], ['--retrieved', '20261202'], ['--retrieved', '2026-02-30']):
            with self.subTest(args=args), contextlib.redirect_stderr(io.StringIO()), patch.object(importer.urllib.request, 'urlopen') as network:
                with self.assertRaises(SystemExit):
                    importer.main(args)
                network.assert_not_called()

    def test_changed_cache_is_rejected_before_writes(self):
        previous = {'CP': {'url': 'https://example.test/official', 'sha256': hashlib.sha256(b'original').hexdigest(), 'retrieved': '2026-12-02', 'articles': ['168']}}
        def read(path):
            return json.dumps(previous) if path.name.endswith('.json') else '<p>Art. 168. Changed.</p>'
        with patch.object(importer, 'SOURCES', {'CP': previous['CP']['url']}), patch.object(Path, 'read_text', read), patch.object(Path, 'write_text') as write:
            with self.assertRaisesRegex(ValueError, 'não corresponde'):
                importer.main(['--cached'])
            write.assert_not_called()


if __name__ == '__main__':
    unittest.main()
