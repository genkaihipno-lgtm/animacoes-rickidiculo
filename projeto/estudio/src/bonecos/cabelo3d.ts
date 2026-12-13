// CABELO PRESO NA CABEÇA (boneco 2D com a anatomia nova). A cabeça é tratada como uma bola que gira: cada cacho, ponta, trança,
// coque e até a linha da testa tem um lugar fixo nela (latitude e longitude). Girou a cabeça, tudo gira junto, e o corte é o
// mesmo de frente, de lado e de costas. Antes, os desenhos eram colados na tela e o alto do cabelo parecia parado.
// Três camadas: "corpo" (atrás do tronco), "tras" (atrás da cabeça) e "frente" (por cima dela). lon 0 = rosto, ±90 = orelhas, 180 = nuca.
import { Pen, mul, mix } from "../videos/pisa/toon";
import { P2, clamp, contorno, lerp, line, piece, rad, sombraAnime, weave } from "./papel";

type Look = { hair: string; hairStyle: string; hair2?: string; skin: string; hairShine?: boolean; cabeloCheio?: boolean };
export type Camada = "corpo" | "tras" | "frente";
/** giro da cabeça em graus. O rosto só vai até 3/4 (dois olhos iguais), então de lado a bola gira 62° */
export const giroCabeca = (t: number, costas?: boolean) => (costas ? 180 - 62 * t : 62 * t);

const ANIME = ["animeEspetado", "animeChama", "animeFranja", "animeGoku"];
/** estilos de anime têm desenho próprio de frente (aparencia.ts); aqui só ganham a parte de costas */
export const cabeloPreso = (st: string, costas?: boolean) => !ANIME.includes(st) || !!costas;

const onda = (x: number, n: number) => 1 - Math.abs(((((x / n) % 2) + 2) % 2) - 1); // 0..1 em zigue-zague
const suave = (x: number) => { const v = clamp(x, 0, 1); return v * v * (3 - 2 * v); };
/** até que latitude o cabelo desce em cada lado da cabeça */
const linha = (lo: number, st: string): number => {
  const a = Math.abs(((lo + 540) % 360) - 180), nuca = a < 104 ? -8 : lerp(-8, -42 - 5 * onda(a, 11), suave((a - 100) / 26));
  const testa = st === "coque" ? lerp(52, 12, (a / 74) ** 1.6) : st === "espetado" || ANIME.includes(st) ? 24 + 18 * onda(lo + 4, 15) : st === "curto" ? 27 + 11 * onda(lo, 13)
    : st === "franja" || st === "chanel" ? 15 + 2.5 * onda(lo, 12) : st === "lisoLongo" ? lerp(46, 20, suave(a / 60)) : st === "degrade" ? 30 : st === "cachos" || st === "cacheado" || st === "blackPower" ? 23 + 9 * onda(lo, 16) : 27;
  if (a < 62) return testa;
  if (a < 80) return lerp(testa, -12, suave((a - 62) / 18));
  if (a < 92) return st === "coque" || st === "rabo" || st === "coqueAlto" ? -8 : -15;
  return nuca;
};
type Pt = { x: number; y: number; z: number };
const bolas = (() => { // espiral de Fibonacci: cachos bem espalhados na bola
  const N = 135, out: { la: number; lo: number; h: number }[] = [];
  for (let i = 0; i < N; i++) out.push({ la: (Math.asin(1 - ((i + 0.5) / N) * 2) * 180) / Math.PI, lo: ((i * 137.508) % 360) - 180, h: Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1 });
  return out;
})();

export const cabelo3d = (p: Pen, L: Look, hx: number, hy: number, R: number, t: number, costas: boolean, light: number, balanco: number, camada: Camada) => {
  const psi = giroCabeca(t, costas), st = L.hairStyle, c = L.hair, g = p.g, frente = camada === "frente";
  const escuro = parseInt(c.slice(1, 3), 16) + parseInt(c.slice(3, 5), 16) + parseInt(c.slice(5, 7), 16) < 170, fio = escuro ? mix(c, "#ffffff", 0.17) : mul(c, [0.8, 0.79, 0.84]), atras = mul(c, [0.82, 0.82, 0.9]);
  const d3 = (la: number, lo: number, k = 1): Pt => { const a = rad(la), b = rad(lo + psi); return { x: hx + Math.cos(a) * Math.sin(b) * R * k, y: hy - Math.sin(a) * R * k, z: Math.cos(a) * Math.cos(b) }; };
  const par = (q: Pt): P2 => [q.x, q.y];
  const naCamada = (z: number) => (z > 0 ? frente : !frente);

  /** calota: borda de baixo presa na cabeça + contorno. `fim(lo)` desce como cortina (cabelo comprido), em raios de cabeça */
  const calota = (folga: number, o: { cor?: string; fim?: (lo: number) => number | null; larga?: number; linha?: (lo: number) => number; rugas?: number } = {}): P2[] => {
    const lf = o.linha ?? ((lo: number) => linha(lo, st)), k = 1 + folga / R, kl = o.larga ?? k, pts: P2[] = [], ate = (lo: number) => o.fim?.(((lo + 540) % 360) - 180) ?? null;
    for (let f = -90; f <= 90; f += 3) { const lo = f - psi, y = ate(lo); pts.push(y !== null ? [hx + Math.sin(rad(f)) * R * kl + balanco * 14 * y * 0.5, hy + y * R + 5 * onda(lo, 9)] : par(d3(lf(lo), lo))); }
    const laD = lf(90 - psi), laE = lf(-90 - psi), cd = ate(90 - psi) !== null, ce = ate(-90 - psi) !== null;
    const a0 = cd ? -12 : laD, a1 = 180 - (ce ? -12 : laE);
    for (let i = 0; i <= 60; i++) { const a = lerp(a0, a1, i / 60), kk = (cd && a < 50 ? lerp(kl, k, suave((a + 12) / 62)) : ce && a > 130 ? lerp(kl, k, suave((192 - a) / 62)) : k) + (o.rugas ? o.rugas * Math.abs(Math.sin(rad(a * 8 + psi * 4))) : 0); pts.push([hx + Math.cos(rad(a)) * R * kk, hy - Math.sin(rad(a)) * R * kk]); }
    return pts;
  };
  /** fios do alto até a ponta, cada um no seu meridiano: é o que mostra a cabeça girando */
  const fios = (passo: number, de: number, ate: (lo: number) => number, off = passo / 2) => { for (let lo = -180 + off; lo < 180; lo += passo) {
    const m = d3(30, lo).z; if (m < 0.22) continue; const la = ate(lo); if (la > de - 14) continue;
    g.save(); g.globalAlpha = clamp((m - 0.22) * 4, 0, 1); line(p, Array.from({ length: 7 }, (_, i) => par(d3(lerp(de, la, i / 6), lo, 1.03))), 2.3, fio); g.restore();
  } };
  /** um monte de cachos como uma peça só: contorno, sombra seca e o risquinho de cada cacho */
  const monte = (b: { x: number; y: number; z: number; q: number; v: number }[], cor: string, sombra = true) => {
    if (!b.length) return; const faz = (mais: number, dx = 0, dy = 0) => { g.beginPath(); for (const u of b) { const [x, y] = p.P(u.x, u.y); g.moveTo(x + dx + u.q + mais, y + dy); g.arc(x + dx, y + dy, u.q + mais, 0, 7); } };
    g.save(); if (sombra) { g.shadowColor = "rgba(14,10,30,0.34)"; g.shadowBlur = 10; g.shadowOffsetX = 2; g.shadowOffsetY = 6; } g.fillStyle = contorno(cor); faz(2.4); g.fill(); g.restore();
    g.save(); faz(0); g.fillStyle = sombraAnime(cor); g.fill(); g.clip(); faz(0, Math.cos(light) * 9, Math.sin(light) * 9); g.fillStyle = cor; g.fill(); g.fillStyle = weave(g); faz(0); g.fill(); g.restore();
    for (const u of b) { if ((u.z < 0.12 && frente) || u.v % 10 < 3.6) continue; g.save(); g.globalAlpha = frente ? clamp((u.z - 0.12) * 3, 0, 0.8) : 0.5; line(p, Array.from({ length: 9 }, (_, i) => { const a = rad(u.v + i * 27), q = u.q * 0.55; return [u.x + Math.cos(a) * q, u.y + Math.sin(a) * q] as P2; }), 2.7, L.hairShine && u.y < hy - R * 0.45 && u.x < hx + R * 0.1 ? "#ffffff" : escuro ? mix(c, "#ffffff", 0.24) : fio); g.restore(); }
  };
  const cacho = (la: number, lo: number, k: number, q: number, h: number) => ({ ...d3(la, lo, k), q, v: h * 360 });
  /** fita que afina (rabo, tranças): pontos do meio, largura no começo e no fim */
  const fita = (m: P2[], w0: number, w1: number, cor: string, trama = 0) => {
    const e: P2[] = [], d: P2[] = []; m.forEach((q, i) => { const a = m[Math.max(0, i - 1)], b = m[Math.min(m.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = lerp(w0, w1, i / (m.length - 1)), nx = (-(b[1] - a[1]) / l) * w, ny = ((b[0] - a[0]) / l) * w; e.push([q[0] + nx, q[1] + ny]); d.push([q[0] - nx, q[1] - ny]); });
    const u = m[m.length - 1], v = m[m.length - 2], l = Math.hypot(u[0] - v[0], u[1] - v[1]) || 1; e.push([u[0] + ((u[0] - v[0]) / l) * w1 * 1.2, u[1] + ((u[1] - v[1]) / l) * w1 * 1.2]);
    piece(p, [...e, ...d.reverse()], cor, light, { rim: 2.5 });
    if (trama) for (let i = 1; i < m.length - 1; i++) { const w = lerp(w0, w1, i / (m.length - 1)) * 0.7, [x, y] = m[i]; line(p, trama === 1 ? [[x - w, y - 4], [x, y + 3], [x + w, y - 4]] : [[x - w, y], [x + w, y + 3]], 1.9, fio); }
  };
  /** mechas que pendem da cabeça, uma em cada longitude */
  const pendentes = (los: number[], fim: number, w: number, trama: number, k0 = 1.05, y0 = 0.02) => los.map((lo, i) => ({ lo, i, z: d3(0, lo).z })).filter((q) => (q.z > 0 ? frente : camada === "corpo")).sort((a, b) => a.z - b.z).forEach(({ lo, i, z }) => {
    const x = d3(0, lo, k0).x, curto = 0.12 * Math.abs(Math.sin(i * 2.7)); fita(Array.from({ length: 9 }, (_, k) => { const u = k / 8; return [x + (x - hx) * 0.08 * u + balanco * 16 * u * u, lerp(hy + R * y0, hy + R * (fim - curto), u)] as P2; }), w, w * 0.85, z > 0 ? c : atras, trama);
    if (L.hair2 && trama === 1 && i % 2 === 0) p.poly(Array.from({ length: 12 }, (_, k) => [x * 1.08 - hx * 0.08 + balanco * 16 + Math.cos(k / 1.91) * 7, hy + R * (fim - curto) + Math.sin(k / 1.91) * 6] as P2), L.hair2, 0);
  });
  /** pontas espetadas: cada uma nasce num lugar da cabeça e aponta para fora */
  const pontas = (l: [number, number, number, number][], cor = c) => l.map(([la, lo, alt, w]) => ({ a: d3(la, lo, 0.9), b: d3(la + (90 - la) * 0.12, lo, 1 + alt), w })).filter((q) => naCamada(q.a.z)).sort((a, b) => a.a.z - b.a.z).forEach(({ a, b, w }) => {
    const dx = b.x - a.x, dy = b.y - a.y, l0 = Math.hypot(dx, dy); if (l0 < R * 0.16) return; const nx = (-dy / l0) * w, ny = (dx / l0) * w, m: P2 = [lerp(a.x, b.x, 0.55) , lerp(a.y, b.y, 0.55)];
    piece(p, [[a.x + nx, a.y + ny], [m[0] + nx * 0.62, m[1] + ny * 0.62], [b.x, b.y], [m[0] - nx * 0.42, m[1] - ny * 0.42], [a.x - nx, a.y - ny]], cor, light, { rim: 3, shadow: false });
  });
  const bola = (la: number, lo: number, k: number, r: number, laco?: string) => { const q = d3(la, lo, k); if (camada === "corpo" || !naCamada(q.z)) return;
    const b = d3(la, lo, 1.04); if (laco) piece(p, Array.from({ length: 20 }, (_, i) => [b.x + Math.cos(i * 0.314) * r * 0.66, b.y + Math.sin(i * 0.314) * r * 0.4] as P2), laco, light, { rim: 2, shadow: false });
    piece(p, Array.from({ length: 36 }, (_, i) => [q.x + Math.cos(i * 0.1745) * r * 1.08, q.y + Math.sin(i * 0.1745) * r * 0.95] as P2), c, light, { rim: 4 });
    const e = rad(psi); line(p, Array.from({ length: 8 }, (_, i) => { const u = i / 7 - 0.5; return [q.x + Math.sin(u * 2.2 + e * 0.6) * r * 0.62, q.y - r * 0.25 + Math.cos(u * 3) * -r * 0.2] as P2; }), 2.4, fio); };
  const veu = (alfa: number, lf?: (lo: number) => number, folga = 1.5) => { g.save(); g.globalAlpha = alfa; p.poly(calota(folga, { linha: lf }), c, 0); g.restore(); };
  const brilho = () => { if (!L.hairShine) return; g.save(); g.globalAlpha = 0.5; line(p, Array.from({ length: 9 }, (_, i) => { const a = rad(-58 + i * 6.5); return [hx + Math.sin(a) * R * 0.84, hy - Math.cos(a) * R * 0.84] as P2; }), 6, "#ffffff"); g.restore(); };
  const lf = (lo: number) => linha(lo, st);

  switch (st) {
    case "cachos": case "cacheado": case "blackPower": {
      const black = st === "blackPower", cheio = st === "cacheado" || !!L.cabeloCheio, k = black ? 1.32 : 1.05, b = bolas.filter((u) => u.la >= (Math.abs(u.lo) < 60 ? lf(u.lo) + (black ? 9 : 12) : lf(u.lo) + 5) && (u.la > 24 || Math.abs(u.lo) >= 97)).map((u) => cacho(u.la, u.lo, k, (black ? 24 : 16) + 4.5 * u.h, u.h));
      if (cheio) for (let j = 0; j < 4; j++) for (let i = 0; i < 11; i++) { // volume até perto do ombro, mais largo no meio e arredondado embaixo
        const lo = 99 + (i + (j % 2) * 0.5) * 15.6, h = Math.abs(Math.sin(i * 7.3 + j * 3.1)), h2 = Math.sin(i * 4.1 + j * 5.7); if (lo > 261) continue; const q = d3(0, lo + h2 * 4, [1.1, 1.16, 1.13, 0.98][j]), lado = Math.abs(Math.sin(rad(lo + psi)));
        b.push({ x: q.x + balanco * 4 * j, y: hy + R * (0.1 + j * 0.25 - (j > 1 ? 0.1 * lado * (j - 1) : 0) + 0.05 * h2), z: q.z, q: 17 + 6 * h, v: h * 360 }); }
      if (frente) { piece(p, calota(black ? 10 : 8), c, light, { flat: 0.5, rim: 3 }); monte(b.filter((u) => u.z > 0), c); }
      else monte(b.filter((u) => u.z <= 0.04 && (camada === "corpo" || u.y < hy + R * 0.4)), c, camada === "corpo");
      break; }
    case "afroPuff": {
      if (frente) { piece(p, calota(5), c, light, { rim: 4 }); fios(24, 78, lf); line(p, [10, 30, 50, 70, 88].map((la) => par(d3(Math.max(la, 30), 0, 1.04))), 2.4, mix(L.skin, c, 0.35)); }
      for (const s of [-1, 1]) { const m = d3(44, s * 96, 1.34); if (camada !== "corpo" && naCamada(m.z + 0.12)) monte(bolas.filter((_, i) => i % 5 === 0).map((u) => { const a = rad(u.la), q = rad(u.lo + psi); return { x: m.x + Math.cos(a) * Math.sin(q) * R * 0.36, y: m.y - Math.sin(a) * R * 0.34, z: 0.2 + 0.6 * Math.cos(a) * Math.cos(q), q: 12 + 3 * u.h, v: u.h * 360 }; }), c); }
      break; }
    case "lisoLongo": case "franja": case "chanel": {
      const y = st === "lisoLongo" ? 2.3 : st === "franja" ? 1.5 : 0.86, fim = (lo: number) => (Math.abs(lo) >= 80 ? y : null);
      if (camada === "corpo") { // metade de trás: aparece dos lados do pescoço
        const pts: P2[] = [], k = 1.13; for (let f = 90; f <= 270; f += 4) { const lo = ((f - psi + 540) % 360) - 180, v = Math.abs(lo) >= 80; pts.push([hx + Math.sin(rad(f)) * R * k + (v ? balanco * 7 * y : 0), hy + (v ? y * R + 5 * onda(lo, 9) : -R * 0.1)]); }
        for (let a = 180; a <= 360; a += 6) pts.push([hx + Math.cos(rad(a)) * R * k, hy + Math.sin(rad(a)) * R * 1.08]); piece(p, pts, atras, light, { flat: 0.5 });
      } else if (frente) {
        piece(p, calota(8, { fim, larga: 1.13 }), c, light, { flat: 0.5, rim: 4 }); fios(20, 80, (lo) => (fim(lo) ? -8 : lf(lo) + 4));
        for (let lo = 90; lo < 272; lo += 20) { const q = d3(0, lo, 1.1); if (q.z > 0.2) line(p, [[q.x, hy + R * 0.14], [q.x + balanco * 7 * y, hy + R * y - 10]], 2.3, fio); }
        if (st === "lisoLongo") line(p, [50, 64, 78, 90].map((la) => par(d3(la, 0, 1.06))), 2.8, mix(L.skin, c, 0.45)); brilho();
      }
      break; }
    case "boxBraids": case "dreads": {
      pendentes(Array.from({ length: 14 }, (_, i) => 86 + i * 14.5), st === "dreads" ? 1.9 : 2.4, st === "dreads" ? 12 : 9.5, st === "dreads" ? 2 : 1);
      if (frente) { piece(p, calota(9), c, light, { flat: 0.5, rim: 4 }); fios(18, 80, (lo) => lf(lo) + 2); }
      break; }
    case "nago": {
      if (frente) { piece(p, calota(3), c, light, { rim: 4 });
        for (let i = -4; i <= 4; i++) { const x0 = i * 0.2, r0 = Math.sqrt(1 - x0 * x0), e = rad(psi), tr: P2[] = []; // fileiras da testa até a nuca
          for (let a = 34; a <= 212; a += 7) { const y = r0 * Math.sin(rad(a)), z = r0 * Math.cos(rad(a)), X = x0 * Math.cos(e) + z * Math.sin(e), Z = z * Math.cos(e) - x0 * Math.sin(e); if (Z > 0.05) tr.push([hx + X * R * 1.02, hy - y * R * 1.02]); else if (tr.length > 1) break; else tr.length = 0; }
          if (tr.length > 1) line(p, tr, 2.6, mix(L.skin, c, 0.4)); }
      }
      pendentes([150, 210], 1.9, 9, 1, 0.84, 0.5); break; }
    case "rabo": case "coque": case "coqueAlto": {
      if (st === "rabo" && camada !== "tras") { const b = d3(26, 180, 1.06); if (b.z > 0 ? frente : camada === "corpo") { const rabo = () => { const sx = Math.sin(rad(180 + psi)), m = Array.from({ length: 12 }, (_, i) => { const u = i / 11; return [b.x + sx * R * 0.62 * Math.sin(Math.min(1, u * 1.5) * 1.57) * (1 - 0.25 * u) + balanco * 26 * u * u, b.y - R * 0.12 * Math.sin(u * 3.1) + R * 1.75 * u ** 1.4] as P2; }); fita(m, R * 0.3, R * 0.09, b.z > 0 ? c : atras); for (const k of [-0.4, 0.3]) line(p, m.slice(1, 9).map(([x, y]) => [x + k * 12, y] as P2), 2.1, fio); piece(p, Array.from({ length: 18 }, (_, i) => [b.x + Math.cos(i * 0.349) * 15, b.y + Math.sin(i * 0.349) * 10] as P2), L.hair2 ?? "#e9724c", light, { shadow: false, rim: 2 }); };
        if (frente) piece(p, calota(5), c, light, { flat: 0.5, rim: 4 }), fios(24, 82, (lo) => lf(lo) + 3); rabo(); if (frente) break; } }
      const faz = () => (st === "coque" ? bola(66, 180, 1.26, 32) : st === "coqueAlto" ? bola(84, 180, 1.36, 33, L.hair2 ?? "#e9724c") : undefined);
      if (frente) { piece(p, calota(5), c, light, { flat: 0.5, rim: 4 }); fios(24, 82, (lo) => lf(lo) + 3); brilho(); }
      faz(); break; }
    case "careca": case "calvicie": {
      if (!frente) break; let seg: number[] = []; const solta = () => { if (seg.length > 2) { const k = 1.1, baixo = seg.map((f) => par(d3(lf(f - psi), f - psi, Math.abs(f) > 88 ? k : 1.0))), alto = seg.map((f) => { const a = Math.abs(((f - psi + 540) % 360) - 180); return par(d3(lerp(0, 22, suave((a - 78) / 26)), f - psi, Math.abs(f) > 88 ? k : 1.02)); }).reverse(); piece(p, [...baixo, ...alto], c, light, { rim: 3 }); } seg = []; };
      for (let f = -90; f <= 90; f += 3) { if (Math.abs(((f - psi + 540) % 360) - 180) >= 77) seg.push(f); else solta(); } solta(); break; }
    case "raspado": case "moicano": case "degrade": {
      if (frente) { veu(st === "raspado" ? 0.55 : 0.32); if (st === "degrade") veu(0.4, (lo) => Math.max(lf(lo), 6));
        for (const u of bolas) if (u.la > lf(u.lo) + 4) { const q = d3(u.la, u.lo); if (q.z > 0.15) p.dot(q.x, q.y, 1.5, fio); } }
      if (st === "degrade" && frente) { const topo = (lo: number) => 34 + 4 * onda(lo, 14); piece(p, calota(11, { linha: topo }), c, light, { flat: 0.5, rim: 4 }); fios(24, 80, (lo) => topo(lo) + 3); line(p, [par(d3(26, -62, 1.02)), par(d3(26, -84, 1.02))], 2.6, mix(L.skin, c, 0.25)); }
      if (st === "moicano") { const l: [number, number, number, number][] = []; for (let a = 44; a <= 196; a += 15) l.push(a <= 90 ? [a, 0, 0.42, 15] : [180 - a, 180, 0.42 - (a - 90) * 0.0016, 15]); pontas(l); }
      break; }
    default: { // curto, espetado e as costas dos cortes de anime
      const goku = st === "animeGoku", esp = st === "espetado" || ANIME.includes(st), l: [number, number, number, number][] = [];
      if (esp && st !== "animeFranja") for (let j = 0; j < 4; j++) { const la = [80, 54, 28, 2][j], n = [3, 7, 9, 7][j]; for (let i = 0; i < n; i++) { const lo = ((i + (j % 2) * 0.5) / n) * 360 - 180, a = Math.abs(((lo + 540) % 360) - 180); if ((j > 1 && a < 88) || (j === 1 && a < 34)) continue; l.push([la, lo, (goku ? 0.72 : st === "espetado" ? 0.34 : 0.5) * (0.8 + 0.35 * Math.abs(Math.sin(i * 5.1 + j))), goku ? 24 : 19]); } }
      pontas(l); if (frente) { const rug = st === "crespoCurto" ? 0.05 : 0; piece(p, calota(st === "crespoCurto" ? 9 : 7, { rugas: rug }), c, light, { flat: 0.5, rim: 4 }); if (st === "crespoCurto") { for (const u of bolas) if (u.la > lf(u.lo) + 7) { const q = d3(u.la, u.lo, 1.04); if (q.z > 0.12) line(p, [[q.x - 4, q.y], [q.x, q.y - 4], [q.x + 4, q.y]], 2, fio); } } else fios(26, 78, (lo) => lf(lo) + 5); brilho(); }
    }
  }
};
