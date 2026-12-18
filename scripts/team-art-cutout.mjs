// ─────────────────────────────────────────────────────────────
// 팀 그림(이름 + 캐릭터 한 장) — 받은 그림의 배경을 잘라내고 흰 스티커 테두리를 다시 두른다
//
// 사용: node scripts/team-art-cutout.mjs <받은 그림> <결과 폴더> <이름>
//   예: node scripts/team-art-cutout.mjs reference/team-art/man-city.png reference/team-art/out man-city
//   → <결과 폴더>/<이름>.webp        폭 1200 · 배경 투명 (화면이 쓰는 그림)
//   → <결과 폴더>/<이름>-check.png   남색 바탕 위에 올린 모습 (눈으로 확인하는 용도)
//
// 왜 필요한가: 이미지 생성 도구는 "투명 배경"을 요청해도 투명 채널 없이
// 바둑판 무늬를 그림으로 그려 준다(2026-12-18 첫 장에서 확인). 흰 배경으로 받아도 같은 방법으로 잘린다.
//
// 방법
//   1) 가장자리에서 시작해 "밝고 색이 없는" 픽셀만 따라 번져 간다 → 바깥(배경 + 원래 흰 테두리)
//      어두운 외곽선에서 멈추므로 외곽선 안쪽의 흰색(바지 · 공 · 깃)은 남는다
//      ⚠️ 그림 전체가 어두운 외곽선으로 닫혀 있어야 한다 — 외곽선이 끊긴 곳이 있으면 그 안의 흰색이 지워진다(check 그림으로 본다)
//   2) 남은 것 = 실루엣. 실루엣에서 R px 까지를 흰 테두리로 칠한다
//      (R+K 넓혔다가 K 줄인다 → 글자 줄 사이 같은 좁은 틈이 흰색으로 찬다)
//   글자와 캐릭터의 픽셀은 고치지 않는다.
//
// sharp 는 이 프로젝트의 직접 의존성이 아니다 — next 가 가져온 것을 빌려 쓴다(패키지를 새로 설치하지 않는다).
// ─────────────────────────────────────────────────────────────
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve("next/package.json"))("sharp");

const [, , file, outDir, name] = process.argv;
if (!file || !outDir || !name) {
  console.error("사용: node scripts/team-art-cutout.mjs <받은 그림> <결과 폴더> <이름>");
  process.exit(1);
}

const OUT_WIDTH = 1200; // 화면에서 그림 폭은 약 320px — 3배 화면(960px)까지 덮는다
const BASE_WIDTH = 1536; // 아래 두 값은 이 폭에서 잰 것이다
const BORDER = 24; // 흰 테두리 굵기
const CLOSE = 22; // 틈 메우기 — 2 × (BORDER + CLOSE) 보다 좁은 틈은 흰색으로 찬다
const CRUMB = 1500; // 이보다 작은 덩어리(px)는 배경의 얼룩으로 보고 버린다
const INF = 1e20;

// 1차원 거리 변환(Felzenszwalb) — f 와 d 는 제곱 거리
function edt1d(f, n, d, v, z) {
  let k = 0;
  v[0] = 0;
  z[0] = -INF;
  z[1] = INF;
  const cross = (p, q) => (f[q] + q * q - (f[p] + p * p)) / (2 * q - 2 * p);
  for (let q = 1; q < n; q++) {
    let s = cross(v[k], q);
    while (s <= z[k]) {
      k--;
      s = cross(v[k], q);
    }
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = INF;
  }
  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1] < q) k++;
    const p = v[k];
    d[q] = (q - p) * (q - p) + f[p];
  }
}

// on[i] 가 1 인 가장 가까운 픽셀까지의 거리(px)
function distanceTo(on, W, H) {
  const g = new Float64Array(W * H);
  const n = Math.max(W, H);
  const f = new Float64Array(n);
  const d = new Float64Array(n);
  const v = new Int32Array(n);
  const z = new Float64Array(n + 1);
  for (let x = 0; x < W; x++) {
    for (let y = 0; y < H; y++) f[y] = on[y * W + x] ? 0 : INF;
    edt1d(f, H, d, v, z);
    for (let y = 0; y < H; y++) g[y * W + x] = d[y];
  }
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) f[x] = g[y * W + x];
    edt1d(f, W, d, v, z);
    for (let x = 0; x < W; x++) g[y * W + x] = Math.sqrt(d[x]);
  }
  return g;
}

const meta = await sharp(file).metadata();
// 진짜 투명으로 받은 그림도 흰 바탕에 올린 뒤 같은 방법으로 자른다
const { data, info } = await sharp(file).flatten({ background: "#ffffff" }).raw().toBuffer({ resolveWithObject: true });
const W0 = info.width;
const H0 = info.height;
const scale = W0 / BASE_WIDTH;
const R = Math.round(BORDER * scale);
const K = Math.round(CLOSE * scale);
const P = R + K + 4; // 계산용 여백 — 테두리가 그림 가장자리 밖으로 나가는지도 이것으로 안다
const W = W0 + 2 * P;
const H = H0 + 2 * P;
const N = W * H;

// 여백을 둔 판으로 옮긴다(여백은 흰색 = 바깥)
const rgb = new Uint8Array(N * 3).fill(255);
for (let y = 0; y < H0; y++) rgb.set(data.subarray(y * W0 * 3, (y + 1) * W0 * 3), ((y + P) * W + P) * 3);

// "밝고 색이 없는" 픽셀 — 흰색 · 바둑판의 옅은 회색
const light = (i) => {
  const r = rgb[i * 3];
  const g = rgb[i * 3 + 1];
  const b = rgb[i * 3 + 2];
  const lo = Math.min(r, g, b);
  return lo >= 205 && Math.max(r, g, b) - lo <= 22;
};

// 받은 그림의 배경이 무엇인지(알려 주는 용도 — 자르는 방법은 같다)
let grey = 0;
for (let x = 0; x < W0; x++) if (data[(4 * W0 + x) * 3] < 247) grey++;
const background = meta.hasAlpha ? "투명 채널이 있다" : grey > W0 * 0.2 ? "바둑판이 그려져 있다" : "흰색";
console.log(`받은 그림 ${W0}x${H0} · 가로세로 ${(W0 / H0).toFixed(2)} · 배경: ${background}`);

// 1) 바깥 찾기 — 가장자리에서 번져 간다
const bg = new Uint8Array(N);
const queue = new Int32Array(N);
let head = 0;
let tail = 0;
const spread = (i) => {
  if (!bg[i] && light(i)) {
    bg[i] = 1;
    queue[tail++] = i;
  }
};
for (let x = 0; x < W; x++) {
  spread(x);
  spread((H - 1) * W + x);
}
for (let y = 0; y < H; y++) {
  spread(y * W);
  spread(y * W + W - 1);
}
while (head < tail) {
  const i = queue[head++];
  const x = i % W;
  if (x > 0) spread(i - 1);
  if (x < W - 1) spread(i + 1);
  if (i >= W) spread(i - W);
  if (i < N - W) spread(i + W);
}

// 2) 실루엣 — 바깥이 아닌 덩어리 가운데 큰 것만
const fg = new Uint8Array(N);
const seen = new Uint8Array(N);
let pieces = 0;
let crumbs = 0;
for (let start = 0; start < N; start++) {
  if (bg[start] || seen[start]) continue;
  head = 0;
  tail = 0;
  queue[tail++] = start;
  seen[start] = 1;
  const visit = (j) => {
    if (!bg[j] && !seen[j]) {
      seen[j] = 1;
      queue[tail++] = j;
    }
  };
  while (head < tail) {
    const i = queue[head++];
    const x = i % W;
    if (x > 0) visit(i - 1);
    if (x < W - 1) visit(i + 1);
    if (i >= W) visit(i - W);
    if (i < N - W) visit(i + W);
  }
  if (tail >= CRUMB * scale * scale) {
    pieces++;
    for (let k = 0; k < tail; k++) fg[queue[k]] = 1;
  } else {
    crumbs++;
  }
}
if (pieces === 0) {
  console.error("실루엣을 찾지 못했다 — 배경이 밝은 무채색(흰색 · 바둑판 · 투명)인 그림만 자를 수 있다");
  process.exit(1);
}

// 3) 흰 테두리 — R+K 넓혔다가 K 줄인다
const toArt = distanceTo(fg, W, H);
const outside = new Uint8Array(N);
for (let i = 0; i < N; i++) outside[i] = toArt[i] > R + K ? 1 : 0;
const toOutside = distanceTo(outside, W, H);

// 스티커가 그림 가장자리 밖으로 나가는가 — 여백 띠에 스티커가 있으면 잘린 것이다
let cut = false;
const out = Buffer.alloc(W0 * H0 * 4);
let x0 = W0;
let y0 = H0;
let x1 = 0;
let y1 = 0;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const alpha = Math.max(0, Math.min(1, toOutside[i] - K + 0.5));
    if (alpha === 0) continue;
    const px = x - P;
    const py = y - P;
    if (px < 0 || py < 0 || px >= W0 || py >= H0) {
      cut = true;
      continue;
    }
    // 실루엣과 그 가장자리의 번짐(1.5px)은 원래 색 그대로 · 나머지는 흰 테두리
    const keep = fg[i] || toArt[i] <= 1.5;
    const o = (py * W0 + px) * 4;
    out[o] = keep ? rgb[i * 3] : 255;
    out[o + 1] = keep ? rgb[i * 3 + 1] : 255;
    out[o + 2] = keep ? rgb[i * 3 + 2] : 255;
    out[o + 3] = Math.round(alpha * 255);
    if (px < x0) x0 = px;
    if (px > x1) x1 = px;
    if (py < y0) y0 = py;
    if (py > y1) y1 = py;
  }
}

console.log(`실루엣 덩어리 ${pieces}개 · 버린 얼룩 ${crumbs}개 · 흰 테두리 ${R}px`);
console.log(`여백 — 왼쪽 ${x0} · 오른쪽 ${W0 - 1 - x1} · 위 ${y0} · 아래 ${H0 - 1 - y1}px`);
if (pieces > 1) console.log("⚠️ 덩어리가 둘 이상이다 — 글자와 캐릭터가 떨어져 있거나 배경에 큰 얼룩이 있다");
if (cut) console.log("⚠️ 흰 테두리가 그림 가장자리에서 잘린다 — 여백을 더 두고 다시 받는다");

mkdirSync(outDir, { recursive: true });
const art = sharp(out, { raw: { width: W0, height: H0, channels: 4 } });
const webp = await art
  .clone()
  .resize({ width: OUT_WIDTH })
  .webp({ quality: 88, alphaQuality: 100 })
  .toFile(path.join(outDir, `${name}.webp`));
await art
  .clone()
  .flatten({ background: "#1c2c5b" })
  .resize({ width: 900 })
  .png()
  .toFile(path.join(outDir, `${name}-check.png`));
console.log(`${name}.webp ${webp.width}x${webp.height} · ${Math.round(webp.size / 1024)}KB — ${name}-check.png 를 열어 외곽선 안의 흰색이 남았는지 본다`);
