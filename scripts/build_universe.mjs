import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CORE_CHARACTERS } from './data/core_characters.mjs';
import { EXTENDED_RAW } from './data/extended_characters.mjs';
import { EXPLICIT_RELATIONS, FACTIONS, CROSS_FACTION_MATCHUPS, CLASSIC_SCENES } from './data/relations_lore.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_PATH = path.resolve(__dirname, '../public/data/universe.json');

// 1. 合并并归一化全部人物节点
function buildNodes() {
  const seenIds = new Set();
  const seenNames = new Set();
  const nodes = [];

  for (const c of CORE_CHARACTERS) {
    if (seenIds.has(c.id) || seenNames.has(c.name)) continue;
    seenIds.add(c.id);
    seenNames.add(c.name);
    nodes.push({
      id: c.id,
      name: c.name,
      en: c.en,
      pinyin: c.pinyin,
      years: c.years,
      fame: c.fame,
      merit: c.merit,
      score: c.fame + c.merit,
      faction: c.faction,
      role: c.role,
      origin: c.origin,
      tag: c.tag,
      title: c.title,
      honors: c.honors || [],
      bio: c.bio,
      isCore: true,
      stints: c.stints
    });
  }

  for (const row of EXTENDED_RAW) {
    const [rawName, id, en, faction, role, origin, start, end, fame, merit, title] = row;
    let finalName = rawName;
    if (!['汉献帝刘协', '汉少帝刘辩', '带来洞主', '朵思大王', '木鹿大王', '金环三结'].includes(rawName)) {
      const parts = rawName.split(/(?:搭档|同僚|旧部|旧主|旧将|部将|副将|僚属|幕僚|好友|旧友|同乡|族兄|族弟|族子|长子|次子|庶子|幼子|祖父|叔父|外甥|女婿|妹夫|连襟|皇叔|徒弟|谋士|前任|弟子|之侄|之子|之兄|之弟|之妹|之妻|之夫|之父|之友|之孙|之|部|友|弟|兄|妹|妻|子|孙|侄|叔)/);
      const tail = parts[parts.length - 1]?.trim();
      if (tail && tail.length >= 2) finalName = tail;
      if (finalName === '夏侯霸弟' || rawName === '夏侯威之兄夏侯霸弟') finalName = '夏侯威弟';
      if (finalName.endsWith('_wu')) finalName = '张梁(吴)';
      if (rawName.endsWith('王子服')) finalName = '王子服';
      if (rawName.endsWith('孙绍')) finalName = '孙绍';
      if (rawName.endsWith('钟徽')) finalName = '钟徽';
    }
    if (seenIds.has(id)) continue;
    const uniqueName = seenNames.has(finalName) ? `${finalName}·${faction}` : finalName;
    if (seenNames.has(uniqueName)) continue;

    seenIds.add(id);
    seenNames.add(uniqueName);
    nodes.push({
      id,
      name: uniqueName,
      en,
      pinyin: id.replace(/[^a-z]/g, ''),
      years: `${start}–${end}`,
      fame,
      merit,
      score: fame + merit,
      faction,
      role,
      origin,
      tag: role === '君主' ? '一方之主' : role === '名士' ? '汉末名士' : title.split('·')[0].trim(),
      title,
      honors: [title],
      bio: `${origin}人士，${start}–${end}年间活跃于${faction}势力，${title}。`,
      isCore: false,
      stints: [{ faction, label: `${faction}时期`, start, end }]
    });
  }

  // 按名气+功勋降序排列，分配全局 rank (0 = 最著名)
  nodes.sort((a, b) => b.score - a.score);
  nodes.forEach((n, idx) => { n.rank = idx; });
  return nodes;
}

// 2. 构建 6 类关系边
function buildEdges(nodes) {
  const byId = new Map(nodes.map(n => [n.id, n]));
  const edgeMap = new Map();

  const addEdge = (aId, bId, type, desc = '', faction = '', start = 184, end = 280) => {
    if (!byId.has(aId) || !byId.has(bId) || aId === bId) return;
    const [u, v] = aId < bId ? [aId, bId] : [bId, aId];
    const key = `${u}__${v}`;
    const existing = edgeMap.get(key);
    const priority = { dual: 6, rival: 5, kinship: 4, mentor: 3, colleague: 2, hometown: 1 };
    if (!existing) {
      edgeMap.set(key, { u, v, type, desc, faction, start, end, weight: priority[type] || 1 });
    } else {
      // 若既有同僚又有宗族/师承，升级为双重羁绊
      if ((existing.type === 'colleague' && (type === 'kinship' || type === 'mentor')) ||
          (type === 'colleague' && (existing.type === 'kinship' || existing.type === 'mentor'))) {
        existing.type = 'dual';
        existing.weight = 6;
        existing.desc = desc || existing.desc || '同僚兼宗亲师承双重羁绊';
      } else if ((priority[type] || 1) > (priority[existing.type] || 1)) {
        existing.type = type;
        existing.weight = priority[type];
        if (desc) existing.desc = desc;
      }
      if (faction && !existing.faction) {
        existing.faction = faction;
        existing.start = start;
        existing.end = end;
      }
    }
  };

  // A. 显式关系
  for (const [a, b, type, desc] of EXPLICIT_RELATIONS) {
    addEdge(a, b, type, desc);
  }

  // B. 阵营时期重叠同僚边（控制每位非核心人物连接度，核心人物全连通，避免过度死白）
  const byFaction = new Map();
  for (const n of nodes) {
    for (const s of n.stints) {
      if (!byFaction.has(s.faction)) byFaction.set(s.faction, []);
      byFaction.get(s.faction).push({ id: n.id, score: n.score, isCore: n.isCore, start: s.start, end: s.end, faction: s.faction });
    }
  }

  for (const [fac, members] of byFaction.entries()) {
    members.sort((a, b) => b.score - a.score);
    for (let i = 0; i < members.length; i++) {
      const m1 = members[i];
      let added = 0;
      const limit = m1.isCore ? 26 : 10;
      for (let j = i + 1; j < members.length; j++) {
        const m2 = members[j];
        if (m1.id === m2.id) continue;
        const ovStart = Math.max(m1.start, m2.start);
        const ovEnd = Math.min(m1.end, m2.end);
        if (ovStart <= ovEnd) {
          addEdge(m1.id, m2.id, 'colleague', `${fac}同期同僚 (${ovStart}–${ovEnd})`, fac, ovStart, ovEnd);
          added++;
          if (added >= limit) break;
        }
      }
    }
  }

  // C. 同乡/故交边（按籍贯州郡稀疏连接，供「同乡」开关使用）
  const byProvince = new Map();
  for (const n of nodes) {
    const prov = n.origin.slice(0, 2);
    if (!byProvince.has(prov)) byProvince.set(prov, []);
    byProvince.get(prov).push(n);
  }
  for (const [prov, list] of byProvince.entries()) {
    list.sort((a, b) => b.score - a.score);
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < Math.min(list.length, i + 5); j++) {
        addEdge(list[i].id, list[j].id, 'hometown', `${prov}同乡故交`);
      }
    }
  }

  // D. 经典看点与跨阵营对决中的隐含联系补充
  for (const m of CROSS_FACTION_MATCHUPS) {
    for (const p of m.pairs) {
      addEdge(p.a, p.b, 'rival', p.tag);
    }
  }

  return Array.from(edgeMap.values());
}

// 3. 加权标签传播社区发现（生成 8 个自然星团，用于“星团”配色模式与边捆绑走廊）
function detectCommunities(nodes, edges) {
  const idxMap = new Map(nodes.map((n, i) => [n.id, i]));
  const adj = Array.from({ length: nodes.length }, () => []);
  for (const e of edges) {
    if (e.type === 'hometown') continue;
    const u = idxMap.get(e.u);
    const v = idxMap.get(e.v);
    adj[u].push([v, e.weight]);
    adj[v].push([u, e.weight]);
  }

  const factionSeed = {
    '曹魏': 0, '蜀汉': 1, '东吴': 2, '袁绍': 3,
    '董卓': 4, '吕布': 4, '司马晋': 5, '刘表': 6,
    '汉室': 7, '黄巾': 3, '马腾': 6, '刘璋': 1, '陶谦': 7, '公孙瓒': 3, '张鲁': 6, '袁术': 4
  };
  const labels = nodes.map(n => factionSeed[n.faction] ?? 0);

  // 10 轮加权标签传播，让跨阵营高频联系的群组自然聚拢（核心旗舰人物保持所属阵营锚点）
  for (let iter = 0; iter < 10; iter++) {
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i].role === '君主' || nodes[i].fame >= 195) continue;
      const counts = new Map();
      for (const [nb, w] of adj[i]) {
        const lbl = labels[nb];
        counts.set(lbl, (counts.get(lbl) || 0) + w);
      }
      let bestLbl = labels[i];
      let bestW = -1;
      for (const [lbl, w] of counts.entries()) {
        if (w > bestW) { bestW = w; bestLbl = lbl; }
      }
      labels[i] = bestLbl;
    }
  }

  nodes.forEach((n, i) => { n.cluster = labels[i]; });
}

// 4. 三维力导向星系布局 (ForceAtlas2-3D 风格：星团初置 + 引力斥力迭代)
function compute3DLayout(nodes, edges) {
  const N = nodes.length;
  const idxMap = new Map(nodes.map((n, i) => [n.id, i]));

  // 8 个星团的黄金螺旋三维初始锚点
  const clusterCenters = [];
  for (let c = 0; c < 8; c++) {
    const phi = Math.acos(1 - 2 * (c + 0.5) / 8);
    const theta = Math.PI * (1 + Math.sqrt(5)) * c;
    const R = 56;
    clusterCenters.push([
      R * Math.sin(phi) * Math.cos(theta),
      R * Math.cos(phi) * 0.78,
      R * Math.sin(phi) * Math.sin(theta)
    ]);
  }

  // 确定性伪随机确保每次生成坐标稳定复现
  let seed = 42197;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const pos = nodes.map(n => {
    const cc = clusterCenters[n.cluster % 8];
    const spread = n.isCore ? 18 : 34;
    return [
      cc[0] + (rand() - 0.5) * spread,
      cc[1] + (rand() - 0.5) * spread,
      cc[2] + (rand() - 0.5) * spread
    ];
  });

  const disp = Array.from({ length: N }, () => [0, 0, 0]);
  const nonHometownEdges = edges.filter(e => e.type !== 'hometown');

  const iterations = 160;
  for (let iter = 0; iter < iterations; iter++) {
    const temp = 2.6 * Math.pow(1 - iter / iterations, 1.4) + 0.08;
    for (let i = 0; i < N; i++) {
      disp[i][0] = 0; disp[i][1] = 0; disp[i][2] = 0;
    }

    // 节点间斥力（适度温和避免边缘节点被弹出成尖刺）
    for (let i = 0; i < N; i++) {
      const pi = pos[i];
      for (let j = i + 1; j < N; j++) {
        const pj = pos[j];
        let dx = pi[0] - pj[0];
        let dy = pi[1] - pj[1];
        let dz = pi[2] - pj[2];
        const d2 = dx * dx + dy * dy + dz * dz + 1.2;
        if (d2 > 9000) continue;
        const rep = 16 / d2;
        disp[i][0] += dx * rep; disp[i][1] += dy * rep; disp[i][2] += dz * rep;
        disp[j][0] -= dx * rep; disp[j][1] -= dy * rep; disp[j][2] -= dz * rep;
      }
    }

    // 边引力（同僚与双重羁绊引力更强，宿敌略保持张力）
    for (const e of nonHometownEdges) {
      const u = idxMap.get(e.u);
      const v = idxMap.get(e.v);
      const pu = pos[u];
      const pv = pos[v];
      const dx = pv[0] - pu[0];
      const dy = pv[1] - pu[1];
      const dz = pv[2] - pu[2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.01;
      const strength = e.type === 'dual' ? 0.032 : e.type === 'rival' ? 0.006 : 0.019;
      const f = dist * strength;
      const fx = (dx / dist) * f;
      const fy = (dy / dist) * f;
      const fz = (dz / dist) * f;
      disp[u][0] += fx; disp[u][1] += fy; disp[u][2] += fz;
      disp[v][0] -= fx; disp[v][1] -= fy; disp[v][2] -= fz;
    }

    // 星团聚拢 + 中心重力
    for (let i = 0; i < N; i++) {
      const cc = clusterCenters[nodes[i].cluster % 8];
      disp[i][0] += (cc[0] - pos[i][0]) * 0.042 - pos[i][0] * 0.008;
      disp[i][1] += (cc[1] - pos[i][1]) * 0.042 - pos[i][1] * 0.008;
      disp[i][2] += (cc[2] - pos[i][2]) * 0.042 - pos[i][2] * 0.008;

      const d = Math.sqrt(disp[i][0] ** 2 + disp[i][1] ** 2 + disp[i][2] ** 2) + 1e-6;
      const step = Math.min(d, temp);
      pos[i][0] += (disp[i][0] / d) * step;
      pos[i][1] += (disp[i][1] / d) * step;
      pos[i][2] += (disp[i][2] / d) * step;
    }
  }

  // 归一化到 [-115, 115]
  let maxR = 1;
  for (const p of pos) {
    maxR = Math.max(maxR, Math.abs(p[0]), Math.abs(p[1]), Math.abs(p[2]));
  }
  const scale = 112 / maxR;
  nodes.forEach((n, i) => {
    n.x = +(pos[i][0] * scale).toFixed(2);
    n.y = +(pos[i][1] * scale).toFixed(2);
    n.z = +(pos[i][2] * scale).toFixed(2);
  });

  // 计算最终星团质心（供边捆绑走廊使用）
  const centroids = Array.from({ length: 8 }, () => [0, 0, 0, 0]);
  for (const n of nodes) {
    const c = centroids[n.cluster % 8];
    c[0] += n.x; c[1] += n.y; c[2] += n.z; c[3]++;
  }
  return centroids.map(c => (c[3] ? [c[0] / c[3], c[1] / c[3], c[2] / c[3]] : [0, 0, 0]));
}

// 5. 3D 边捆绑 (Cluster-Corridor + FDEB 多轮控制点迭代 + Catmull-Rom 曲线采样)
function computeEdgeBundling(nodes, edges, clusterCentroids) {
  const idxMap = new Map(nodes.map((n, i) => [n.id, i]));
  const SUBDIV = 7; // 每条边内部 7 个可动控制点 (总 9 个点)
  const SAMPLES = 14; // 最终平滑采样为 14 段 (15 顶点)

  // 初始化控制点：为跨星团与同星团连线均引入流畅的切向旋臂偏移 + 走廊聚拢，避免直刺毛刺
  const ctrl = edges.map(e => {
    const u = nodes[idxMap.get(e.u)];
    const v = nodes[idxMap.get(e.v)];
    const cu = clusterCentroids[u.cluster % 8];
    const cv = clusterCentroids[v.cluster % 8];

    const dx = v.x - u.x;
    const dy = v.y - u.y;
    const dz = v.z - u.z;
    const edgeLen = Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.01;
    // 基于边方向与宇宙原点的叉积生成平滑弧面法向，使同星团内部边也呈柔顺涡旋弧线
    const mx = (u.x + v.x) * 0.5;
    const my = (u.y + v.y) * 0.5;
    const mz = (u.z + v.z) * 0.5;
    let nx = dy * mz - dz * my;
    let ny = dz * mx - dx * mz;
    let nz = dx * my - dy * mx;
    const nLen = Math.sqrt(nx * nx + ny * ny + nz * nz) + 0.01;
    nx /= nLen; ny /= nLen; nz /= nLen;

    const sameCluster = u.cluster === v.cluster;
    const pull = e.type === 'rival' ? 0.36 : e.type === 'kinship' ? 0.44 : 0.52;
    const swirlAmt = (sameCluster ? 0.28 : 0.18) * Math.min(edgeLen, 85);

    const pts = [];
    for (let k = 0; k <= SUBDIV + 1; k++) {
      const t = k / (SUBDIV + 1);
      const lx = u.x + dx * t;
      const ly = u.y + dy * t;
      const lz = u.z + dz * t;
      const cx = cu[0] + (cv[0] - cu[0]) * t;
      const cy = cu[1] + (cv[1] - cu[1]) * t;
      const cz = cu[2] + (cv[2] - cu[2]) * t;
      const arch = Math.sin(Math.PI * t);
      const lift = e.type === 'rival' ? arch * 16 : e.type === 'kinship' ? arch * 9 : 0;
      pts.push([
        lx + (cx - lx) * pull * arch + nx * swirlAmt * arch,
        ly + (cy - ly) * pull * arch + ny * swirlAmt * arch + lift,
        lz + (cz - lz) * pull * arch + nz * swirlAmt * arch
      ]);
    }
    return pts;
  });

  // 按空间中点网格 + 星团对进行 6 轮局部 FDEB 聚束
  const buckets = new Map();
  edges.forEach((e, idx) => {
    const u = nodes[idxMap.get(e.u)];
    const v = nodes[idxMap.get(e.v)];
    const c1 = Math.min(u.cluster, v.cluster);
    const c2 = Math.max(u.cluster, v.cluster);
    const qx = Math.round(((u.x + v.x) * 0.5) / 28);
    const qy = Math.round(((u.y + v.y) * 0.5) / 28);
    const key = `${c1}_${c2}_${qx}_${qy}_${e.type === 'rival' ? 'r' : 'f'}`;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(idx);
  });

  for (let pass = 0; pass < 6; pass++) {
    const alpha = 0.32 * (1 - pass * 0.12);
    for (const group of buckets.values()) {
      if (group.length < 2) continue;
      // 计算组内中位束脊线 (Bundle Spine)
      const spine = Array.from({ length: SUBDIV + 2 }, () => [0, 0, 0]);
      for (const idx of group) {
        const pts = ctrl[idx];
        for (let k = 1; k <= SUBDIV; k++) {
          spine[k][0] += pts[k][0];
          spine[k][1] += pts[k][1];
          spine[k][2] += pts[k][2];
        }
      }
      for (let k = 1; k <= SUBDIV; k++) {
        spine[k][0] /= group.length;
        spine[k][1] /= group.length;
        spine[k][2] /= group.length;
      }
      // 每条边向局部束脊线拉拢（保留 30% 原拓扑特征，70% 成束感）
      for (const idx of group) {
        const pts = ctrl[idx];
        for (let k = 1; k <= SUBDIV; k++) {
          const w = Math.sin((Math.PI * k) / (SUBDIV + 1)) * alpha;
          pts[k][0] += (spine[k][0] - pts[k][0]) * w;
          pts[k][1] += (spine[k][1] - pts[k][1]) * w;
          pts[k][2] += (spine[k][2] - pts[k][2]) * w;
        }
      }
    }
    // 2 次曲线平滑确保 C1 柔顺
    for (const pts of ctrl) {
      for (let k = 1; k <= SUBDIV; k++) {
        pts[k][0] = pts[k][0] * 0.5 + (pts[k - 1][0] + pts[k + 1][0]) * 0.25;
        pts[k][1] = pts[k][1] * 0.5 + (pts[k - 1][1] + pts[k + 1][1]) * 0.25;
        pts[k][2] = pts[k][2] * 0.5 + (pts[k - 1][2] + pts[k + 1][2]) * 0.25;
      }
    }
  }

  // Catmull-Rom 插值采样为紧密平铺数组（极大压缩 JSON 体积）
  const catmull = (p0, p1, p2, p3, t) => {
    const t2 = t * t;
    const t3 = t2 * t;
    return 0.5 * (
      (2 * p1) +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3
    );
  };

  edges.forEach((e, idx) => {
    const pts = ctrl[idx];
    const sampled = [];
    for (let s = 0; s <= SAMPLES; s++) {
      const u = (s / SAMPLES) * (pts.length - 1);
      const seg = Math.min(pts.length - 2, Math.floor(u));
      const t = u - seg;
      const p0 = pts[Math.max(0, seg - 1)];
      const p1 = pts[seg];
      const p2 = pts[seg + 1];
      const p3 = pts[Math.min(pts.length - 1, seg + 2)];
      sampled.push(
        +catmull(p0[0], p1[0], p2[0], p3[0], t).toFixed(1),
        +catmull(p0[1], p1[1], p2[1], p3[1], t).toFixed(1),
        +catmull(p0[2], p1[2], p2[2], p3[2], t).toFixed(1)
      );
    }
    e.pts = sampled; // 15 * 3 = 45 个数字
  });
}

function main() {
  const t0 = Date.now();
  const nodes = buildNodes();
  const edges = buildEdges(nodes);
  detectCommunities(nodes, edges);
  const clusterCentroids = compute3DLayout(nodes, edges);
  computeEdgeBundling(nodes, edges, clusterCentroids);

  // 为每个阵营统计真实入库人数
  const factionCounts = new Map();
  for (const n of nodes) {
    factionCounts.set(n.faction, (factionCounts.get(n.faction) || 0) + 1);
  }
  const factions = FACTIONS.map(f => ({
    ...f,
    count: factionCounts.get(f.id) || 0,
    members: nodes.filter(n => n.faction === f.id).map(n => n.id)
  }));

  const payload = {
    meta: {
      nodeCount: nodes.length,
      edgeCount: edges.length,
      clusterCount: 8,
      generatedAt: new Date().toISOString()
    },
    nodes,
    edges,
    factions,
    matchups: CROSS_FACTION_MATCHUPS,
    scenes: CLASSIC_SCENES
  };

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(payload));
  const sizeMB = (fs.statSync(OUT_PATH).size / (1024 * 1024)).toFixed(2);
  console.log(`Built universe.json: ${nodes.length} nodes, ${edges.length} edges, ${sizeMB} MB in ${Date.now() - t0}ms`);
}

main();
