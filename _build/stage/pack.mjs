// node pack.mjs ПАПКА_С_GLB — ужимает модели из Blender (числа покороче, без потери формы) и кладёт в ../../models
import { NodeIO, PropertyType } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { dedup, weld, quantize, prune } from '@gltf-transform/functions'; import fs from 'node:fs'; import path from 'node:path';
const from = process.argv[2], to = path.join(import.meta.dirname, '../../models'); fs.mkdirSync(to, { recursive: true });
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
for (const f of fs.readdirSync(from).filter((n) => n.endsWith('.glb'))) {
  const doc = await io.read(path.join(from, f)); doc.getRoot().getAsset().generator = 'Wiwentrack studio';
  await doc.transform(dedup({ propertyTypes: [PropertyType.ACCESSOR, PropertyType.MESH] }), weld(), prune({ keepAttributes: true }), quantize({ quantizePosition: 14, quantizeNormal: 8, quantizeTexcoord: 12, quantizeColor: 8 }));
  await io.write(path.join(to, f), doc); console.log(f, Math.round(fs.statSync(path.join(from, f)).size / 1024), '→', Math.round(fs.statSync(path.join(to, f)).size / 1024), 'КБ');
}
