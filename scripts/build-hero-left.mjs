// scripts/build-hero-left.mjs
import sharp from 'sharp';

const W = 1920,
  H = 1080;
const SRC = 'public/media/karol-portrait.jpg'; // <- origen (vertical 2:3)
const OUT = 'public/media/hero-poster.jpg'; // <- destino (se usa en el <video poster>)

// 1) Escala el retrato hasta ~94% del alto del lienzo
const portraitBuf = await sharp(SRC)
  .resize({ height: Math.round(H * 0.94), fit: 'inside', position: 'attention' })
  .png()
  .toBuffer();

const meta = await sharp(portraitBuf).metadata();

// 2) Colocar a la IZQUIERDA con un margen suave
const leftMargin = 60;
const x = leftMargin;
const y = Math.round((H - meta.height) / 2);

// 3) Fondo lavanda de marca (sin panel extra; tu CSS ya tiene overlay)
const base = sharp({ create: { width: W, height: H, channels: 3, background: '#EDE7F6' } });

// (Opcional) pequeña sombra en el borde derecho del retrato para dar profundidad
const seamWidth = 14;
const seam = await sharp({
  create: {
    width: seamWidth,
    height: meta.height,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0.16 },
  },
})
  .blur(6)
  .png()
  .toBuffer();

// 4) Componer
await base
  .composite([
    { input: portraitBuf, left: x, top: y },
    { input: seam, left: x + meta.width - Math.round(seamWidth / 2), top: y }, // sombrita al borde
  ])
  .jpeg({ quality: 90 })
  .toFile(OUT);

console.log('✅ Hero poster creado en', OUT, 'con el retrato a la IZQUIERDA');
