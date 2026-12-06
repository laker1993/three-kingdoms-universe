import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { getFactionPalette } from './avatar.js';

export const RELATION_COLORS = {
  colleague: '#facc15', // 同僚旧部 (黄)
  kinship: '#818cf8',   // 宗族/姻亲 (蓝紫)
  dual: '#fbbf24',      // 双重羁绊 (金橙)
  rival: '#f43f5e',     // 宿敌交锋 (红)
  hometown: '#22c55e',  // 同乡/故交 (绿)
  mentor: '#fb923c'     // 君臣/师承 (橙红)
};

export const CLUSTER_COLORS = [
  '#38bdf8', // 0: 曹魏天蓝
  '#34d399', // 1: 蜀汉翠绿
  '#fb7185', // 2: 东吴烈焰红
  '#fbbf24', // 3: 河北琥珀金
  '#c084fc', // 4: 董吕紫罗兰
  '#818cf8', // 5: 司马靛蓝
  '#2dd4bf', // 6: 荆益青碧
  '#f472b6'  // 7: 汉室粉紫
];

export const ROLE_COLORS = {
  '君主': '#f43f5e',
  '名将': '#facc15',
  '谋士': '#38bdf8',
  '名士': '#22c55e',
  '群雄': '#a78bfa'
};

const hexToRgb = (hex) => {
  const c = new THREE.Color(hex);
  return [c.r, c.g, c.b];
};

export class UniverseEngine {
  constructor(webglCanvas, hudCanvas, data, callbacks) {
    this.webglCanvas = webglCanvas;
    this.hudCanvas = hudCanvas;
    this.hudCtx = hudCanvas.getContext('2d');
    this.data = data;
    this.callbacks = callbacks || {};

    this.nodes = data.nodes;
    this.edges = data.edges;
    this.nodeById = new Map(this.nodes.map((n, idx) => [n.id, { ...n, idx }]));

    // 状态参数
    this.colorMode = 'cluster';
    this.showHometown = true;
    this.autoRotate = true;
    this.globalLabelBudget = 180;
    this.relLabelBudget = 100;
    this.labelScale = 1.0;

    // 焦点状态
    this.focusMode = 'global'; // 'global' | 'node' | 'faction' | 'group'
    this.focusedNodeIds = new Set();
    this.activeEdgeSet = null; // null 表示全局模式，Set<edgeIndex> 表示隔离高亮
    this.hoveredNode = null;

    // 动画飞行状态
    this.flyAnim = null;
    this.pointerDownPos = null;
    this.screenCoords = new Float32Array(this.nodes.length * 3); // x, y, visible(0/1)

    this.initThree();
    this.buildSceneObjects();
    this.applyAppearance();
    this.bindEvents();
    this.resize();
    this.animate();
  }

  initThree() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.5, 1600);
    this.camera.position.set(0, 46, 228);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.webglCanvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    this.controls = new OrbitControls(this.camera, this.webglCanvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.autoRotate = this.autoRotate;
    this.controls.autoRotateSpeed = 0.48;
    this.controls.minDistance = 24;
    this.controls.maxDistance = 480;
  }

  buildSceneObjects() {
    // 1. 深空微尘星海背景
    const dustCount = 1800;
    const dustPos = new Float32Array(dustCount * 3);
    const dustCol = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 160 + Math.random() * 280;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPos[i * 3 + 1] = r * Math.cos(phi);
      dustPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      const b = 0.25 + Math.random() * 0.45;
      dustCol[i * 3] = b * 0.8;
      dustCol[i * 3 + 1] = b * 0.88;
      dustCol[i * 3 + 2] = b;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));
    const dustCanvas = document.createElement('canvas');
    dustCanvas.width = 32;
    dustCanvas.height = 32;
    const dCtx = dustCanvas.getContext('2d');
    const grad = dCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.4, 'rgba(255,255,255,0.6)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    dCtx.fillStyle = grad;
    dCtx.fillRect(0, 0, 32, 32);
    const dustTex = new THREE.CanvasTexture(dustCanvas);

    const dustMat = new THREE.PointsMaterial({
      size: 2.2,
      map: dustTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.dustPoints = new THREE.Points(dustGeo, dustMat);
    this.scene.add(this.dustPoints);

    // 2. 捆绑曲线几何体 (LineSegments + AdditiveBlending Shader)
    let totalSegs = 0;
    for (const e of this.edges) {
      totalSegs += (e.pts.length / 3) - 1;
    }
    const lineVerts = new Float32Array(totalSegs * 2 * 3);
    this.edgeColors = new Float32Array(totalSegs * 2 * 3);
    this.edgeAlphas = new Float32Array(totalSegs * 2);
    this.edgeRanges = [];

    let ptr = 0;
    for (const e of this.edges) {
      const pts = e.pts;
      const nPts = pts.length / 3;
      const startV = ptr;
      for (let s = 0; s < nPts - 1; s++) {
        const i0 = s * 3;
        const i1 = (s + 1) * 3;
        lineVerts[ptr * 3] = pts[i0];
        lineVerts[ptr * 3 + 1] = pts[i0 + 1];
        lineVerts[ptr * 3 + 2] = pts[i0 + 2];
        ptr++;
        lineVerts[ptr * 3] = pts[i1];
        lineVerts[ptr * 3 + 1] = pts[i1 + 1];
        lineVerts[ptr * 3 + 2] = pts[i1 + 2];
        ptr++;
      }
      this.edgeRanges.push([startV, ptr - startV]);
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(lineVerts, 3));
    lineGeo.setAttribute('aColor', new THREE.BufferAttribute(this.edgeColors, 3));
    lineGeo.setAttribute('aAlpha', new THREE.BufferAttribute(this.edgeAlphas, 1));

    const lineMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute vec3 aColor;
        attribute float aAlpha;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vColor = aColor;
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.002) discard;
          gl_FragColor = vec4(vColor, vAlpha);
        }
      `
    });

    this.edgeLines = new THREE.LineSegments(lineGeo, lineMat);
    this.scene.add(this.edgeLines);

    // 3. 节点星点光晕 (Points + 径向高斯发光 Shader)
    const N = this.nodes.length;
    const nodePos = new Float32Array(N * 3);
    this.nodeColors = new Float32Array(N * 3);
    this.nodeSizes = new Float32Array(N);
    this.nodeAlphas = new Float32Array(N);

    for (let i = 0; i < N; i++) {
      const n = this.nodes[i];
      nodePos[i * 3] = n.x;
      nodePos[i * 3 + 1] = n.y;
      nodePos[i * 3 + 2] = n.z;
    }

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePos, 3));
    nodeGeo.setAttribute('aColor', new THREE.BufferAttribute(this.nodeColors, 3));
    nodeGeo.setAttribute('aSize', new THREE.BufferAttribute(this.nodeSizes, 1));
    nodeGeo.setAttribute('aAlpha', new THREE.BufferAttribute(this.nodeAlphas, 1));

    const dpr = Math.min(window.devicePixelRatio, 2);
    const nodeMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: dpr }
      },
      vertexShader: `
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aAlpha;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vColor = aColor;
          vAlpha = aAlpha;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * (280.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = dot(uv, uv) * 4.0;
          if (d > 1.0 || vAlpha <= 0.002) discard;
          float halo = exp(-d * 3.4);
          float core = exp(-d * 14.0);
          vec3 col = mix(vColor, vec3(1.0), core * 0.72);
          gl_FragColor = vec4(col, (halo * 0.78 + core * 0.55) * vAlpha);
        }
      `
    });

    this.nodePoints = new THREE.Points(nodeGeo, nodeMat);
    this.scene.add(this.nodePoints);
  }

  getNodeColorHex(node) {
    if (this.colorMode === 'faction') {
      return getFactionPalette(node.faction)[2];
    }
    if (this.colorMode === 'role') {
      return ROLE_COLORS[node.role] || '#94a3b8';
    }
    return CLUSTER_COLORS[node.cluster % CLUSTER_COLORS.length];
  }

  applyAppearance() {
    const N = this.nodes.length;
    const isGlobal = this.focusMode === 'global';

    // 更新节点颜色、尺寸与透明度
    for (let i = 0; i < N; i++) {
      const n = this.nodes[i];
      const [r, g, b] = hexToRgb(this.getNodeColorHex(n));
      this.nodeColors[i * 3] = r;
      this.nodeColors[i * 3 + 1] = g;
      this.nodeColors[i * 3 + 2] = b;

      const baseSize = 2.6 + Math.pow(n.score / 405, 1.6) * 8.5;
      if (isGlobal) {
        this.nodeSizes[i] = baseSize;
        this.nodeAlphas[i] = 0.65 + (n.score / 405) * 0.35;
      } else if (this.focusedNodeIds.has(n.id)) {
        const isPrimary = this.primaryNodeIds?.has(n.id);
        this.nodeSizes[i] = isPrimary ? baseSize * 1.65 : baseSize * 1.15;
        this.nodeAlphas[i] = 1.0;
      } else {
        this.nodeSizes[i] = baseSize * 0.65;
        this.nodeAlphas[i] = 0.07;
      }
    }

    this.nodePoints.geometry.attributes.aColor.needsUpdate = true;
    this.nodePoints.geometry.attributes.aSize.needsUpdate = true;
    this.nodePoints.geometry.attributes.aAlpha.needsUpdate = true;

    // 更新边颜色与透明度
    for (let eIdx = 0; eIdx < this.edges.length; eIdx++) {
      const e = this.edges[eIdx];
      const [startV, countV] = this.edgeRanges[eIdx];
      const isHometownHidden = !this.showHometown && e.type === 'hometown';

      let rgb;
      let alpha;

      if (isHometownHidden) {
        rgb = [0, 0, 0];
        alpha = 0.0;
      } else if (isGlobal) {
        if (this.colorMode === 'cluster') {
          const uNode = this.nodeById.get(e.u);
          rgb = hexToRgb(
            e.type === 'rival'
              ? '#f43f5e'
              : CLUSTER_COLORS[uNode.cluster % CLUSTER_COLORS.length]
          );
          alpha = e.type === 'hometown' ? 0.065 : e.type === 'dual' ? 0.22 : 0.14;
        } else if (this.colorMode === 'faction') {
          const uNode = this.nodeById.get(e.u);
          rgb = hexToRgb(getFactionPalette(uNode.faction)[2]);
          alpha = e.type === 'hometown' ? 0.06 : 0.145;
        } else {
          const uNode = this.nodeById.get(e.u);
          rgb = hexToRgb(ROLE_COLORS[uNode.role] || '#94a3b8');
          alpha = e.type === 'hometown' ? 0.06 : 0.145;
        }
      } else {
        // 隔离焦点模式：高亮关联边使用“关系语义色”，其余边极度压暗
        const active = this.activeEdgeSet && this.activeEdgeSet.has(eIdx);
        if (active) {
          rgb = hexToRgb(RELATION_COLORS[e.type] || '#facc15');
          alpha = e.type === 'hometown' ? 0.42 : 0.68;
        } else {
          rgb = [0.25, 0.32, 0.45];
          alpha = 0.018;
        }
      }

      for (let k = 0; k < countV; k++) {
        const vIdx = startV + k;
        this.edgeColors[vIdx * 3] = rgb[0];
        this.edgeColors[vIdx * 3 + 1] = rgb[1];
        this.edgeColors[vIdx * 3 + 2] = rgb[2];
        this.edgeAlphas[vIdx] = alpha;
      }
    }

    this.edgeLines.geometry.attributes.aColor.needsUpdate = true;
    this.edgeLines.geometry.attributes.aAlpha.needsUpdate = true;
  }

  setColorMode(mode) {
    this.colorMode = mode;
    this.applyAppearance();
  }

  setShowHometown(show) {
    this.showHometown = show;
    this.applyAppearance();
  }

  setAutoRotate(enabled) {
    this.autoRotate = enabled;
    this.controls.autoRotate = enabled;
  }

  setLabelBudgets({ globalBudget, relBudget, labelScale }) {
    if (globalBudget !== undefined) this.globalLabelBudget = globalBudget;
    if (relBudget !== undefined) this.relLabelBudget = relBudget;
    if (labelScale !== undefined) this.labelScale = labelScale;
  }

  flyTo(targetVec, camPosVec, duration = 900) {
    this.flyAnim = {
      startTime: performance.now(),
      duration,
      fromTarget: this.controls.target.clone(),
      toTarget: targetVec.clone(),
      fromPos: this.camera.position.clone(),
      toPos: camPosVec.clone()
    };
  }

  resetFocus() {
    this.focusMode = 'global';
    this.focusedNodeIds.clear();
    this.primaryNodeIds = null;
    this.activeEdgeSet = null;
    this.applyAppearance();
    this.flyTo(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 46, 228), 850);
  }

  focusCharacter(nodeId, stintFilter = null) {
    const center = this.nodeById.get(nodeId);
    if (!center) return;

    this.focusMode = 'node';
    this.focusedNodeIds = new Set([nodeId]);
    this.primaryNodeIds = new Set([nodeId]);
    this.activeEdgeSet = new Set();

    this.edges.forEach((e, idx) => {
      if (e.u !== nodeId && e.v !== nodeId) return;
      if (stintFilter) {
        // 按选中仕途时期（阵营 + 年份区间）精准过滤同期人物
        const otherId = e.u === nodeId ? e.v : e.u;
        const other = this.nodeById.get(otherId);
        const matchesOther = other.stints.some(
          (s) => s.faction === stintFilter.faction &&
                 Math.max(s.start, stintFilter.start) <= Math.min(s.end, stintFilter.end)
        );
        if (!matchesOther) return;
      }
      this.activeEdgeSet.add(idx);
      this.focusedNodeIds.add(e.u);
      this.focusedNodeIds.add(e.v);
    });

    this.applyAppearance();

    // 计算聚焦点与合理观测距离
    const t = new THREE.Vector3(center.x, center.y, center.z);
    const dir = t.clone().normalize();
    if (dir.lengthSq() < 0.01) dir.set(0, 0.2, 1).normalize();
    const camPos = t.clone().addScaledVector(dir, 105).add(new THREE.Vector3(0, 24, 0));
    this.flyTo(t, camPos, 850);
  }

  focusFaction(factionId) {
    const members = this.nodes.filter((n) => n.faction === factionId);
    if (!members.length) return;

    this.focusMode = 'faction';
    this.focusedNodeIds = new Set(members.map((m) => m.id));
    this.primaryNodeIds = new Set(members.slice(0, 12).map((m) => m.id));
    this.activeEdgeSet = new Set();

    this.edges.forEach((e, idx) => {
      if (this.focusedNodeIds.has(e.u) && this.focusedNodeIds.has(e.v)) {
        this.activeEdgeSet.add(idx);
      }
    });

    this.applyAppearance();

    const centroid = new THREE.Vector3();
    members.forEach((m) => centroid.add(new THREE.Vector3(m.x, m.y, m.z)));
    centroid.divideScalar(members.length);
    const dir = centroid.clone().normalize();
    if (dir.lengthSq() < 0.01) dir.set(0, 0.25, 1).normalize();
    this.flyTo(centroid, centroid.clone().addScaledVector(dir, 130).add(new THREE.Vector3(0, 20, 0)), 900);
  }

  focusGroup(nodeIds, pairOnly = false) {
    const valid = nodeIds.map((id) => this.nodeById.get(id)).filter(Boolean);
    if (!valid.length) return;

    this.focusMode = 'group';
    this.focusedNodeIds = new Set(valid.map((n) => n.id));
    this.primaryNodeIds = new Set(valid.map((n) => n.id));
    this.activeEdgeSet = new Set();

    this.edges.forEach((e, idx) => {
      const bothIn = this.focusedNodeIds.has(e.u) && this.focusedNodeIds.has(e.v);
      if (bothIn) {
        this.activeEdgeSet.add(idx);
      } else if (!pairOnly && (this.focusedNodeIds.has(e.u) || this.focusedNodeIds.has(e.v)) && e.type === 'rival') {
        this.activeEdgeSet.add(idx);
      }
    });

    this.applyAppearance();

    const centroid = new THREE.Vector3();
    valid.forEach((n) => centroid.add(new THREE.Vector3(n.x, n.y, n.z)));
    centroid.divideScalar(valid.length);
    const dir = centroid.clone().normalize();
    if (dir.lengthSq() < 0.01) dir.set(0, 0.2, 1).normalize();
    const dist = valid.length <= 2 ? 85 : 112;
    this.flyTo(centroid, centroid.clone().addScaledVector(dir, dist).add(new THREE.Vector3(0, 18, 0)), 880);
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());

    this.webglCanvas.addEventListener('pointermove', (ev) => {
      const rect = this.webglCanvas.getBoundingClientRect();
      const mx = ev.clientX - rect.left;
      const my = ev.clientY - rect.top;

      let best = null;
      let bestDist = 26;
      const isGlobal = this.focusMode === 'global';

      for (let i = 0; i < this.nodes.length; i++) {
        if (this.screenCoords[i * 3 + 2] < 0.5) continue;
        const n = this.nodes[i];
        if (!isGlobal && !this.focusedNodeIds.has(n.id) && n.rank > 45) continue;
        const sx = this.screenCoords[i * 3];
        const sy = this.screenCoords[i * 3 + 1];
        const d = Math.hypot(sx - mx, sy - my);
        if (d < bestDist) {
          bestDist = d;
          best = { node: n, sx, sy };
        }
      }

      this.hoveredNode = best ? best.node : null;
      this.webglCanvas.style.cursor = best ? 'pointer' : 'grab';
      this.callbacks.onHover?.(best);
    });

    this.webglCanvas.addEventListener('pointerleave', () => {
      this.hoveredNode = null;
      this.callbacks.onHover?.(null);
    });

    this.webglCanvas.addEventListener('pointerdown', (ev) => {
      this.pointerDownPos = { x: ev.clientX, y: ev.clientY };
    });

    this.webglCanvas.addEventListener('pointerup', (ev) => {
      if (!this.pointerDownPos) return;
      const moved = Math.hypot(ev.clientX - this.pointerDownPos.x, ev.clientY - this.pointerDownPos.y);
      this.pointerDownPos = null;
      if (moved < 6 && this.hoveredNode) {
        this.callbacks.onSelectCharacter?.(this.hoveredNode.id);
      }
    });
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio, 2);

    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(dpr);

    this.hudCanvas.width = Math.floor(w * dpr);
    this.hudCanvas.height = Math.floor(h * dpr);
    this.hudCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (this.nodePoints?.material?.uniforms?.uPixelRatio) {
      this.nodePoints.material.uniforms.uPixelRatio.value = dpr;
    }
  }

  renderHUD() {
    const ctx = this.hudCtx;
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    const tmp = new THREE.Vector3();
    const isGlobal = this.focusMode === 'global';
    const candidates = [];

    for (let i = 0; i < this.nodes.length; i++) {
      const n = this.nodes[i];
      tmp.set(n.x, n.y, n.z);
      const dist = tmp.distanceTo(this.camera.position);
      tmp.project(this.camera);

      if (tmp.z > 1.0 || tmp.z < -1.0 || tmp.x < -1.1 || tmp.x > 1.1 || tmp.y < -1.1 || tmp.y > 1.1) {
        this.screenCoords[i * 3 + 2] = 0;
        continue;
      }

      const sx = (tmp.x * 0.5 + 0.5) * w;
      const sy = (-tmp.y * 0.5 + 0.5) * h;
      this.screenCoords[i * 3] = sx;
      this.screenCoords[i * 3 + 1] = sy;
      this.screenCoords[i * 3 + 2] = 1;

      const isFocused = this.focusedNodeIds.has(n.id);
      const isPrimary = this.primaryNodeIds?.has(n.id);

      candidates.push({ n, sx, sy, dist, isFocused, isPrimary });
    }

    // 确定待绘制标签集合 (严格复现「全部名字」与「相关名字」双预算逻辑)
    const toDraw = [];
    if (isGlobal) {
      candidates.sort((a, b) => a.n.rank - b.n.rank);
      const limit = Math.min(this.globalLabelBudget, candidates.length);
      for (let i = 0; i < limit; i++) {
        toDraw.push({ ...candidates[i], tier: i < 28 ? 'hero' : 'normal' });
      }
    } else {
      // 1) 主角 & 关联节点按相关预算绘制
      const focused = candidates.filter((c) => c.isFocused);
      focused.sort((a, b) => (b.isPrimary ? 1 : 0) - (a.isPrimary ? 1 : 0) || a.n.rank - b.n.rank);
      const relLimit = Math.min(this.relLabelBudget, focused.length);
      for (let i = 0; i < relLimit; i++) {
        toDraw.push({ ...focused[i], tier: focused[i].isPrimary ? 'primary' : 'rel' });
      }
      // 2) 背景淡色水印锚点（还原视频聚焦态的空间方位参照）
      const bg = candidates.filter((c) => !c.isFocused && c.n.rank < 28);
      for (const c of bg) {
        toDraw.push({ ...c, tier: 'watermark' });
      }
    }

    // 轻微屏幕空间碰撞消隐（仅对非核心人物，保证头部名将与主角永远清晰可见）
    const occupied = [];
    const checkCollide = (x, y, bw, bh) => {
      for (const box of occupied) {
        if (Math.abs(x - box.x) < (bw + box.w) * 0.45 && Math.abs(y - box.y) < (bh + box.h) * 0.48) {
          return true;
        }
      }
      return false;
    };

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';

    for (const item of toDraw) {
      const { n, sx, sy, dist, tier } = item;
      const colorHex = this.getNodeColorHex(n);
      const depthFactor = THREE.MathUtils.clamp(210 / Math.max(dist, 55), 0.72, 1.45);

      if (tier === 'watermark') {
        const fs = Math.round(13 * this.labelScale * depthFactor);
        ctx.font = `600 ${fs}px "PingFang SC", "Microsoft YaHei", sans-serif`;
        ctx.fillStyle = 'rgba(203, 213, 225, 0.13)';
        ctx.fillText(n.name, sx, sy);
        continue;
      }

      const baseFont =
        tier === 'primary' ? 14 :
        tier === 'hero' ? 12.5 :
        tier === 'rel' ? 11.5 : 10.5;
      const fs = Math.max(9.5, +(baseFont * this.labelScale * (tier === 'primary' ? 1.08 : Math.min(depthFactor, 1.18))).toFixed(1));
      ctx.font = `${tier === 'primary' || tier === 'hero' ? '600' : '500'} ${fs}px "PingFang SC", "Microsoft YaHei", sans-serif`;

      const prefix = tier === 'primary' || (tier === 'hero' && n.rank < 18) ? '★ ' : '';
      const text = `${prefix}${n.name}`;
      const tw = ctx.measureText(text).width;
      const padX = tier === 'primary' ? 9 : 6;
      const pillW = tw + padX * 2;
      const pillH = fs + 7;

      // 碰撞剔除：保证非主角标签不遮挡主角与头部名将
      const py = sy - 11;
      if (tier !== 'primary' && (tier === 'normal' || tier === 'rel') && n.rank > 12 && checkCollide(sx, py, pillW, pillH)) {
        continue;
      }
      occupied.push({ x: sx, y: py, w: pillW, h: pillH });

      const alpha =
        tier === 'primary' ? 0.98 :
        tier === 'rel' ? 0.88 :
        tier === 'hero' ? THREE.MathUtils.clamp(0.95 - (dist - 140) / 360, 0.55, 0.95) :
        THREE.MathUtils.clamp(0.76 - (n.rank / 720) * 0.35 - (dist - 150) / 360, 0.25, 0.78);

      // 胶囊底框
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      const rx = sx - pillW / 2;
      const ry = py - pillH / 2;
      ctx.roundRect(rx, ry, pillW, pillH, 5);
      ctx.fillStyle = tier === 'primary' ? 'rgba(15, 23, 42, 0.9)' : 'rgba(8, 12, 20, 0.72)';
      ctx.fill();

      ctx.lineWidth = tier === 'primary' ? 1.3 : 0.75;
      ctx.strokeStyle = tier === 'primary' ? '#fbbf24' : colorHex;
      ctx.globalAlpha = tier === 'primary' ? 0.9 : alpha * 0.42;
      ctx.stroke();

      // 文字
      ctx.globalAlpha = alpha;
      ctx.fillStyle = tier === 'primary' ? '#fef3c7' : '#f1f5f9';
      ctx.fillText(text, sx, py + 0.5);

      // 头部明星与焦点人物附加小型圆形印章徽标
      if (tier === 'primary' || (tier === 'hero' && n.rank < 20)) {
        const badgeR = tier === 'primary' ? 9 : 7;
        const bx = rx - badgeR + 2;
        const by = py;
        ctx.beginPath();
        ctx.arc(bx, by, badgeR, 0, Math.PI * 2);
        ctx.fillStyle = getFactionPalette(n.faction)[1];
        ctx.fill();
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = colorHex;
        ctx.stroke();

        ctx.fillStyle = '#fff';
        ctx.font = `700 ${Math.round(badgeR * 1.1)}px KaiTi, STKaiti, serif`;
        ctx.fillText(n.name.slice(0, 1), bx, by + 0.5);
      }

      ctx.restore();
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    if (this.flyAnim) {
      const now = performance.now();
      const t = Math.min(1, (now - this.flyAnim.startTime) / this.flyAnim.duration);
      const ease = 1 - Math.pow(1 - t, 3);
      this.controls.target.lerpVectors(this.flyAnim.fromTarget, this.flyAnim.toTarget, ease);
      this.camera.position.lerpVectors(this.flyAnim.fromPos, this.flyAnim.toPos, ease);
      if (t >= 1) this.flyAnim = null;
    }

    if (this.dustPoints) {
      this.dustPoints.rotation.y += 0.00025;
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this.renderHUD();
  }
}
