/* Integridade dos arquivos da versão publicada e dos ícones PWA. */
const fs=require('fs'),crypto=require('crypto'),assert=require('node:assert/strict');
const sw=fs.readFileSync('sw.js','utf8'),hashes=JSON.parse(sw.match(/const HASHES=(.*);/)[1]);
for(const [file,hash]of Object.entries(hashes))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),hash,'Execute prepare-cache65.py após alterar '+file);
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
for(const icon of manifest.icons){const buf=fs.readFileSync(icon.src),[w,h]=icon.sizes.split('x').map(Number);assert.equal(buf.readUInt32BE(16),w);assert.equal(buf.readUInt32BE(20),h);}
assert.ok(manifest.icons.some(x=>x.purpose==='maskable'));
assert.ok(fs.readFileSync('index.html','utf8').includes('apple-touch-icon'));
assert.ok(fs.readFileSync('index.html','utf8').includes('content="V65"'));
console.log('V65 integridade de '+Object.keys(hashes).length+' arquivos e ícones PASS');
