// EFEITOS 3D das demonstrações (three.js dentro do <ThreeCanvas> do Remotion).
// Regra de ouro: tudo é função do tempo t (segundos da cena) e de sementes fixas. Nada de estado entre quadros
// (o Remotion renderiza fora de ordem). Brilho: cor acima de 1 com toneMapped:false -> o Bloom (limiar 1) pega só o que brilha.
// Pensado para a GPU integrada (Intel UHD): poucos milhares de partículas, fitas em vez de tubos, sem sombras nos efeitos.
import * as THREE from "three";

// ---- brilho ---------------------------------------------------------------------------------------------------------------
let _brilho: THREE.Texture | null = null;
/** textura redonda com degradê (sprite de brilho), criada uma vez */
export const texturaBrilho = (): THREE.Texture => {
  if (_brilho) return _brilho;
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d")!, gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.25, "rgba(255,255,255,0.7)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  _brilho = new THREE.CanvasTexture(c); _brilho.colorSpace = THREE.SRGBColorSpace; return _brilho;
};
/** material que brilha no bloom (intensidade > 1) */
export const materialBrilho = (cor: THREE.ColorRepresentation, intensidade = 2.5, opacidade = 1) => {
  const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(intensidade), transparent: opacidade < 1, opacity: opacidade, toneMapped: false });
  return m;
};
/** sprite de brilho (halo) */
export const halo = (cor: THREE.ColorRepresentation, tam = 0.5, intensidade = 2) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texturaBrilho(), color: new THREE.Color(cor).multiplyScalar(intensidade), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false }));
  s.scale.setScalar(tam); return s;
};

// ---- partículas determinísticas (posição calculada no shader a partir da semente e do tempo) -------------------------------
export type ModoParticula = "nuvem" | "fluxo" | "explosao" | "surgir" | "calor";
const VERT = /* glsl */ `
  uniform float uT, uTam, uModo, uVel; uniform vec3 uCaixa, uDir;
  attribute vec4 aSem; // 4 sorteios 0..1
  varying float vA;
  float h(float x){ return fract(sin(x*127.1)*43758.5453); }
  void main(){
    vec3 p = (aSem.xyz - 0.5) * uCaixa; float a = 1.0;
    if (uModo < 0.5) { // nuvem: tremendo em volta do lugar
      p += 0.06 * uCaixa.x * vec3(sin(uT*3.1+aSem.w*40.0), sin(uT*2.7+aSem.x*33.0), sin(uT*3.7+aSem.y*21.0));
    } else if (uModo < 1.5) { // fluxo: anda na direção uDir e dá a volta (corrente, vento, fótons)
      float L = dot(abs(uDir), uCaixa); float s = fract(aSem.w + uT * uVel / max(L, 0.001));
      p = p - uDir * dot(p, uDir) + uDir * (s - 0.5) * L; a = smoothstep(0.0, 0.1, s) * smoothstep(1.0, 0.9, s);
    } else if (uModo < 2.5) { // explosão: sai do centro, desacelera e cai
      vec3 d = normalize(aSem.xyz - 0.5 + 1e-4); float v = uVel * (0.4 + aSem.w);
      float tt = max(uT, 0.0); p = d * v * (1.0 - exp(-tt * 2.0)) / 2.0 + vec3(0.0, -0.5 * tt * tt * 0.6, 0.0); a = clamp(1.0 - tt / 1.6, 0.0, 1.0);
    } else if (uModo < 3.5) { // surgir: aparece e some em ciclos (cada uma com sua fase)
      float per = 0.9 + aSem.w * 1.4, ph = fract(uT / per + aSem.w * 7.0); a = sin(ph * 3.14159); a = a * a;
      p += 0.04 * uCaixa.x * vec3(sin(ph*6.0), cos(ph*5.0), 0.0);
    } else { // calor: sobe e balança (vapor, ar quente)
      float s = fract(aSem.w + uT * uVel / uCaixa.y); p.y = (s - 0.5) * uCaixa.y; p.x += 0.08 * uCaixa.x * sin(uT * 2.0 + aSem.x * 20.0 + s * 6.0);
      a = smoothstep(0.0, 0.15, s) * smoothstep(1.0, 0.6, s);
    }
    vA = a;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uTam * (0.6 + aSem.y * 0.8) * a * (300.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }`;
const FRAG = /* glsl */ `
  uniform sampler2D uMapa; uniform vec3 uCor; uniform float uOpac; varying float vA;
  void main(){ vec4 t = texture2D(uMapa, gl_PointCoord); gl_FragColor = vec4(uCor * t.rgb, t.a * vA * uOpac); }`;
const MODOS: Record<ModoParticula, number> = { nuvem: 0, fluxo: 1, explosao: 2, surgir: 3, calor: 4 };
/** nuvem de partículas: n partículas dentro de uma caixa; chame .tempo(t) a cada quadro */
export const particulas = (o: { n: number; modo: ModoParticula; caixa: [number, number, number]; cor?: THREE.ColorRepresentation; brilho?: number; tam?: number; vel?: number; dir?: [number, number, number]; semente?: number; opac?: number }) => {
  const g = new THREE.BufferGeometry(), sem = new Float32Array(o.n * 4), pos = new Float32Array(o.n * 3);
  const s0 = o.semente ?? 1; for (let i = 0; i < o.n * 4; i++) { const v = Math.sin((i + 1) * 12.9898 + s0 * 78.233) * 43758.5453; sem[i] = v - Math.floor(v); }
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("aSem", new THREE.BufferAttribute(sem, 4));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), Math.hypot(...o.caixa) * 2);
  const m = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uTam: { value: o.tam ?? 0.08 }, uModo: { value: MODOS[o.modo] }, uVel: { value: o.vel ?? 1 }, uCaixa: { value: new THREE.Vector3(...o.caixa) },
      uDir: { value: new THREE.Vector3(...(o.dir ?? [1, 0, 0])).normalize() }, uMapa: { value: texturaBrilho() }, uCor: { value: new THREE.Color(o.cor ?? "#9fd8ff").multiplyScalar(o.brilho ?? 1.6) }, uOpac: { value: o.opac ?? 1 } },
  });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false;
  return Object.assign(pts, { tempo: (t: number) => { m.uniforms.uT.value = t; }, opac: (a: number) => { m.uniforms.uOpac.value = a; } });
};

// ---- fita (linha grossa de verdade: o linewidth do WebGL não funciona) ---------------------------------------------------------
/** fita no plano XY (de frente para a câmera), com n pontos; .pontos(arr, larg) atualiza a cada quadro */
export const fita = (n: number, cor: THREE.ColorRepresentation, brilho = 1, opac = 1) => {
  const g = new THREE.BufferGeometry(), pos = new Float32Array(n * 2 * 3), idx: number[] = [];
  for (let i = 0; i < n - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  g.setIndex(idx); g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(brilho), side: THREE.DoubleSide, transparent: opac < 1, opacity: opac, toneMapped: brilho <= 1 });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false;
  const pontos = (p: [number, number, number][], larg: number | ((u: number) => number)) => {
    for (let i = 0; i < n; i++) {
      const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
      const w = (typeof larg === "number" ? larg : larg(i / (n - 1))) / 2, nx = (-dy / l) * w, ny = (dx / l) * w;
      pos.set([p[i][0] + nx, p[i][1] + ny, p[i][2], p[i][0] - nx, p[i][1] - ny, p[i][2]], i * 6);
    }
    g.attributes.position.needsUpdate = true;
  };
  return Object.assign(mesh, { pontos, material: m });
};

/** ONDA ESTACIONÁRIA entre x0 e x1 (presa nas pontas): modo n, amplitude, tempo. Boa para Casimir, cordas, cavidades */
export const pontosOndaPresa = (x0: number, x1: number, y: number, z: number, nModo: number, amp: number, t: number, w = 6, npts = 64): [number, number, number][] => {
  const out: [number, number, number][] = [], L = x1 - x0, osc = Math.cos(t * w * (0.6 + nModo * 0.25));
  for (let i = 0; i < npts; i++) { const u = i / (npts - 1); out.push([x0 + u * L, y + Math.sin(nModo * Math.PI * u) * amp * osc, z]); }
  return out;
};
/** ONDA QUE CORRE de x0 a x1 (comprimento de onda lam, velocidade v), com as pontas suavizadas */
export const pontosOndaLivre = (x0: number, x1: number, y: number, z: number, lam: number, amp: number, t: number, v = 1, npts = 64, fase = 0): [number, number, number][] => {
  const out: [number, number, number][] = [];
  for (let i = 0; i < npts; i++) { const u = i / (npts - 1), x = x0 + u * (x1 - x0), env = Math.sin(Math.PI * u) ** 0.5; out.push([x, y + Math.sin(((x - v * t) / lam) * Math.PI * 2 + fase) * amp * env, z]); }
  return out;
};

/** RAIO ELÉTRICO de a até b (deslocamento do ponto médio). Muda a cada `troca` quadros, com semente */
export const pontosRaio = (a: [number, number, number], b: [number, number, number], quadro: number, semente = 1, desvio = 0.25, niveis = 5, troca = 2): [number, number, number][] => {
  let pts: [number, number, number][] = [a, b];
  const sd = Math.floor(quadro / troca) * 31 + semente * 7;
  const r = (i: number) => { const v = Math.sin(i * 12.9898 + sd * 78.233) * 43758.5453; return v - Math.floor(v) - 0.5; };
  let d = desvio * Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), k = 0;
  for (let lv = 0; lv < niveis; lv++) {
    const nx: [number, number, number][] = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1]; nx.push([(p[0] + q[0]) / 2 + r(k++) * d, (p[1] + q[1]) / 2 + r(k++) * d, (p[2] + q[2]) / 2 + r(k++) * d * 0.3], q); }
    pts = nx; d *= 0.55;
  }
  return pts;
};

/** SETA 3D (cilindro + cone) apontando de `de` para `para`; .ir(k) cresce de 0 a 1 */
export const seta3d = (cor: THREE.ColorRepresentation, raio = 0.04, brilho = 1.6) => {
  const grupo = new THREE.Group(), mat = materialBrilho(cor, brilho);
  const corpo = new THREE.Mesh(new THREE.CylinderGeometry(raio, raio, 1, 12), mat), ponta = new THREE.Mesh(new THREE.ConeGeometry(raio * 2.6, raio * 6, 16), mat);
  grupo.add(corpo, ponta);
  const tmp = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const ir = (de: THREE.Vector3, para: THREE.Vector3, k: number) => {
    const d = tmp.copy(para).sub(de), L = d.length() * Math.max(0.001, k); d.normalize();
    grupo.position.copy(de); grupo.quaternion.setFromUnitVectors(up, d);
    corpo.scale.set(1, Math.max(0.001, L - raio * 6), 1); corpo.position.set(0, (L - raio * 6) / 2, 0); ponta.position.set(0, L - raio * 3, 0);
    grupo.visible = k > 0.01;
  };
  return Object.assign(grupo, { ir });
};

/** projeta um ponto 3D para px da tela (1080 x 1920), para ancorar rótulos do Hud no objeto */
export const paraTela = (p: THREE.Vector3, cam: THREE.Camera, w = 1080, h = 1920): [number, number] => {
  const v = p.clone().project(cam); return [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h];
};
