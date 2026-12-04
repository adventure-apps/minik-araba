// GLB -> oyunun glTF-JSON biçimi (tek mesh, küçültülmüş üçgen ve doku); ardından model_paketle.mjs sıkıştırır
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, simplify, prune, dedup } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp'; import fs from 'node:fs'; import path from 'node:path';
const [GIR, CIK, HEDEF='30000', DOKU='1024'] = process.argv.slice(2);
await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const ucgen = doc => doc.getRoot().listMeshes().reduce((t, m) => t + m.listPrimitives().reduce((a, p) => a + p.getIndices().getCount() / 3, 0), 0);
for (const f of fs.readdirSync(GIR).filter(f => f.endsWith('.glb'))) {
  const ad = f.replace('.glb', ''); const doc = await io.read(path.join(GIR, f));
  const once = ucgen(doc);
  await doc.transform(weld());
  await doc.transform(simplify({ simplifier: MeshoptSimplifier, ratio: (+HEDEF) / once, error: 0.01 }));
  for (const m of doc.getRoot().listMaterials()) { m.setMetallicRoughnessTexture(null); m.setOcclusionTexture(null); m.setEmissiveTexture(null); }
  await doc.transform(prune());
  const renk = new Set(doc.getRoot().listMaterials().map(m => m.getBaseColorTexture()).filter(Boolean));
  for (const tx of doc.getRoot().listTextures()) {
    const img = tx.getImage(); if (!img) continue; const az = renk.has(tx) ? +DOKU : Math.max(512, +DOKU/2);
    tx.setImage(await sharp(img).resize(az, az, { kernel: 'lanczos3' }).jpeg({ quality: 90, mozjpeg: true }).toBuffer()); tx.setMimeType('image/jpeg');
  }
  const { json, resources } = await io.writeJSON(doc);
  const veri = u => 'data:' + (/\.jpe?g$/.test(u) ? 'image/jpeg' : /\.png$/.test(u) ? 'image/png' : 'application/octet-stream') + ';base64,' + Buffer.from(resources[u]).toString('base64');
  for (const b of json.buffers || []) if (b.uri && resources[b.uri]) b.uri = veri(b.uri);
  for (const i of json.images || []) if (i.uri && resources[i.uri]) i.uri = veri(i.uri);
  const cik = JSON.stringify(json); fs.writeFileSync(path.join(CIK, ad + '.json'), cik);
  console.log(ad.padEnd(20), once, '->', ucgen(doc), 'üçgen', (cik.length / 1e6).toFixed(2), 'MB', 'doku', json.images.length);
}
