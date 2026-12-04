import * as THREE from 'three';
import { BRAND_CONFIG } from '../config/brand';
import { ChocolateBarProduct } from '../data/products';

interface PodTextureSet {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

interface BarTextureSet {
  frontMap: THREE.CanvasTexture;
  backMap: THREE.CanvasTexture;
  sideMap: THREE.CanvasTexture;
  foilMap: THREE.CanvasTexture;
}

let cachedPodTextures: PodTextureSet | null = null;
let cachedFoilTexture: THREE.CanvasTexture | null = null;
const cachedBarTextures = new Map<string, BarTextureSet>();

function seedRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function getPodTextures(): PodTextureSet {
  if (cachedPodTextures) return cachedPodTextures;

  const width = 1024;
  const height = 1024;
  const rand = seedRandom(42072);

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext('2d')!;

  // Rich ripe roasted cacao pod amber-mahogany to deep cocoa-bark creases
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#3C180D');
  grad.addColorStop(0.22, '#A24B1B');
  grad.addColorStop(0.5, '#D88D36');
  grad.addColorStop(0.78, '#963A17');
  grad.addColorStop(1, '#2B1109');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  const ribs = 10;
  for (let i = 0; i < ribs; i++) {
    const xCenter = ((i + 0.5) / ribs) * width;
    const ribGrad = ctx.createLinearGradient(
      xCenter - width / (ribs * 2),
      0,
      xCenter + width / (ribs * 2),
      0
    );
    ribGrad.addColorStop(0, 'rgba(28, 12, 7, 0.62)');
    ribGrad.addColorStop(0.25, 'rgba(122, 48, 19, 0.14)');
    ribGrad.addColorStop(0.5, 'rgba(242, 192, 92, 0.36)');
    ribGrad.addColorStop(0.75, 'rgba(122, 48, 19, 0.14)');
    ribGrad.addColorStop(1, 'rgba(28, 12, 7, 0.62)');
    ctx.fillStyle = ribGrad;
    ctx.fillRect((i / ribs) * width, 0, width / ribs + 1, height);
  }

  for (let i = 0; i < 2400; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const rx = 2 + rand() * 9;
    const ry = 1.5 + rand() * 6;
    ctx.fillStyle =
      rand() > 0.55
        ? `rgba(232, 184, 96, ${0.08 + rand() * 0.14})`
        : `rgba(42, 18, 10, ${0.08 + rand() * 0.18})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bCtx = bumpCanvas.getContext('2d')!;
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < ribs; i++) {
    const x = (i / ribs) * 512;
    const bGrad = bCtx.createLinearGradient(x, 0, x + 512 / ribs, 0);
    bGrad.addColorStop(0, '#383838');
    bGrad.addColorStop(0.5, '#D2D2D2');
    bGrad.addColorStop(1, '#383838');
    bCtx.fillStyle = bGrad;
    bCtx.fillRect(x, 0, 512 / ribs + 1, 512);
  }

  for (let i = 0; i < 1600; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 1.5 + rand() * 4.5;
    bCtx.fillStyle =
      rand() > 0.45 ? 'rgba(240,240,240,0.28)' : 'rgba(30,30,30,0.32)';
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();
  }

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.ClampToEdgeWrapping;
  colorMap.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;
  bumpMap.needsUpdate = true;

  cachedPodTextures = { colorMap, bumpMap };
  return cachedPodTextures;
}

function getFoilTexture(): THREE.CanvasTexture {
  if (cachedFoilTexture) return cachedFoilTexture;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#D89243';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(28, 15, 11, 0.24)';
  ctx.lineWidth = 2;
  for (let y = 0; y <= 512; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  for (let x = 0; x <= 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  cachedFoilTexture = tex;
  return tex;
}

function drawCacaoCrest(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  stroke: string,
  fill?: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.moveTo(0, -48);
  ctx.bezierCurveTo(22, -32, 34, -4, 32, 22);
  ctx.bezierCurveTo(30, 44, 16, 62, 0, 68);
  ctx.bezierCurveTo(-16, 62, -30, 44, -32, 22);
  ctx.bezierCurveTo(-34, -4, -22, -32, 0, -48);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, -44);
  ctx.lineTo(0, 64);
  ctx.moveTo(-14, -22);
  ctx.quadraticCurveTo(-20, 14, -10, 52);
  ctx.moveTo(14, -22);
  ctx.quadraticCurveTo(20, 14, 10, 52);
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Generates crisp front wrapper + back nutrition CanvasTextures
 * in the Dark Ganache (#1C0F0B), Cream (#F6EFE8), and Caramel Copper (#D89243) palette.
 */
export function getBarTextures(product: ChocolateBarProduct): BarTextureSet {
  const existing = cachedBarTextures.get(product.id);
  if (existing) return existing;

  const w = 1024;
  const h = 1536;
  const { colors } = product;

  // ---------------- FRONT WRAPPER ----------------
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = w;
  frontCanvas.height = h;
  const fCtx = frontCanvas.getContext('2d')!;

  fCtx.fillStyle = colors.wrapperPrimary;
  fCtx.fillRect(0, 0, w, h);

  const rand = seedRandom(product.id.length * 9173 + product.cacaoPercent);
  for (let i = 0; i < 1600; i++) {
    fCtx.fillStyle =
      rand() > 0.5 ? 'rgba(246, 239, 232, 0.05)' : 'rgba(28, 15, 11, 0.06)';
    fCtx.fillRect(rand() * w, rand() * h, 2 + rand() * 8, 2);
  }

  fCtx.strokeStyle = colors.foilAccent;
  fCtx.lineWidth = 3;
  fCtx.strokeRect(48, 48, w - 96, h - 96);

  fCtx.fillStyle = colors.wrapperSecondary;
  fCtx.fillRect(48, 48, w - 96, 195);

  fCtx.fillStyle =
    colors.wrapperSecondary === colors.foilAccent ? '#1C0F0B' : '#F6EFE8';
  fCtx.textAlign = 'center';
  fCtx.font = '800 68px "Barlow Condensed", sans-serif';
  fCtx.fillText(BRAND_CONFIG.name, w / 2, 148);

  fCtx.fillStyle =
    colors.wrapperSecondary === colors.foilAccent ? '#1C0F0B' : colors.foilAccent;
  fCtx.font = '600 22px "JetBrains Mono", monospace';
  fCtx.fillText(`${product.origin} · ${product.region.toUpperCase()}`, w / 2, 202);

  fCtx.fillStyle = '#F6EFE8';
  fCtx.fillRect(118, 305, w - 236, 740);
  fCtx.strokeStyle = '#1C0F0B';
  fCtx.lineWidth = 3;
  fCtx.strokeRect(118, 305, w - 236, 740);

  fCtx.fillStyle = colors.foilAccent;
  fCtx.fillRect(118, 305, 28, 28);
  fCtx.fillRect(w - 146, 305, 28, 28);

  drawCacaoCrest(
    fCtx,
    w / 2,
    460,
    1.5,
    colors.wrapperPrimary,
    'rgba(216, 146, 67, 0.24)'
  );

  fCtx.fillStyle = '#1C0F0B';
  fCtx.textAlign = 'center';
  fCtx.font = '800 184px "Barlow Condensed", sans-serif';
  fCtx.fillText(`${product.cacaoPercent}%`, w / 2, 742);

  fCtx.fillStyle = colors.wrapperPrimary;
  fCtx.font = '700 30px "JetBrains Mono", monospace';
  fCtx.fillText('SINGLE-ESTATE STONE GROUND', w / 2, 796);

  fCtx.strokeStyle = 'rgba(28, 15, 11, 0.2)';
  fCtx.lineWidth = 2;
  fCtx.beginPath();
  fCtx.moveTo(190, 840);
  fCtx.lineTo(w - 190, 840);
  fCtx.stroke();

  fCtx.fillStyle = '#1C0F0B';
  fCtx.font = '800 54px "Barlow Condensed", sans-serif';
  const titleLines = wrapTextLines(fCtx, product.title.toUpperCase(), w - 300);
  titleLines.slice(0, 2).forEach((ln, i) => {
    fCtx.fillText(ln, w / 2, 902 + i * 52);
  });

  fCtx.fillStyle = colors.foilAccent;
  fCtx.font = 'italic 600 34px "Cormorant Garamond", Georgia, serif';
  fCtx.fillText(product.shortNotes.join('  /  '), w / 2, 1110);

  fCtx.strokeStyle = colors.foilAccent;
  fCtx.lineWidth = 2.5;
  fCtx.strokeRect(118, 1175, w - 236, 215);

  fCtx.fillStyle = colors.wrapperText;
  fCtx.textAlign = 'left';
  fCtx.font = '700 26px "JetBrains Mono", monospace';
  fCtx.fillText(`${product.concheHours}H GRANITE CONCHE`, 154, 1235);
  fCtx.fillText(`NET WEIGHT ${product.weightGrams}G`, 154, 1284);
  fCtx.fillStyle = colors.foilAccent;
  fCtx.font = '600 22px "JetBrains Mono", monospace';
  fCtx.fillText(product.batchStamp, 154, 1344);

  // ---------------- BACK NUTRITION / TASTING LABEL ----------------
  const backCanvas = document.createElement('canvas');
  backCanvas.width = w;
  backCanvas.height = h;
  const bCtx = backCanvas.getContext('2d')!;

  bCtx.fillStyle = '#F6EFE8';
  bCtx.fillRect(0, 0, w, h);

  bCtx.strokeStyle = colors.wrapperPrimary;
  bCtx.lineWidth = 34;
  bCtx.strokeRect(17, 17, w - 34, h - 34);

  bCtx.strokeStyle = '#1C0F0B';
  bCtx.lineWidth = 3;
  bCtx.strokeRect(64, 64, w - 128, h - 128);

  bCtx.fillStyle = '#1C0F0B';
  bCtx.textAlign = 'left';
  bCtx.font = '800 54px "Barlow Condensed", sans-serif';
  bCtx.fillText(`${BRAND_CONFIG.name} · SPEC SHEET`, 105, 148);

  bCtx.fillStyle = colors.wrapperPrimary;
  bCtx.font = '700 24px "JetBrains Mono", monospace';
  bCtx.fillText(`${product.origin} · ELEV ${product.elevation}`, 105, 188);

  bCtx.fillStyle = '#1C0F0B';
  bCtx.font = '500 25px "Plus Jakarta Sans", sans-serif';
  const descLines = wrapTextLines(bCtx, product.description, w - 210);
  descLines.slice(0, 4).forEach((ln, idx) => {
    bCtx.fillText(ln, 105, 252 + idx * 36);
  });

  const nutY = 445;
  bCtx.fillStyle = '#1C0F0B';
  bCtx.fillRect(105, nutY, w - 210, 68);
  bCtx.fillStyle = '#D89243';
  bCtx.font = '700 34px "Barlow Condensed", sans-serif';
  bCtx.fillText('NUTRITION FACTS · PER 25G SERVING', 130, nutY + 46);

  bCtx.strokeStyle = '#1C0F0B';
  bCtx.lineWidth = 3;
  bCtx.strokeRect(105, nutY, w - 210, 480);

  const rows: Array<[string, string]> = [
    ['Serving Size', product.nutrition.servingSize],
    ['Energy', product.nutrition.calories],
    ['Total Fat', product.nutrition.totalFat],
    ['Saturated Fat', product.nutrition.saturates],
    ['Carbohydrate', product.nutrition.carbs],
    ['Unrefined Sugar', product.nutrition.sugars],
    ['Protein', product.nutrition.protein],
  ];

  rows.forEach(([label, val], idx) => {
    const rowY = nutY + 118 + idx * 54;
    if (idx > 0) {
      bCtx.strokeStyle = 'rgba(28, 15, 11, 0.2)';
      bCtx.lineWidth = 1.5;
      bCtx.beginPath();
      bCtx.moveTo(125, rowY - 34);
      bCtx.lineTo(w - 125, rowY - 34);
      bCtx.stroke();
    }
    bCtx.fillStyle = '#1C0F0B';
    bCtx.textAlign = 'left';
    bCtx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    bCtx.fillText(label, 130, rowY);
    bCtx.textAlign = 'right';
    bCtx.font = '700 24px "JetBrains Mono", monospace';
    bCtx.fillText(val, w - 130, rowY);
  });

  bCtx.textAlign = 'left';
  bCtx.fillStyle = colors.wrapperPrimary;
  bCtx.font = '700 24px "JetBrains Mono", monospace';
  bCtx.fillText('PURE INGREDIENTS:', 105, 985);

  bCtx.fillStyle = '#1C0F0B';
  bCtx.font = '600 24px "Plus Jakarta Sans", sans-serif';
  const ingLines = wrapTextLines(bCtx, product.ingredients, w - 210);
  ingLines.slice(0, 3).forEach((ln, idx) => {
    bCtx.fillText(ln, 105, 1028 + idx * 34);
  });

  bCtx.fillStyle = '#1C0F0B';
  bCtx.fillRect(105, 1170, w - 210, 210);

  bCtx.fillStyle = '#D89243';
  bCtx.font = '700 26px "JetBrains Mono", monospace';
  bCtx.fillText(product.batchStamp, 136, 1226);

  bCtx.fillStyle = '#F6EFE8';
  bCtx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  bCtx.fillText(`Roasted & Tempered in ${BRAND_CONFIG.roasteryLocation}`, 136, 1268);
  bCtx.fillText(`Store cool (16–20°C) · Zero soy lecithin`, 136, 1304);

  const bcX = w - 340;
  const bcY = 1260;
  bCtx.fillStyle = '#F6EFE8';
  bCtx.fillRect(bcX - 12, bcY - 12, 214, 102);
  bCtx.fillStyle = '#1C0F0B';
  let cursor = bcX;
  const barcodeSeed = product.skuBarcode.replace(/\s+/g, '');
  for (let i = 0; i < 34; i++) {
    const charCode = barcodeSeed.charCodeAt(i % barcodeSeed.length) || 48;
    const barW = ((charCode + i) % 3 === 0) ? 5 : ((charCode + i) % 2 === 0 ? 2 : 3);
    bCtx.fillRect(cursor, bcY, barW, 64);
    cursor += barW + ((i + charCode) % 4 === 0 ? 5 : 3);
    if (cursor > bcX + 188) break;
  }
  bCtx.font = '600 16px "JetBrains Mono", monospace';
  bCtx.fillText(product.skuBarcode, bcX + 8, bcY + 82);

  // ---------------- SIDE TEXTURE ----------------
  const sideCanvas = document.createElement('canvas');
  sideCanvas.width = 256;
  sideCanvas.height = 1024;
  const sCtx = sideCanvas.getContext('2d')!;
  sCtx.fillStyle = colors.wrapperPrimary;
  sCtx.fillRect(0, 0, 256, 1024);
  sCtx.fillStyle = colors.foilAccent;
  sCtx.fillRect(42, 0, 8, 1024);
  sCtx.fillRect(206, 0, 8, 1024);
  sCtx.save();
  sCtx.translate(128, 512);
  sCtx.rotate(-Math.PI / 2);
  sCtx.fillStyle = colors.wrapperText;
  sCtx.textAlign = 'center';
  sCtx.font = '700 32px "JetBrains Mono", monospace';
  sCtx.fillText(
    `${BRAND_CONFIG.name} · ${product.cacaoPercent}% · ${product.weightGrams}G`,
    0,
    12
  );
  sCtx.restore();

  const frontMap = new THREE.CanvasTexture(frontCanvas);
  frontMap.colorSpace = THREE.SRGBColorSpace;
  frontMap.anisotropy = 8;
  frontMap.needsUpdate = true;

  const backMap = new THREE.CanvasTexture(backCanvas);
  backMap.colorSpace = THREE.SRGBColorSpace;
  backMap.anisotropy = 8;
  backMap.needsUpdate = true;

  const sideMap = new THREE.CanvasTexture(sideCanvas);
  sideMap.colorSpace = THREE.SRGBColorSpace;
  sideMap.needsUpdate = true;

  const set: BarTextureSet = {
    frontMap,
    backMap,
    sideMap,
    foilMap: getFoilTexture(),
  };
  cachedBarTextures.set(product.id, set);
  return set;
}
