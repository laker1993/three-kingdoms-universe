import './style.css';
import { UniverseEngine, RELATION_COLORS, ROLE_COLORS } from './universeEngine.js';
import { renderCharacterPortraitSVG, getFactionPalette } from './avatar.js';

async function bootstrap() {
  const res = await fetch('/data/universe.json');
  const data = await res.json();

  const subtitleEl = document.getElementById('subtitle-stats');
  subtitleEl.textContent = `${data.meta.nodeCount}位历史人物 · ${data.meta.edgeCount.toLocaleString()}条关联 · 魏蜀吴群雄`;

  const contextPill = document.getElementById('context-pill');
  const navBody = document.getElementById('nav-body');
  const detailCard = document.getElementById('detail-card');
  const legendPanel = document.getElementById('legend-panel');
  const hoverReticle = document.getElementById('hover-reticle');
  const searchInput = document.getElementById('search-input');
  const searchClear = document.getElementById('search-clear');
  const searchDropdown = document.getElementById('search-dropdown');

  let currentTab = 'legends';
  let selectedId = null;
  let selectedStintIdx = null;
  let activeFactionId = null;
  let activeHighlightId = null;

  const setContextPill = (html) => {
    if (!html) {
      contextPill.classList.add('hidden');
      contextPill.innerHTML = '';
    } else {
      contextPill.classList.remove('hidden');
      contextPill.innerHTML = html;
    }
  };

  const renderLegend = (mode) => {
    if (mode === 'role') {
      legendPanel.innerHTML = `
        <div class="legend-title">定位</div>
        ${Object.entries(ROLE_COLORS)
          .map(([label, col]) => `
            <div class="legend-row">
              <span class="legend-dot" style="background:${col}"></span>
              <span>${label}</span>
            </div>
          `).join('')}
      `;
    } else {
      const items = [
        ['同僚旧部', RELATION_COLORS.colleague],
        ['宗族/姻亲', RELATION_COLORS.kinship],
        ['双重羁绊', RELATION_COLORS.dual],
        ['宿敌交锋', RELATION_COLORS.rival],
        ['同乡/故交', RELATION_COLORS.hometown],
        ['君臣/师承', RELATION_COLORS.mentor]
      ];
      legendPanel.innerHTML = `
        <div class="legend-title">关系</div>
        ${items
          .map(([label, col]) => `
            <div class="legend-row">
              <span class="legend-line" style="background:${col}"></span>
              <span>${label}</span>
            </div>
          `).join('')}
      `;
    }
  };

  const engine = new UniverseEngine(
    document.getElementById('webgl-canvas'),
    document.getElementById('hud-canvas'),
    data,
    {
      onHover: (hit) => {
        if (!hit) {
          hoverReticle.classList.add('hidden');
          return;
        }
        hoverReticle.classList.remove('hidden');
        hoverReticle.style.left = `${hit.sx}px`;
        hoverReticle.style.top = `${hit.sy}px`;
        hoverReticle.querySelector('.reticle-tooltip').textContent =
          `${hit.node.name} · ${hit.node.faction} (${hit.node.en})`;
      },
      onSelectCharacter: (id) => selectCharacter(id)
    }
  );

  renderLegend('cluster');

  const nodeMap = new Map(data.nodes.map((n) => [n.id, n]));
  const factionMap = new Map(data.factions.map((f) => [f.id, f]));

  // ---------------- 详情卡片渲染 ----------------
  function selectCharacter(id, stintIdx = null) {
    const n = nodeMap.get(id);
    if (!n) return;

    selectedId = id;
    selectedStintIdx = stintIdx;
    activeFactionId = null;
    activeHighlightId = null;

    const stintFilter = stintIdx !== null ? n.stints[stintIdx] : null;
    engine.focusCharacter(id, stintFilter);

    setContextPill(
      stintFilter
        ? `▶ ${n.name} · ${stintFilter.label} (${stintFilter.start}–${stintFilter.end})`
        : `▶ ${n.name} · ${n.faction}`
    );

    const [, , facCol] = getFactionPalette(n.faction);
    detailCard.classList.remove('hidden');
    detailCard.innerHTML = `
      <button class="detail-close" id="close-detail">×</button>
      <div class="char-card-grid">
        <div class="char-portrait">${renderCharacterPortraitSVG(n)}</div>
        <div class="char-info">
          <div class="char-name-row">
            <span class="char-name">${n.name}</span>
            <span class="badge-gold">${n.tag}</span>
            <span class="badge-role">${n.role}</span>
          </div>
          <div class="char-meta-line">
            ${n.en} · ${n.years} · 名气 ${n.fame} · 功勋分 ${n.merit} · ${n.origin}
          </div>
          <div class="char-honors">
            ${(n.honors || []).map((h) => `<span class="honor-chip">🏅 ${h}</span>`).join('')}
          </div>
          <p class="char-bio">${n.bio}</p>
        </div>
      </div>
      <div class="stint-section">
        <div class="stint-label">
          所属势力：<b style="color:${facCol}">${n.faction}</b> · 仕途履历（点击时期仅看同期关联人物）：
        </div>
        <div class="stint-list">
          ${n.stints
            .map(
              (s, idx) => `
              <button class="stint-btn ${stintIdx === idx ? 'active' : ''}" data-stint="${idx}">
                ${s.faction} · ${s.label} (${s.start}–${s.end})
              </button>
            `
            )
            .join('')}
          ${stintIdx !== null ? `<button class="stint-btn" data-stint="all">显示全部时期</button>` : ''}
        </div>
      </div>
    `;

    detailCard.querySelector('#close-detail').onclick = () => resetAll();
    detailCard.querySelectorAll('.stint-btn').forEach((btn) => {
      btn.onclick = () => {
        const v = btn.dataset.stint;
        selectCharacter(id, v === 'all' ? null : Number(v));
      };
    });

    renderNavList();
  }

  function selectFaction(factionId) {
    const f = factionMap.get(factionId);
    if (!f) return;

    selectedId = null;
    selectedStintIdx = null;
    activeFactionId = factionId;
    activeHighlightId = null;
    engine.focusFaction(factionId);
    setContextPill(`🏯 ${f.name} · ${f.count}位人物`);

    const roster = f.coreIds.map((id) => nodeMap.get(id)).filter(Boolean);
    const others = data.nodes
      .filter((n) => n.faction === factionId && !f.coreIds.includes(n.id))
      .slice(0, 14);

    detailCard.classList.remove('hidden');
    detailCard.innerHTML = `
      <button class="detail-close" id="close-detail">×</button>
      <div class="char-name-row">
        <span class="char-name" style="color:${f.color}">${f.name}</span>
        <span class="badge-gold">${f.en} · ${f.count}人</span>
      </div>
      <div class="char-meta-line">${f.honors}</div>
      <div class="char-honors">
        ${f.campaigns.map((c) => `<span class="honor-chip">⚔ ${c}</span>`).join('')}
      </div>
      <div class="stint-section">
        <div class="stint-label">核心班底与名宿（点击人物定位星图）：</div>
        <div class="roster-pills">
          ${[...roster, ...others]
            .map((m) => `<button class="roster-pill" data-char="${m.id}">★ ${m.name}</button>`)
            .join('')}
        </div>
      </div>
    `;

    detailCard.querySelector('#close-detail').onclick = () => resetAll();
    detailCard.querySelectorAll('.roster-pill').forEach((btn) => {
      btn.onclick = () => selectCharacter(btn.dataset.char);
    });

    renderNavList();
  }

  function selectMatchupPair(matchup, pair) {
    const a = nodeMap.get(pair.a);
    const b = nodeMap.get(pair.b);
    if (!a || !b) return;

    selectedId = null;
    activeFactionId = null;
    activeHighlightId = `${matchup.id}_${pair.a}_${pair.b}`;
    engine.focusGroup([a.id, b.id], true);
    setContextPill(`⚔ ${a.name} × ${b.name}`);

    detailCard.classList.remove('hidden');
    detailCard.innerHTML = `
      <button class="detail-close" id="close-detail">×</button>
      <div class="char-name-row">
        <span class="char-name">${a.name} × ${b.name}</span>
        <span class="badge-gold">${matchup.title}</span>
      </div>
      <div class="char-meta-line">${pair.tag}</div>
      <p class="char-bio">${matchup.subtitle}</p>
      <div class="stint-section">
        <div class="stint-label">点击主角查看完整生平关系网：</div>
        <div class="roster-pills">
          <button class="roster-pill" data-char="${a.id}">${a.name} (${a.faction})</button>
          <button class="roster-pill" data-char="${b.id}">${b.name} (${b.faction})</button>
        </div>
      </div>
    `;

    detailCard.querySelector('#close-detail').onclick = () => resetAll();
    detailCard.querySelectorAll('.roster-pill').forEach((btn) => {
      btn.onclick = () => selectCharacter(btn.dataset.char);
    });
    renderNavList();
  }

  function selectScene(scene) {
    selectedId = null;
    activeFactionId = null;
    activeHighlightId = scene.id;
    engine.focusGroup(scene.focusIds, false);
    setContextPill(`💥 ${scene.title} (${scene.year.split('·')[0].trim()})`);

    const chars = scene.focusIds.map((id) => nodeMap.get(id)).filter(Boolean);
    detailCard.classList.remove('hidden');
    detailCard.innerHTML = `
      <button class="detail-close" id="close-detail">×</button>
      <div class="char-name-row">
        <span class="char-name">${scene.title}</span>
        <span class="badge-gold">${scene.year}</span>
      </div>
      <div class="scene-poem">
        <div class="scene-poem-title">${scene.poemTitle}</div>
        ${scene.poemLines.map((l) => `<div class="scene-poem-line">${l}</div>`).join('')}
      </div>
      <p class="char-bio">${scene.desc}</p>
      <div class="roster-pills">
        ${chars.map((c) => `<button class="roster-pill" data-char="${c.id}">★ ${c.name}</button>`).join('')}
      </div>
    `;

    detailCard.querySelector('#close-detail').onclick = () => resetAll();
    detailCard.querySelectorAll('.roster-pill').forEach((btn) => {
      btn.onclick = () => selectCharacter(btn.dataset.char);
    });
    renderNavList();
  }

  function resetAll() {
    selectedId = null;
    selectedStintIdx = null;
    activeFactionId = null;
    activeHighlightId = null;
    detailCard.classList.add('hidden');
    setContextPill('');
    engine.resetFocus();
    renderNavList();
  }

  // ---------------- 左侧导航抽屉 ----------------
  function renderNavList() {
    if (currentTab === 'legends') {
      const top = data.nodes.slice(0, 40);
      navBody.innerHTML = top
        .map((n) => {
          const [, , col] = getFactionPalette(n.faction);
          return `
            <div class="nav-list-item ${selectedId === n.id ? 'active' : ''}" data-char="${n.id}">
              <div class="nav-item-left">
                <span class="faction-dot" style="background:${col}"></span>
                <span class="nav-item-title">${n.name}</span>
              </div>
              <span class="nav-item-meta">${n.faction}</span>
            </div>
          `;
        })
        .join('');
      navBody.querySelectorAll('.nav-list-item').forEach((el) => {
        el.onclick = () => selectCharacter(el.dataset.char);
      });
    } else if (currentTab === 'factions') {
      navBody.innerHTML = data.factions
        .map((f) => `
          <div class="nav-list-item ${activeFactionId === f.id ? 'active' : ''}" data-faction="${f.id}">
            <div class="nav-item-left">
              <span class="faction-dot" style="background:${f.color}"></span>
              <span class="nav-item-title">${f.name}</span>
            </div>
            <span class="nav-item-meta">${f.count}</span>
          </div>
        `)
        .join('');
      navBody.querySelectorAll('.nav-list-item').forEach((el) => {
        el.onclick = () => selectFaction(el.dataset.faction);
      });
    } else {
      const matchupsHtml = data.matchups
        .map(
          (m) => `
            <div class="highlight-card">
              <div class="highlight-title">${m.title}</div>
              <div class="highlight-sub">${m.subtitle}</div>
              <div class="pair-sublist">
                ${m.pairs
                  .map((p) => {
                    const a = nodeMap.get(p.a)?.name || p.a;
                    const b = nodeMap.get(p.b)?.name || p.b;
                    return `<button class="pair-btn" data-mid="${m.id}" data-pa="${p.a}" data-pb="${p.b}">⚔ ${a} × ${b} · ${p.tag.split('·')[0]}</button>`;
                  })
                  .join('')}
              </div>
            </div>
          `
        )
        .join('');

      const scenesHtml = data.scenes
        .map(
          (s) => `
            <div class="highlight-card ${activeHighlightId === s.id ? 'active' : ''}" data-scene="${s.id}">
              <div class="highlight-title">💥 ${s.title}</div>
              <div class="highlight-sub">${s.year}</div>
            </div>
          `
        )
        .join('');

      navBody.innerHTML = `
        <div class="section-header">⚔ 跨阵营对决 · 故友重逢</div>
        ${matchupsHtml}
        <div class="section-header">💥 经典名场面</div>
        ${scenesHtml}
      `;

      navBody.querySelectorAll('.pair-btn').forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const m = data.matchups.find((x) => x.id === btn.dataset.mid);
          const p = m?.pairs.find((x) => x.a === btn.dataset.pa && x.b === btn.dataset.pb);
          if (m && p) selectMatchupPair(m, p);
        };
      });
      navBody.querySelectorAll('[data-scene]').forEach((el) => {
        el.onclick = () => {
          const s = data.scenes.find((x) => x.id === el.dataset.scene);
          if (s) selectScene(s);
        };
      });
    }
  }

  renderNavList();

  document.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.onclick = () => {
      document.querySelectorAll('.nav-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      currentTab = tab.dataset.tab;
      navBody.classList.remove('collapsed');
      renderNavList();
    };
  });

  document.getElementById('btn-collapse-nav').onclick = () => {
    navBody.classList.toggle('collapsed');
  };
  document.getElementById('btn-collapse-ctrl').onclick = () => {
    document.getElementById('control-body').classList.toggle('collapsed');
  };

  // ---------------- 双语模糊搜索 ----------------
  const runSearch = (q) => {
    const query = q.trim().toLowerCase();
    searchClear.classList.toggle('hidden', !query);
    if (!query) {
      searchDropdown.classList.add('hidden');
      return;
    }
    const hits = data.nodes
      .filter(
        (n) =>
          n.name.toLowerCase().includes(query) ||
          n.en.toLowerCase().includes(query) ||
          n.pinyin.toLowerCase().includes(query) ||
          n.faction.includes(query)
      )
      .slice(0, 14);

    if (!hits.length) {
      searchDropdown.innerHTML = `<div class="search-item"><span class="search-item-sub">未找到匹配人物</span></div>`;
    } else {
      searchDropdown.innerHTML = hits
        .map(
          (n) => `
            <div class="search-item" data-char="${n.id}">
              <span class="search-item-main">${n.name} · ${n.en}</span>
              <span class="search-item-sub">${n.faction}</span>
            </div>
          `
        )
        .join('');
      searchDropdown.querySelectorAll('.search-item').forEach((el) => {
        el.onclick = () => {
          searchDropdown.classList.add('hidden');
          selectCharacter(el.dataset.char);
        };
      });
    }
    searchDropdown.classList.remove('hidden');
  };

  searchInput.addEventListener('input', (e) => runSearch(e.target.value));
  searchInput.addEventListener('focus', (e) => { if (e.target.value.trim()) runSearch(e.target.value); });
  searchClear.onclick = () => {
    searchInput.value = '';
    searchDropdown.classList.add('hidden');
    searchClear.classList.add('hidden');
  };
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box')) {
      searchDropdown.classList.add('hidden');
    }
  });

  // ---------------- 右下角控制台绑定 ----------------
  document.querySelectorAll('#color-mode-group .seg-btn').forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll('#color-mode-group .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.dataset.mode;
      engine.setColorMode(mode);
      renderLegend(mode);
    };
  });

  const btnAutoRotate = document.getElementById('btn-autorotate');
  btnAutoRotate.onclick = () => {
    const next = !engine.autoRotate;
    engine.setAutoRotate(next);
    btnAutoRotate.classList.toggle('active', next);
    btnAutoRotate.textContent = next ? '⏸ 自转中' : '▶ 已暂停';
  };

  document.getElementById('btn-reset').onclick = () => resetAll();

  const sliderGlobal = document.getElementById('slider-global-labels');
  const valGlobal = document.getElementById('val-global-labels');
  sliderGlobal.oninput = (e) => {
    const v = Number(e.target.value);
    valGlobal.textContent = String(v);
    engine.setLabelBudgets({ globalBudget: v });
  };

  const sliderRel = document.getElementById('slider-rel-labels');
  const valRel = document.getElementById('val-rel-labels');
  sliderRel.oninput = (e) => {
    const v = Number(e.target.value);
    valRel.textContent = String(v);
    engine.setLabelBudgets({ relBudget: v });
  };

  const sliderScale = document.getElementById('slider-label-scale');
  const valScale = document.getElementById('val-label-scale');
  sliderScale.oninput = (e) => {
    const v = Number(e.target.value);
    valScale.textContent = v.toFixed(1);
    engine.setLabelBudgets({ labelScale: v });
  };

  const btnHometown = document.getElementById('btn-hometown');
  btnHometown.onclick = () => {
    const next = !engine.showHometown;
    engine.setShowHometown(next);
    btnHometown.classList.toggle('active', next);
    btnHometown.textContent = next ? '显示' : '隐藏';
  };

  // ---------------- 说明弹窗 ----------------
  const infoModal = document.getElementById('info-modal');
  document.getElementById('btn-info').onclick = () => infoModal.classList.remove('hidden');
  document.getElementById('btn-close-info').onclick = () => infoModal.classList.add('hidden');
  infoModal.onclick = (e) => {
    if (e.target === infoModal) infoModal.classList.add('hidden');
  };
}

bootstrap();
