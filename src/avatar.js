// 本地生成古风人物徽章肖像 SVG（零外部依赖，契合阵营配色与职业纹饰）
const FACTION_COLORS = {
  '曹魏': ['#0284c7', '#1e3a8a', '#38bdf8'],
  '蜀汉': ['#059669', '#064e3b', '#34d399'],
  '东吴': ['#e11d48', '#881337', '#fb7185'],
  '袁绍': ['#d97706', '#78350f', '#fbbf24'],
  '司马晋': ['#4f46e5', '#312e81', '#818cf8'],
  '董卓': ['#9333ea', '#581c87', '#c084fc'],
  '吕布': ['#db2777', '#831843', '#f472b6'],
  '刘表': ['#0d9488', '#134e4a', '#2dd4bf'],
  '汉室': ['#64748b', '#1e293b', '#cbd5e1'],
  '刘璋': ['#65a30d', '#365314', '#a3e635'],
  '黄巾': ['#ca8a04', '#713f12', '#facc15'],
  '马腾': ['#ea580c', '#7c2d12', '#fb923c'],
  '公孙瓒': ['#0891b2', '#164e63', '#22d3ee'],
  '袁术': ['#b45309', '#451a03', '#f59e0b'],
  '陶谦': ['#0f766e', '#134e4a', '#5eead4'],
  '张鲁': ['#7c3aed', '#4c1d95', '#a78bfa']
};

export function getFactionPalette(faction) {
  return FACTION_COLORS[faction] || ['#475569', '#0f172a', '#94a3b8'];
}

export function renderCharacterPortraitSVG(node) {
  const [c1, c2, c3] = getFactionPalette(node.faction);
  const sealChar = node.name.slice(0, 1);
  const roleGlyph =
    node.role === '君主' ? '冕' :
    node.role === '名将' ? '武' :
    node.role === '谋士' ? '策' :
    node.role === '名士' ? '雅' : '雄';

  return `
    <svg viewBox="0 0 82 100" width="82" height="100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg_${node.id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="${c2}" stop-opacity="0.96"/>
        </linearGradient>
      </defs>
      <rect width="82" height="100" fill="url(#bg_${node.id})"/>
      <circle cx="41" cy="36" r="26" fill="none" stroke="${c3}" stroke-opacity="0.35" stroke-width="1.2"/>
      <circle cx="41" cy="36" r="21" fill="rgba(10,14,24,0.55)" stroke="${c3}" stroke-opacity="0.7" stroke-width="1.4"/>
      <text x="41" y="45" text-anchor="middle" fill="#f8fafc" font-size="25" font-weight="700" font-family="KaiTi, STKaiti, PingFang SC, serif">${sealChar}</text>
      <rect x="24" y="64" width="34" height="15" rx="4" fill="rgba(0,0,0,0.55)" stroke="${c3}" stroke-opacity="0.5"/>
      <text x="41" y="75" text-anchor="middle" fill="${c3}" font-size="10" font-weight="600">${node.faction}</text>
      <text x="41" y="92" text-anchor="middle" fill="#cbd5e1" font-size="9.5" opacity="0.88">${node.role} · ${roleGlyph}</text>
    </svg>
  `;
}
