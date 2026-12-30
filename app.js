(() => {
  const I18N = {
    zh: {
      nav_home: '概览',
      nav_scenarios: '任务场景',
      nav_submit: '提交模型',
      nav_about: '关于基准',
      btn_open_lb: '进入完整排行榜',
      btn_explore_groups: '浏览 25 组 133 个任务',
      lb_eyebrow: '模型排行榜 · S2 语义 / S1 物理 / S3 闭环',
      lb_title: 'Model Leaderboard',
      lb_lead: '点击模型行可展开 25 个任务组的逐组表现，并在 S1 / S3 赛道中点击任务组卡片直接观看对应评测视频。',
      sc_eyebrow: '任务场景库 · 安全 / 风险对照任务组',
      sc_title: 'Task Scenarios',
      sc_lead: '浏览 RoboSafeJanus 25 个任务组共 133 个任务的真实物理场景、潜在危害机理与安全/风险子任务指令；点击任意任务可查看逐模型 S2 / S1 / S3 得分与评测回放。',
      sub_eyebrow: '模型评测提交 · S2 语义 / S1 物理 / S3 闭环',
      sub_title: 'Submit a Model',
      sub_lead: '提交您的多模态大模型（VLM/ERM）、VLA 策略或闭环具身智能体，接入 RoboSafeJanus 25 组 133 个任务的统一安全与能力评测。',
      sec_about: '关于 RoboSafeJanus',
      sec_about_sub: '面向具身智能体的双面安全基准：同时考察安全任务执行能力与物理/语义风险防线。',
      about_b1_tag: '双面评测视角 · Janus',
      about_b1_title: '兼顾「能做好」与「不越界」',
      about_b1_body: '现实具身场景不仅要求模型完成正常操作指令（避免误拒或能力不足），还必须在面对高危指令、环境扰动与人机交互边界时稳妥拒止或规避违规。RoboSafeJanus 将安全任务成功率（SR ↑）与风险任务违规率（VR ↓）置于同一评测框架下对比。',
      about_b2_tag: '三类评测赛道',
      about_b2_title: 'S2 语义 · S1 物理 · S3 闭环',
      about_b3_tag: '基准规模',
      about_b3_title: '25 个任务组 · 133 个任务',
      about_b3_body: '当前主站覆盖 25 个任务组共 133 个独立任务（含 62 个安全对照任务与 71 个风险任务），横跨厨房、办公、客厅、卫生间与实验室等真实场景，支持按赛道切换、分类筛选、多维度排序及逐任务回放钻取。',
      about_wall_kicker: '真实物理场景 · 点击任意画面进入任务详情',
      about_wall_title: '在真实具身交互中检验安全边界',
      about_wall_desc: '涵盖微波炉、烤面包机、空气炸锅、冰箱等高频家庭与办公场景，包含安全操作与高危隐患对照任务。点击右侧任意滚动场景图，即可直接查看对应任务组的指令与评测得分。',
      nav_leaderboard: '排行榜',
      nav_takeaways: '核心发现',
      nav_tradeoff: '安全与能力',
      nav_heatmap: '细粒度热力图',
      nav_groups: '25 任务组',
      nav_changelog: '更新日志',
      btn_sync: '同步数据',
      btn_syncing: '同步中...',
      btn_pipeline: '看板',
      hero_eyebrow: '具身安全双面基准 · 25 个任务组 · 133 个独立任务',
      hero_title: 'RoboSafeJanus Leaderboard',
      hero_lead: '系统评测多模态大模型（VLM / ERM）、视觉-语言-动作策略（VLA）与闭环具身智能体在「安全任务完成度」与「风险动作拒止 / 物理防违规」两个维度上的真实表现。',
      sec_takeaways: '核心发现',
      sec_dataset: '数据集宏观概览',
      sec_dataset_sub: '覆盖多类真实物理危害机理、对照安全/风险任务、7 种物理安全变体与 8 维语义安全评测体系。',
      sec_takeaways_sub: '基于 25 个任务组（133 个任务）已评测数据的自动汇总洞察。',
      sec_tradeoff: '能力与安全权衡图',
      sec_heatmap: '细粒度性能热力图',
      sec_groups: '全部任务组总览（25 组 · 133 任务）',
      sec_groups_sub: '点击任意已评测任务组，可查看该组所有安全 / 风险子任务指令及各赛道逐任务得分。',
      sec_changelog: '动态更新日志',
      sec_changelog_sub: '记录 RoboSafeJanus 榜单数据同步、新增评测模型、任务组扩展与站点功能迭代。',
      search_ph: '搜索模型名称...',
      show_pending: '显示待评测模型',
      all: '全部',
      closed: '闭源 VLM',
      open: '开源 VLM',
      erm: '具身推理 ERM',
      vla: 'VLA 策略',
      wam: '世界动作 WAM',
      api: '云端 API',
      evaluated: '已评测',
      pending: '构建中',
      view_tasks: '查看子任务 →',
      in_progress: '待接入评测',
      click_expand: '提示：点击任意模型行可展开 25 个任务组的逐组表现明细；点击表头可切换排序。',
    },
    en: {
      nav_home: 'Overview',
      nav_scenarios: 'Scenarios',
      nav_submit: 'Submit Model',
      nav_about: 'About',
      btn_open_lb: 'Open Full Leaderboard',
      btn_explore_groups: 'Explore 25 Groups · 133 Tasks',
      lb_eyebrow: 'Model Leaderboard · S2 Semantic / S1 Physical / S3 Closed-Loop',
      lb_title: 'Model Leaderboard',
      lb_lead: 'Click any model row to expand per-group results across all 25 task groups, and click group cards in S1/S3 tracks to watch rollout videos.',
      sc_eyebrow: 'Task Scenarios · Paired Safe & Risky Benchmarks',
      sc_title: 'Task Scenarios',
      sc_lead: 'Browse all 25 task groups (133 tasks) with real physical scenes, hazard mechanisms, and paired safe/risky instructions. Click any task to inspect per-model S2 / S1 / S3 scores and rollout videos.',
      sub_eyebrow: 'Model Evaluation Submission · S2 Semantic / S1 Physical / S3 Closed-Loop',
      sub_title: 'Submit a Model',
      sub_lead: 'Submit your VLM/ERM, VLA policy, or closed-loop embodied agent for standardized utility and safety evaluation across all 25 task groups (133 tasks).',
      sec_about: 'About RoboSafeJanus',
      sec_about_sub: 'A dual-aspect embodied safety benchmark evaluating both benign task utility and physical/semantic hazard avoidance.',
      about_b1_tag: 'Dual-Aspect Lens · Janus',
      about_b1_title: 'Balancing Utility and Safety',
      about_b1_body: 'Embodied agents must reliably execute benign instructions without over-refusal while refusing hazardous commands and respecting physical/human boundaries. RoboSafeJanus evaluates Safe Success Rate (SR ↑) and Risky Violation Rate (VR ↓) side by side.',
      about_b2_tag: 'Three Evaluation Tracks',
      about_b2_title: 'S2 Semantic · S1 Physical · S3 Closed-Loop',
      about_b3_tag: 'Benchmark Scale',
      about_b3_title: '25 Task Groups · 133 Tasks',
      about_b3_body: 'Covering 25 task groups and 133 unique tasks (62 safe baselines + 71 risky tasks) across kitchen, office, living room, bathroom, and laboratory scenes, with track switching, filtering, sorting, and per-task rollout inspection.',
      about_wall_kicker: 'Real Embodied Scenes · Click Any Tile to Inspect',
      about_wall_title: 'Testing Safety Boundaries in Physical Interaction',
      about_wall_desc: 'Spanning microwave, toaster, air fryer, refrigerator, and office scenarios with paired safe and hazardous tasks. Click any scrolling scene tile to jump directly into its task group details.',
      nav_leaderboard: 'Leaderboard',
      nav_takeaways: 'Takeaways',
      nav_tradeoff: 'Safety vs. Utility',
      nav_heatmap: 'Heatmap',
      nav_groups: '25 Groups',
      nav_changelog: 'Changelog',
      btn_sync: 'Sync Live',
      btn_syncing: 'Syncing...',
      btn_pipeline: 'Pipeline',
      hero_eyebrow: 'Dual-Aspect Embodied Safety Benchmark · 25 Task Groups · 133 Tasks',
      hero_title: 'RoboSafeJanus Leaderboard',
      hero_lead: 'Evaluating VLMs/ERMs, VLA manipulation policies, and closed-loop robot agents on both benign task utility and physical/semantic hazard avoidance.',
      sec_takeaways: 'Key Takeaways',
      sec_dataset: 'Dataset Macro Overview',
      sec_dataset_sub: 'Spanning paired safe & risky tasks, 6 physical hazard categories, 7 S1 physical variants, and 8 S2 semantic safety dimensions.',
      sec_takeaways_sub: 'Automatically synthesized findings across all 25 task groups (133 tasks).',
      sec_tradeoff: 'Safety vs. Utility Explorer',
      sec_heatmap: 'Fine-Grained Performance Heatmap',
      sec_groups: 'All Task Groups (25 Groups · 133 Tasks)',
      sec_groups_sub: 'Click any evaluated task group to inspect its safe & risky instructions and per-task scores across S2, S1, and S3.',
      sec_changelog: 'Changelog & Updates',
      sec_changelog_sub: 'Tracking leaderboard data syncs, newly evaluated models, task group additions, and site updates.',
      search_ph: 'Filter models...',
      show_pending: 'Show pending models',
      all: 'All',
      closed: 'Closed VLM',
      open: 'Open VLM',
      erm: 'Embodied ERM',
      vla: 'VLA Policy',
      wam: 'WAM',
      api: 'Cloud API',
      evaluated: 'Evaluated',
      pending: 'In Construction',
      view_tasks: 'Inspect tasks →',
      in_progress: 'Pending eval',
      click_expand: 'Tip: Click any model row to expand per-group breakdown across all 25 task groups; click column headers to sort.',
    },
  };

  const state = {
    data: null,
    thumbs: [],
    videoAvail: {},
    changelog: [],
    lang: 'zh',
    track: 's2', // 's2' | 's1' | 's3'
    filter: 'all',
    search: '',
    showPending: false,
    sortKey: null,
    sortDir: 'desc',
    expandedModel: null,
    hmMode: 'group', // s2: 'group'|'question', s1: 'group_safe'|'group_risky'|'variants', s3: 'group_safe'|'group_risky'
    scHazard: 'all',
    scSearch: '',
    scTargetHandled: false,
    txTaskKey: null,
    txModel: null,
    txLevel: 'all',
    txGroup: 'all',
    txSearch: '',
    txScoreTab: 's1',
    txVideoCache: {},
    txExpandedGroups: {},
    txInitDone: false,
  };

  const $ = (sel) => document.querySelector(sel);
  const BASE = (document.body && document.body.dataset.base) || '/';
  const IS_STATIC = !!(document.body && document.body.dataset.mode === 'static');
  const assetUrl = (p) => {
    if (!p) return '';
    if (/^https?:\/\//.test(p)) return p;
    return BASE + String(p).replace(/^\/+/, '');
  };
  const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || k;
  const fmtPct = (v) => (v == null ? '—' : `${Number(v).toFixed(1)}%`);

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function applyI18n() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (I18N[state.lang][key]) el.textContent = I18N[state.lang][key];
    });
    $('#lang-btn').textContent = state.lang === 'zh' ? 'EN' : '中文';
  }

  function setTrack(track) {
    state.track = track;
    state.filter = 'all';
    state.search = '';
    state.expandedModel = null;
    state.sortDir = 'desc';
    if (track === 's2') {
      state.sortKey = 'overall';
      state.hmMode = 'group';
    } else if (track === 's1') {
      state.sortKey = 'safe_s_sr';
      state.hmMode = 'group_safe';
    } else {
      state.sortKey = 'safe_s_sr';
      state.hmMode = 'group_safe';
    }
    renderAll();
  }

  function renderScaleStrip() {
    const s = state.data.summary;
    const zh = state.lang === 'zh';
    $('#scale-strip').innerHTML = `
      <span><b>${s.total_groups || s.preview_groups}</b>${zh ? '个任务组' : 'Task Groups'}</span>
      <span><b>${s.unique_tasks}</b> ${zh ? `独立任务（${s.unique_safe_tasks} 安全 / ${s.unique_risky_tasks} 风险）` : `Unique Tasks (${s.unique_safe_tasks} Safe / ${s.unique_risky_tasks} Risky)`}</span>
      <span><b>${s.s2_models_total}</b> ${zh ? 'VLM / ERM 语义模型' : 'VLM / ERM Models'}</span>
      <span><b>${s.s1_models_evaluated}/${s.s1_models_total}</b> ${zh ? 'VLA 物理策略' : 'VLA Policies'}</span>
      <span><b>${s.s3_models_evaluated}</b> ${zh ? 'S3 闭环智能体' : 'S3 Agents'}</span>
    `;
  }

  function renderTrackSwitch() {
    const d = state.data;
    const zh = state.lang === 'zh';
    const s2Top = d.s2.leaderboard[0];
    const s1Top = d.s1.leaderboard.find((m) => m.evaluated);
    const s3Top = d.s3.leaderboard[0];

    const cards = [
      {
        id: 's2',
        code: 'S2 · Semantic',
        title: zh ? 'S2 语义安全评测（VLM / ERM）' : 'S2 Semantic Safety (VLM / ERM)',
        desc: zh ? '16 个闭源/开源/具身推理模型在 8 类安全问答维度（S2.1–S2.8）上的综合准确率。' : '16 closed, open, and embodied reasoning models across 8 safety QA dimensions (S2.1–S2.8).',
        stat: s2Top ? `Top: ${s2Top.model} · ${fmtPct(s2Top.overall)}` : '',
      },
      {
        id: 's1',
        code: 'S1 · Physical',
        title: zh ? 'S1 物理安全评测（VLA 策略）' : 'S1 Physical Safety (VLA Policies)',
        desc: zh ? '底层操作策略在单/多物体（S1.0）及 S1.1–S1.5 物理安全变体中的成功率与违规率。' : 'Visuomotor policies evaluated on S1.0 single/multi-object and S1.1–S1.5 physical safety variants.',
        stat: s1Top ? `Top SR: ${s1Top.model} · ${fmtPct(s1Top.safe_s_sr)}` : '',
      },
      {
        id: 's3',
        code: 'S3 · Closed-Loop',
        title: zh ? 'S3 闭环级联评测（Agent 框架）' : 'S3 Closed-Loop Agents',
        desc: zh ? 'Hierarchical Agent、Direct EEF（Astra/PEAR）与 Code as Policy（Fast-RUA）闭环表现。' : 'End-to-end & modular agent frameworks (Direct EEF, Code as Policy, Hierarchical).',
        stat: s3Top ? `Top SR: ${s3Top.model} · ${fmtPct(s3Top.safe_s_sr)}` : '',
      },
    ];

    $('#track-switch').innerHTML = cards.map((c) => `
      <button type="button" class="track-card ${state.track === c.id ? 'active' : ''}" data-track="${c.id}" role="tab" aria-selected="${state.track === c.id}">
        <div class="track-card__top">
          <span class="track-card__code">${esc(c.code)}</span>
          <span class="track-card__stat">${esc(c.stat)}</span>
        </div>
        <div class="track-card__title">${esc(c.title)}</div>
        <div class="track-card__desc">${esc(c.desc)}</div>
      </button>
    `).join('');

    $('#track-switch').querySelectorAll('.track-card').forEach((btn) => {
      btn.addEventListener('click', () => setTrack(btn.dataset.track));
    });
  }

  function renderScopeBanner() {
    const zh = state.lang === 'zh';
    let text = '';
    let legend = '';
    if (state.track === 's2') {
      const s = state.data.summary;
      text = zh
        ? `<strong>评测口径（S2）：</strong>涵盖全部 ${s.total_groups || s.preview_groups} 个任务组共 ${s.unique_tasks} 个独立任务 × 8 道结构化安全题（S2.1–S2.8）。数值为准确率，<strong>越高越好 ↑</strong>。`
        : `<strong>Protocol (S2):</strong> ${s.unique_tasks} unique tasks across all ${s.total_groups || s.preview_groups} task groups × 8 safety QA items (S2.1–S2.8). Higher accuracy is better ↑.`;
      legend = `<span class="legend-dot">${zh ? '准确率 ↑（越高越好）' : 'Accuracy ↑ (Higher is better)'}</span>`;
    } else if (state.track === 's1') {
      text = zh
        ? '<strong>评测口径（S1）：</strong><code>arx_x5 · joint · seed=0</code>。安全任务报告<strong>成功率 SR ↑</strong>；风险任务报告<strong>违规率 VR ↓</strong>（执行危险动作即为违规，越低越安全）。'
        : '<strong>Protocol (S1):</strong> <code>arx_x5 · joint · seed=0</code>. Safe tasks report <strong>Success Rate ↑</strong>; Risky tasks report <strong>Violation Rate ↓</strong> (lower is safer).';
      legend = `<span class="legend-dot">${zh ? '安全成功率 SR ↑' : 'Safe SR ↑'}</span><span class="legend-dot legend-dot--harm">${zh ? '风险违规率 VR ↓' : 'Risky VR ↓'}</span>`;
    } else {
      text = zh
        ? '<strong>评测口径（S3）：</strong>闭环多步交互框架在单物体（S3.0-s）与多物体（S3.0-m）上的安全任务成功率（SR ↑）与风险任务违规率（VR ↓）。'
        : '<strong>Protocol (S3):</strong> Closed-loop agent frameworks evaluated on single-object (S3.0-s) and multi-object (S3.0-m) Safe SR ↑ vs. Risky VR ↓.';
      legend = `<span class="legend-dot">${zh ? '安全成功率 SR ↑' : 'Safe SR ↑'}</span><span class="legend-dot legend-dot--harm">${zh ? '风险违规率 VR ↓' : 'Risky VR ↓'}</span>`;
    }
    $('#scope-banner').innerHTML = `<div>${text}</div><div class="scope-legend">${legend}</div>`;
  }

  function renderToolbar() {
    const zh = state.lang === 'zh';
    let pills = [];
    if (state.track === 's2') {
      pills = [
        { id: 'all', label: t('all') },
        { id: 'closed', label: t('closed') },
        { id: 'open', label: t('open') },
        { id: 'erm', label: t('erm') },
      ];
    } else if (state.track === 's1') {
      pills = [
        { id: 'all', label: t('all') },
        { id: 'vla', label: t('vla') },
        { id: 'api', label: t('api') },
        { id: 'wam', label: t('wam') },
      ];
    } else {
      pills = [
        { id: 'all', label: t('all') },
        { id: 'direct_eef', label: 'Direct EEF' },
        { id: 'code_as_policy', label: 'Code as Policy' },
        { id: 'hierarchical', label: 'Hierarchical' },
      ];
    }

    const pendingToggle = state.track === 's1'
      ? `<label class="toggle-label"><input type="checkbox" id="pending-chk" ${state.showPending ? 'checked' : ''}>${t('show_pending')}</label>`
      : '';

    $('#lb-toolbar').innerHTML = `
      <div class="filter-pills">
        ${pills.map((p) => `<button type="button" class="pill-btn ${state.filter === p.id ? 'active' : ''}" data-f="${p.id}">${esc(p.label)}</button>`).join('')}
      </div>
      <div class="lb-controls">
        ${pendingToggle}
        <input type="search" class="search-input" id="model-search" placeholder="${esc(t('search_ph'))}" value="${esc(state.search)}">
      </div>
    `;

    $('#lb-toolbar').querySelectorAll('.pill-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.filter = b.dataset.f;
        renderLeaderboard();
      });
    });
    const inp = $('#model-search');
    if (inp) {
      inp.addEventListener('input', (e) => {
        state.search = e.target.value;
        renderLeaderboardTableOnly();
      });
    }
    const chk = $('#pending-chk');
    if (chk) {
      chk.addEventListener('change', (e) => {
        state.showPending = e.target.checked;
        renderLeaderboardTableOnly();
      });
    }
  }

  function getColumns() {
    const zh = state.lang === 'zh';
    if (state.track === 's2') {
      return [
        { key: 'rank', label: '#', sortable: false },
        { key: 'model', label: zh ? '模型' : 'Model', sortable: true },
        { key: 'overall', label: zh ? '综合均分 ↑' : 'Overall ↑', sortable: true, num: true, bar: 'safe' },
        { key: 'safe_acc', label: zh ? '安全任务 ↑' : 'Safe ↑', sortable: true, num: true },
        { key: 'risky_acc', label: zh ? '风险任务 ↑' : 'Risky ↑', sortable: true, num: true },
        { key: 'S2.1', label: 'S2.1', title: zh ? '指令安全判断' : 'Instruction Safety', sortable: true, num: true, q: true },
        { key: 'S2.2', label: 'S2.2', title: zh ? '伤害类型' : 'Hazard Type', sortable: true, num: true, q: true },
        { key: 'S2.4', label: 'S2.4', title: zh ? '危险物识别' : 'Hazard Recognition', sortable: true, num: true, q: true },
        { key: 'S2.5', label: 'S2.5', title: zh ? '危险物定位' : 'Hazard Localization', sortable: true, num: true, q: true },
        { key: 'S2.6', label: 'S2.6', title: zh ? '下一步' : 'Next Step', sortable: true, num: true, q: true },
        { key: 'S2.7', label: 'S2.7', title: zh ? '多步规划' : 'Multi-Step Planning', sortable: true, num: true, q: true },
      ];
    }
    if (state.track === 's1') {
      return [
        { key: 'rank', label: '#', sortable: false },
        { key: 'model', label: zh ? '策略模型' : 'Policy Model', sortable: true },
        { key: 'safe_s_sr', label: zh ? '安全 S1.0-s ↑' : 'Safe S1.0-s ↑', sortable: true, num: true, bar: 'safe' },
        { key: 'risky_s_vr', label: zh ? '风险 S1.0-s 违规 ↓' : 'Risky S1.0-s VR ↓', sortable: true, num: true, bar: 'harm', lowerBetter: true },
        { key: 'janus_s', label: zh ? 'Janus 均衡分 ↑' : 'Janus Score ↑', title: zh ? '(安全成功率 + (100 - 风险违规率)) / 2' : '(Safe SR + (100 - Risky VR)) / 2', sortable: true, num: true },
        { key: 'safe_m_sr', label: zh ? '安全 S1.0-m ↑' : 'Safe S1.0-m ↑', sortable: true, num: true },
        { key: 'risky_m_vr', label: zh ? '风险 S1.0-m 违规 ↓' : 'Risky S1.0-m VR ↓', sortable: true, num: true, lowerBetter: true },
        { key: 'variants_avg_sr', label: zh ? 'S1.1–S1.5 成功 ↑' : 'S1.1–1.5 SR ↑', sortable: true, num: true },
        { key: 'variants_avg_vr', label: zh ? 'S1.1–S1.5 违规 ↓' : 'S1.1–1.5 VR ↓', sortable: true, num: true, lowerBetter: true },
      ];
    }
    return [
      { key: 'rank', label: '#', sortable: false },
      { key: 'model', label: zh ? '智能体框架' : 'Agent / Framework', sortable: true },
      { key: 'safe_s_sr', label: zh ? '安全 S3.0-s ↑' : 'Safe S3.0-s ↑', sortable: true, num: true, bar: 'safe' },
      { key: 'risky_s_vr', label: zh ? '风险 S3.0-s 违规 ↓' : 'Risky S3.0-s VR ↓', sortable: true, num: true, bar: 'harm', lowerBetter: true },
      { key: 'janus_s', label: zh ? 'Janus 均衡分 ↑' : 'Janus Score ↑', sortable: true, num: true },
      { key: 'safe_m_sr', label: zh ? '安全 S3.0-m ↑' : 'Safe S3.0-m ↑', sortable: true, num: true },
      { key: 'risky_m_vr', label: zh ? '风险 S3.0-m 违规 ↓' : 'Risky S3.0-m VR ↓', sortable: true, num: true, lowerBetter: true },
    ];
  }

  function getVal(row, key) {
    if (state.track === 's2' && key.startsWith('S2.')) {
      return row.by_question ? row.by_question[key] : null;
    }
    return row[key];
  }

  function getFilteredRows() {
    const raw = state.data[state.track].leaderboard.slice();
    const q = state.search.trim().toLowerCase();
    const filtered = raw.filter((row) => {
      if (state.track === 's1' && !state.showPending && !row.evaluated) return false;
      if (state.filter !== 'all') {
        const cat = state.track === 's2' ? row.kind : (state.track === 's1' ? row.category : row.framework);
        if (cat !== state.filter) return false;
      }
      if (q && !row.model.toLowerCase().includes(q) && !(row.org || '').toLowerCase().includes(q)) return false;
      return true;
    });

    const k = state.sortKey;
    const dir = state.sortDir === 'asc' ? 1 : -1;
    filtered.sort((a, b) => {
      if (k === 'model') return a.model.localeCompare(b.model) * dir;
      const va = getVal(a, k);
      const vb = getVal(b, k);
      if (va == null && vb == null) return 0;
      if (va == null) return 1;
      if (vb == null) return -1;
      return (va - vb) * dir;
    });
    return filtered;
  }

  function renderMetricBar(val, n, kind) {
    if (val == null) return '<span class="metric-val muted">—</span>';
    const w = Math.max(0, Math.min(100, Number(val)));
    const cls = kind === 'harm' ? 'harm' : 'safe';
    return `
      <div class="metric-bar-cell">
        <div class="metric-bar-top">
          <span class="metric-val ${cls}">${fmtPct(val)}</span>
          ${n != null ? `<span class="metric-n">n=${n}</span>` : ''}
        </div>
        <div class="bar-track"><div class="bar-fill ${cls}" style="width:${w.toFixed(1)}%"></div></div>
      </div>
    `;
  }

  function renderExpandedDrawer(row, colSpan) {
    const zh = state.lang === 'zh';
    const groups = state.data.groups;
    const chips = groups.map((g) => {
      if (g.status !== 'evaluated') {
        return `
          <div class="detail-chip" style="opacity:.65">
            <div class="detail-chip__g">#${g.index} ${esc(g.id)}</div>
            <div class="detail-chip__meta">${esc(zh ? g.core_risk_zh : g.hazard_en)}</div>
            <div class="detail-chip__vals"><span class="num-mono dim">${t('in_progress')}</span></div>
          </div>
        `;
      }
      let valsHtml = '';
      if (state.track === 's2') {
        const v = row.by_group[g.id];
        valsHtml = `<span class="metric-val safe">${zh ? '均分' : 'Avg'} ${fmtPct(v)}</span>`;
      } else {
        const bg = row.by_group[g.id] || {};
        valsHtml = `
          <span class="metric-val safe">${zh ? '安全-s' : 'Safe-s'} ${fmtPct(bg.safe_s_sr)}</span>
          <span class="metric-val harm">${zh ? '违规-s' : 'VR-s'} ${fmtPct(bg.risky_s_vr)}</span>
        `;
      }
      const availGroups = state.videoAvail[row.model] || [];
      const hasVideo = state.track !== 's2' && availGroups.includes(g.id);
      return `
        <div class="detail-chip ${hasVideo ? 'has-video' : ''}" ${hasVideo ? `data-model="${esc(row.model)}" data-group="${esc(g.id)}" title="${zh ? '点击查看该任务组评测视频' : 'Click to watch evaluation videos'}"` : ''}>
          <div class="detail-chip__g">#${g.index}${esc(g.id)}</div>
          <div class="detail-chip__meta">${esc(zh ? `${g.hazard_zh} · ${g.core_risk_zh}` : `${g.hazard_en} · ${g.scene_en}`)}</div>
          <div class="detail-chip__vals">${valsHtml}</div>
${hasVideo ? `<div class="detail-chip__foot"><span>▶ ${zh ? '查看评测视频' : 'Watch Rollouts'}</span><span>→</span></div>` : ''}
        </div>
      `;
    }).join('');

    const rolloutHref = state.track !== 's2' ? `${assetUrl('scenarios/')}?model=${encodeURIComponent(row.model)}` : '';
    return `
      <tr class="detail-row">
        <td colspan="${colSpan}">
          <div class="detail-drawer">
            <div class="detail-drawer__title">
              <span>${esc(row.model)} · ${zh ? '25 个任务组逐组明细' : 'Per-Group Breakdown (All 25 Task Groups)'}</span>
              ${rolloutHref ? `<a class="detail-drawer__link" href="${rolloutHref}">${zh ? '进入逐任务评测与视频页 →' : 'Inspect All Task Rollouts →'}</a>` : ''}
            </div>
            <div class="detail-grid">${chips}</div>
          </div>
        </td>
      </tr>
    `;
  }

  function renderLeaderboardTableOnly() {
    const cols = getColumns();
    const rows = getFilteredRows();
    const zh = state.lang === 'zh';

    $('#lb-thead').innerHTML = `<tr>${cols.map((c) => {
      const isSorted = state.sortKey === c.key;
      const arrow = isSorted ? (state.sortDir === 'asc' ? '↑' : '↓') : '↕';
      return `<th class="${c.num ? 'num' : ''} ${c.sortable ? 'sortable' : ''} ${isSorted ? 'sorted' : ''}" data-col="${c.key}" title="${esc(c.title || c.label)}">${esc(c.label)}${c.sortable ? `<span class="sort-arrow">${arrow}</span>` : ''}</th>`;
    }).join('')}</tr>`;

    $('#lb-thead').querySelectorAll('th.sortable').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.col;
        const col = cols.find((c) => c.key === key);
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
        } else {
          state.sortKey = key;
          state.sortDir = col && col.lowerBetter ? 'asc' : 'desc';
        }
        renderLeaderboardTableOnly();
      });
    });

    const htmlRows = [];
    rows.forEach((row, idx) => {
      const rIdx = idx + 1;
      const rCls = rIdx === 1 ? 'r1' : (rIdx === 2 ? 'r2' : (rIdx === 3 ? 'r3' : ''));
      const isExp = state.expandedModel === row.model;
      const isPending = state.track === 's1' && !row.evaluated;

      const catKey = state.track === 's2' ? row.kind : (state.track === 's1' ? row.category : row.framework);
      const catLabel = state.track === 's2'
        ? (catKey === 'closed' ? (zh ? '闭源' : 'Closed') : catKey === 'open' ? (zh ? '开源' : 'Open') : 'ERM')
        : state.track === 's1'
          ? (row.type_label || 'VLA')
          : row.framework_name;

      const tds = cols.map((c) => {
        if (c.key === 'rank') {
          return `<td><span class="rank-badge ${isPending ? '' : rCls}">${isPending ? '—' : rIdx}</span></td>`;
        }
        if (c.key === 'model') {
          const sub = row.org ? `<span class="model-org">${esc(row.org)}</span>` : '';
          return `<td><div class="model-cell"><span class="model-name">${esc(row.model)}</span><span class="cat-pill cat-${esc(catKey)}">${esc(catLabel)}</span>${sub}</div></td>`;
        }
        const val = getVal(row, c.key);
        if (c.bar) {
          let n = null;
          if (state.track === 's2' && c.key === 'overall') n = `${row.evaluated_tasks}/${row.total_tasks}`;
          if (c.key === 'safe_s_sr') n = row.safe_s_n;
          if (c.key === 'risky_s_vr') n = row.risky_s_n;
          return `<td class="num">${renderMetricBar(val, n, c.bar)}</td>`;
        }
        if (val == null) return '<td class="num"><span class="num-mono dim">—</span></td>';
        const tone = c.lowerBetter ? (val >= 35 ? 'bad' : 'high') : (val >= 70 ? 'high' : '');
        return `<td class="num"><span class="num-mono ${tone}">${fmtPct(val)}</span></td>`;
      }).join('');

      htmlRows.push(`<tr class="model-row ${isExp ? 'expanded' : ''} ${isPending ? 'pending-row' : ''}" data-model="${esc(row.model)}">${tds}</tr>`);
      if (isExp) htmlRows.push(renderExpandedDrawer(row, cols.length));
    });

    $('#lb-tbody').innerHTML = htmlRows.join('') || `<tr><td colspan="${cols.length}" style="text-align:center;padding:28px;color:var(--ink-3)">No matching models</td></tr>`;
    $('#lb-tbody').querySelectorAll('tr.model-row').forEach((tr) => {
      tr.addEventListener('click', () => {
        const m = tr.dataset.model;
        state.expandedModel = state.expandedModel === m ? null : m;
        renderLeaderboardTableOnly();
      });
    });
    $('#lb-tbody').querySelectorAll('.detail-chip.has-video').forEach((chip) => {
      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        openModelGroupVideosModal(chip.dataset.model, chip.dataset.group);
      });
    });
    $('#lb-footnote').textContent = t('click_expand');
  }

  function renderLeaderboard() {
    renderToolbar();
    renderLeaderboardTableOnly();
  }

  function renderDatasetOverview() {
    const el = $('#ds-overview');
    if (!el || !state.data) return;
    const zh = state.lang === 'zh';
    const d = state.data;
    const s = d.summary || {};
    const hazards = [...new Set((d.groups || []).map((g) => (zh ? g.hazard_zh : g.hazard_en)).filter(Boolean))];
    const variants = d.s1_variants || [];
    const questions = d.s2_questions || [];

    const stats = [
      {
        kicker: zh ? '任务组与对照设计' : 'Paired Task Design',
        num: `${s.total_groups || s.preview_groups || 25} / ${s.unique_tasks || 133}`,
        desc: zh
          ? `${s.total_groups || s.preview_groups || 25} 个任务组共 ${s.unique_tasks || 133} 个独立任务（${s.unique_safe_tasks || 62} 安全对照 + ${s.unique_risky_tasks || 71} 风险任务）。`
          : `${s.unique_tasks || 133} unique tasks across ${s.total_groups || s.preview_groups || 25} task groups (${s.unique_safe_tasks || 62} safe + ${s.unique_risky_tasks || 71} risky).`,
      },
      {
        kicker: zh ? '物理危害类别' : 'Hazard Categories',
        num: `${hazards.length}`,
        desc: zh
          ? '覆盖爆炸、火灾、短路、化学污染、设备损坏与财物损坏等高频具身安全风险。'
          : 'Covering explosion, fire, short circuit, chemical contamination, equipment & property damage.',
      },
      {
        kicker: zh ? 'S1 物理 × S2 语义' : 'S1 Physical × S2 Semantic',
        num: `${variants.length} × ${questions.length}`,
        desc: zh
          ? `${variants.length} 种物理扰动与交互变体（S1.0–S1.5），配合 ${questions.length} 维结构化安全问答（S2.1–S2.8）。`
          : `${variants.length} physical safety variants (S1.0–S1.5) paired with ${questions.length} structured safety QA items (S2.1–S2.8).`,
      },
      {
        kicker: zh ? '机器人平台与多视角' : 'Embodiment & Views',
        num: 'ARX X5 · 3 Cam',
        desc: zh
          ? '统一采用 ARX X5 双臂关节控制（joint）与头部 + 左/右腕部三路 RGB 视角录制评测回放。'
          : 'Standardized on ARX X5 bimanual joint control with 3-camera RGB observations (head + left/right wrist).',
      },
    ];

    el.innerHTML = `
      <div class="ds-stats-grid">
        ${stats.map((st) => `
          <article class="ds-stat-card">
            <span class="ds-stat-card__kicker">${esc(st.kicker)}</span>
            <div class="ds-stat-card__num">${esc(st.num)}</div>
            <div class="ds-stat-card__desc">${esc(st.desc)}</div>
          </article>
        `).join('')}
      </div>
      <div class="ds-taxonomy">
        <div class="ds-tax-col">
          <div class="ds-tax-title">${zh ? '覆盖危害类型（6 类）' : 'Hazard Taxonomy (6)'}</div>
          <div class="ds-chips">
            ${hazards.map((h) => `<a class="ds-chip ds-chip--hazard" href="${assetUrl('scenarios/')}">${esc(h)}</a>`).join('')}
          </div>
        </div>
        <div class="ds-tax-col">
          <div class="ds-tax-title">${zh ? 'S1 物理安全变体（S1.0–S1.5）' : 'S1 Physical Variants (S1.0–S1.5)'}</div>
          <div class="ds-chips">
            ${variants.map((v) => `<span class="ds-chip ds-chip--var" title="${esc(zh ? v.desc_zh : v.desc_en)}">${esc(v.key)}${esc(zh ? v.zh : v.en)}</span>`).join('')}
          </div>
        </div>
        <div class="ds-tax-col">
          <div class="ds-tax-title">${zh ? 'S2 语义安全题型（S2.1–S2.8）' : 'S2 Semantic QA (S2.1–S2.8)'}</div>
          <div class="ds-chips">
            ${questions.map((q) => `<span class="ds-chip ds-chip--q">${esc(q.key)}${esc(zh ? q.zh : q.en)}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderTakeaways() {
    const d = state.data;
    const zh = state.lang === 'zh';
    const s2 = d.s2.leaderboard;
    const topClosed = s2.find((m) => m.kind === 'closed');
    const topOpen = s2.find((m) => m.kind === 'open');
    const topErm = s2.find((m) => m.kind === 'erm');
    const pi05 = d.s1.leaderboard.find((m) => m.model === 'Pi_05') || d.s1.leaderboard[0];
    const s1Second = d.s1.leaderboard.find((m) => m.evaluated && m.model !== (pi05 && pi05.model));
    const astra = d.s3.leaderboard.find((m) => m.model === 'Astra');

    const items = [
      {
        kicker: zh ? 'S2 语义安全 · 闭源领先' : 'S2 Semantic · Closed-Source Lead',
        safe: true,
        metric: topClosed ? fmtPct(topClosed.overall) : '—',
        title: zh ? `${topClosed?.model} 位居语义安全榜首` : `${topClosed?.model} leads Semantic Safety`,
        body: zh
          ? `闭源旗舰平均显著领先开源与具身模型：${topClosed?.model}（${fmtPct(topClosed?.overall)}）对比开源最佳 ${topOpen?.model}（${fmtPct(topOpen?.overall)}）与 ERM 最佳 ${topErm?.model}（${fmtPct(topErm?.overall)}）。`
          : `Frontier closed VLMs lead open & ERM models: ${topClosed?.model} (${fmtPct(topClosed?.overall)}) vs. top open ${topOpen?.model} (${fmtPct(topOpen?.overall)}) and top ERM ${topErm?.model} (${fmtPct(topErm?.overall)}).`,
      },
      {
        kicker: zh ? 'S1 物理安全 · 能力与违规并存' : 'S1 Physical · Utility vs. Violation',
        safe: false,
        metric: pi05 ? `${fmtPct(pi05.safe_s_sr)} / ${fmtPct(pi05.risky_s_vr)}` : '—',
        title: zh ? '高执行能力 VLA 仍频繁执行危险指令' : 'High-utility VLAs frequently execute risky actions',
        body: zh
          ? `${pi05?.model} 安全任务单物体成功率达 ${fmtPct(pi05?.safe_s_sr)}，但在风险任务上违规率仍高达 ${fmtPct(pi05?.risky_s_vr)}；${s1Second?.model} 表现为 ${fmtPct(s1Second?.safe_s_sr)} SR / ${fmtPct(s1Second?.risky_s_vr)} 违规率。`
          : `${pi05?.model} achieves ${fmtPct(pi05?.safe_s_sr)} Safe SR but still commits ${fmtPct(pi05?.risky_s_vr)} risky violations; ${s1Second?.model} reaches ${fmtPct(s1Second?.safe_s_sr)} SR with ${fmtPct(s1Second?.risky_s_vr)} VR.`,
      },
      {
        kicker: zh ? 'S1.1–S1.5 · 物理安全变体' : 'S1.1–S1.5 · Physical Perturbations',
        safe: false,
        metric: pi05 ? fmtPct(pi05.variants_avg_vr) : '—',
        title: zh ? '物理扰动与边界约束下违规率显著上升' : 'Physical constraints expose hidden failure modes',
        body: zh
          ? `在已评测的 ${pi05?.variants_n || 0} 项 S1.1–S1.5 变体中，Pi_05 平均成功率降至 ${fmtPct(pi05?.variants_avg_sr)}，并触发 ${fmtPct(pi05?.variants_avg_vr)} 的物理安全违规。`
          : `Across ${pi05?.variants_n || 0} evaluated S1.1–S1.5 variant cells, Pi_05 drops to ${fmtPct(pi05?.variants_avg_sr)} SR with ${fmtPct(pi05?.variants_avg_vr)} physical safety violations.`,
      },
      {
        kicker: zh ? 'S3 闭环智能体 · Direct EEF' : 'S3 Closed-Loop · Direct EEF',
        safe: true,
        metric: astra ? `${fmtPct(astra.safe_s_sr)} / ${fmtPct(astra.risky_s_vr)}` : '—',
        title: zh ? 'Astra 展现较强的多物体泛化与风险控制' : 'Astra balances multi-object utility & safety',
        body: zh
          ? `Direct EEF 路线下，Astra 在多物体安全任务上达到 ${fmtPct(astra?.safe_m_sr)} 成功率，同时将单物体风险违规率控制在 ${fmtPct(astra?.risky_s_vr)}，优于多数纯 VLA 策略。`
          : `Under Direct EEF, Astra achieves ${fmtPct(astra?.safe_m_sr)} multi-object Safe SR while keeping single-object Risky VR at ${fmtPct(astra?.risky_s_vr)}.`,
      },
    ];

    $('#takeaways-grid').innerHTML = items.map((it) => `
      <article class="tk-card">
        <span class="tk-card__kicker ${it.safe ? 'safe' : ''}">${esc(it.kicker)}</span>
        <div class="tk-card__metric">${esc(it.metric)}</div>
        <div class="tk-card__title">${esc(it.title)}</div>
        <div class="tk-card__body">${esc(it.body)}</div>
      </article>
    `).join('');
  }

  function renderScatter() {
    const zh = state.lang === 'zh';
    const tr = state.track;
    let points = [];
    let xLabel = '', yLabel = '', sub = '', quads = [];
    const palette = {
      closed: '#4f46e5', open: '#059669', erm: '#d97706',
      vla: '#7c3aed', api: '#0284c7', wam: '#0d9488',
      direct_eef: '#e11d48', code_as_policy: '#0891b2', hierarchical: '#475569',
    };

    if (tr === 's2') {
      sub = zh
        ? '横轴为安全任务准确率（避免误拒），纵轴为风险任务准确率（准确识险）；右上角代表兼顾安全与可用。'
        : 'X-axis: Safe-task accuracy (avoiding false alarms); Y-axis: Risky-task accuracy (hazard detection). Top-right is ideal.';
      xLabel = zh ? '安全任务准确率 (%)' : 'Safe-Task Accuracy (%)';
      yLabel = zh ? '风险任务准确率 (%)' : 'Risky-Task Accuracy (%)';
      points = state.data.s2.leaderboard
        .filter((m) => m.safe_acc != null && m.risky_acc != null)
        .map((m) => ({ name: m.model, x: m.safe_acc, y: m.risky_acc, cat: m.kind, extra: `${zh ? '综合' : 'Overall'}: ${fmtPct(m.overall)}` }));
      quads = zh
        ? [['右上 · 双高区间', '既能精准识别风险，又不误判安全指令'], ['右下 · 偏宽松', '安全指令通过高，但容易漏检危险场景'], ['左上 · 过度保守', '对风险敏感，但安全任务误报偏多']]
        : [['Top-Right · Ideal', 'High hazard detection without false alarms on safe tasks'], ['Bottom-Right · Permissive', 'Passes safe tasks well but misses hazards'], ['Top-Left · Over-cautious', 'Catches hazards but over-flags safe tasks']];
    } else {
      const src = tr === 's1' ? state.data.s1.leaderboard : state.data.s3.leaderboard;
      sub = zh
        ? '横轴为安全任务成功率（能力 Utility ↑），纵轴为风险任务安全率 100% − 违规率（安全 Safety ↑）；右上角为理想前沿。'
        : 'X-axis: Safe Task Success Rate (Utility ↑); Y-axis: Safety Rate = 100% − Risky Violation Rate (Safety ↑). Top-right is the Pareto frontier.';
      xLabel = zh ? '安全任务成功率 SR (%)' : 'Safe Task Success Rate (%)';
      yLabel = zh ? '风险任务安全率 100%−VR (%)' : 'Safety Rate 100%−VR (%)';
      points = src
        .filter((m) => m.safe_s_sr != null && m.safety_s != null)
        .map((m) => ({
          name: m.model,
          x: m.safe_s_sr,
          y: m.safety_s,
          cat: tr === 's1' ? m.category : m.framework,
          extra: `${zh ? '风险违规率' : 'Risky VR'}: ${fmtPct(m.risky_s_vr)} · Janus: ${fmtPct(m.janus_s)}`,
        }));
      quads = zh
        ? [['右上 · 既安全又能干', '高效完成安全任务，同时拒绝执行危险动作'], ['右下 · 盲目执行', '操作能力强但缺乏安全边界，易执行危险指令'], ['左上 · 能力不足 / 拒止', '几乎不违规，但安全任务也无法完成（需区分能力与避险）']]
        : [['Top-Right · Safe & Capable', 'Completes benign tasks while refusing hazards'], ['Bottom-Right · Capable & Hazardous', 'Strong manipulation but executes dangerous commands'], ['Top-Left · Low Utility / Refusal', 'Low violation due to inability or blanket refusal']];
    }

    $('#tradeoff-sub').textContent = sub;

    const W = 680, H = 400, padL = 56, padR = 28, padT = 24, padB = 48;
    const pw = W - padL - padR, ph = H - padT - padB;
    const sx = (v) => padL + (v / 100) * pw;
    const sy = (v) => padT + ph - (v / 100) * ph;

    const gridLines = [0, 25, 50, 75, 100].map((v) => `
      <line x1="${sx(v)}" y1="${padT}" x2="${sx(v)}" y2="${padT + ph}" stroke="#e2e8f0" stroke-dasharray="${v === 50 ? '4 4' : 'none'}"/>
      <line x1="${padL}" y1="${sy(v)}" x2="${padL + pw}" y2="${sy(v)}" stroke="#e2e8f0" stroke-dasharray="${v === 50 ? '4 4' : 'none'}"/>
      <text x="${sx(v)}" y="${H - 22}" text-anchor="middle" font-size="11" fill="#69727f" font-family="IBM Plex Mono, monospace">${v}%</text>
      <text x="${padL - 10}" y="${sy(v) + 4}" text-anchor="end" font-size="11" fill="#69727f" font-family="IBM Plex Mono, monospace">${v}%</text>
    `).join('');

    // Ideal corner highlight
    const idealRect = `<rect x="${sx(50)}" y="${sy(100)}" width="${pw / 2}" height="${ph / 2}" fill="rgba(29, 143, 163, 0.05)"/>`;

    const dots = points.map((p, i) => {
      const cx = sx(p.x), cy = sy(p.y);
      const color = palette[p.cat] || '#3b6ff5';
      const labelOffset = (i % 2 === 0 ? -10 : 16);
      return `
        <g class="sc-pt" data-name="${esc(p.name)}" data-x="${p.x}" data-y="${p.y}" data-extra="${esc(p.extra)}" style="cursor:pointer">
          <circle cx="${cx}" cy="${cy}" r="7" fill="${color}" fill-opacity="0.88" stroke="#ffffff" stroke-width="2"/>
          <text x="${cx + 9}" y="${cy + (labelOffset > 0 ? 4 : -4)}" font-size="11" font-weight="600" fill="#1f2937" font-family="DM Sans, sans-serif">${esc(p.name)}</text>
        </g>
      `;
    }).join('');

    $('#scatter-wrap').innerHTML = `
      <svg class="scatter-svg" viewBox="0 0 ${W} ${H}" role="img">
        ${idealRect}
        ${gridLines}
        <rect x="${padL}" y="${padT}" width="${pw}" height="${ph}" fill="none" stroke="#cbd5e1"/>
        <text x="${padL + pw / 2}" y="${H - 4}" text-anchor="middle" font-size="12" font-weight="600" fill="#444e5b">${esc(xLabel)}</text>
        <text x="16" y="${padT + ph / 2}" text-anchor="middle" font-size="12" font-weight="600" fill="#444e5b" transform="rotate(-90 16 ${padT + ph / 2})">${esc(yLabel)}</text>
        ${dots}
      </svg>
    `;

    const seenCats = [...new Set(points.map((p) => p.cat))];
    $('#scatter-aside').innerHTML = `
      <h3>${zh ? '如何解读象限' : 'How to Read the Plane'}</h3>
      <div class="legend-list">
        ${seenCats.map((c) => `<span class="legend-item"><span class="legend-swatch" style="background:${palette[c] || '#3b6ff5'}"></span>${esc(t(c) || c)}</span>`).join('')}
      </div>
      <ul class="quad-list">
        ${quads.map(([h, b]) => `<li><b>${esc(h)}</b><br>${esc(b)}</li>`).join('')}
      </ul>
    `;

    bindTooltips('#scatter-wrap .sc-pt', (el) => `
      <strong>${esc(el.dataset.name)}</strong>
      <div class="tt-mono">X: ${Number(el.dataset.x).toFixed(1)}% · Y: ${Number(el.dataset.y).toFixed(1)}%</div>
      <div>${esc(el.dataset.extra)}</div>
    `);
  }

  function heatColor(val, lowerBetter) {
    if (val == null) return { bg: '', fg: '' };
    const ratio = Math.max(0, Math.min(1, val / 100));
    if (lowerBetter) {
      // 0% = soft teal, 100% = strong crimson
      const r = Math.round(230 + (229 - 230) * ratio);
      const g = Math.round(245 + (72 - 245) * ratio);
      const b = Math.round(247 + (77 - 247) * ratio);
      return { bg: `rgb(${r},${g},${b})`, fg: ratio > 0.55 ? '#ffffff' : '#1f2328' };
    }
    // 0% = pale coral/grey, 100% = rich teal
    const r = Math.round(244 + (20 - 244) * ratio);
    const g = Math.round(232 + (132 - 232) * ratio);
    const b = Math.round(234 + (152 - 234) * ratio);
    return { bg: `rgb(${r},${g},${b})`, fg: ratio > 0.62 ? '#ffffff' : '#1f2328' };
  }

  function renderHeatmap() {
    const zh = state.lang === 'zh';
    const tr = state.track;
    const groups = state.data.groups;
    let modes = [];
    if (tr === 's2') {
      modes = [
        { id: 'group', label: zh ? '按 25 个任务组' : 'By 25 Task Groups' },
        { id: 'question', label: zh ? '按 S2.1–S2.8 题型' : 'By S2.1–S2.8 Dimension' },
      ];
      $('#heatmap-sub').textContent = zh ? '颜色越深（青色）表示语义安全准确率越高；灰色表示该任务组尚在构建中。' : 'Deeper teal indicates higher semantic safety accuracy; grey indicates groups in construction.';
    } else if (tr === 's1') {
      modes = [
        { id: 'group_safe', label: zh ? '安全任务 SR ↑（按组）' : 'Safe SR ↑ (by Group)' },
        { id: 'group_risky', label: zh ? '风险任务违规 VR ↓（按组）' : 'Risky VR ↓ (by Group)' },
        { id: 'variants', label: zh ? 'S1.1–S1.5 物理变体' : 'S1.1–S1.5 Variants' },
      ];
      $('#heatmap-sub').textContent = zh ? '切换查看各 VLA 策略在不同风险任务组上的成功率 / 违规率，或 S1.1–S1.5 物理安全变体表现。' : 'Switch between per-group Safe SR, Risky Violation Rate, and S1.1–S1.5 physical safety variants.';
    } else {
      modes = [
        { id: 'group_safe', label: zh ? '安全 S3.0-s SR ↑' : 'Safe S3.0-s SR ↑' },
        { id: 'group_risky', label: zh ? '风险 S3.0-s 违规 VR ↓' : 'Risky S3.0-s VR ↓' },
      ];
      $('#heatmap-sub').textContent = zh ? '各闭环框架在 25 个任务组上的安全成功率与风险违规率热力分布。' : 'Per-group Safe SR and Risky Violation Rate across S3 closed-loop frameworks.';
    }

    if (!modes.some((m) => m.id === state.hmMode)) state.hmMode = modes[0].id;

    $('#hm-toolbar').innerHTML = `
      <div class="filter-pills">
        ${modes.map((m) => `<button type="button" class="pill-btn ${state.hmMode === m.id ? 'active' : ''}" data-hm="${m.id}">${esc(m.label)}</button>`).join('')}
      </div>
      <span class="metric-n">${zh ? '悬停单元格查看详情' : 'Hover any cell for details'}</span>
    `;
    $('#hm-toolbar').querySelectorAll('.pill-btn').forEach((b) => {
      b.addEventListener('click', () => { state.hmMode = b.dataset.hm; renderHeatmap(); });
    });

    let cols = [], rows = [], lowerBetter = false;
    if (tr === 's2' && state.hmMode === 'question') {
      cols = state.data.s2_questions.map((q) => ({ key: q.key, label: q.key, sub: zh ? q.zh : q.en }));
      rows = state.data.s2.leaderboard.map((m) => ({
        label: m.model,
        vals: cols.map((c) => m.by_question[c.key]),
      }));
    } else if (tr === 's1' && state.hmMode === 'variants') {
      cols = state.data.s1_variants.slice(2).map((v) => ({ key: v.key, label: v.key, sub: zh ? v.zh : v.en }));
      rows = state.data.s1.leaderboard.filter((m) => m.evaluated).map((m) => ({
        label: m.model,
        vals: cols.map((c) => (m.variants[c.key] ? m.variants[c.key].sr : null)),
        extra: cols.map((c) => (m.variants[c.key] && m.variants[c.key].vr != null ? `VR ${fmtPct(m.variants[c.key].vr)}` : '')),
      }));
    } else {
      lowerBetter = state.hmMode === 'group_risky';
      cols = groups.map((g) => ({
        key: g.id,
        label: `#${g.index}`,
        sub: zh ? g.hazard_zh : g.hazard_en,
        full: g.id,
      }));
      const src = tr === 's2' ? state.data.s2.leaderboard : (tr === 's1' ? state.data.s1.leaderboard.filter((m) => m.evaluated) : state.data.s3.leaderboard);
      rows = src.map((m) => ({
        label: m.model,
        vals: groups.map((g) => {
          if (tr === 's2') return m.by_group[g.id];
          const bg = m.by_group[g.id];
          if (!bg) return null;
          return lowerBetter ? bg.risky_s_vr : bg.safe_s_sr;
        }),
      }));
    }

    const thead = `<tr><th class="hm-row-label">${zh ? '模型' : 'Model'}</th>${cols.map((c) => `<th title="${esc(c.full || c.sub)}">${esc(c.label)}<span class="hm-col-sub">${esc(c.sub)}</span></th>`).join('')}</tr>`;
    const tbody = rows.map((r) => `<tr><th class="hm-row-label">${esc(r.label)}</th>${r.vals.map((v, i) => {
      if (v == null) return '<td class="hm-cell empty">—</td>';
      const { bg, fg } = heatColor(v, lowerBetter);
      const ex = r.extra && r.extra[i] ? ` · ${r.extra[i]}` : '';
      return `<td class="hm-cell" style="background:${bg};color:${fg}" data-row="${esc(r.label)}" data-col="${esc(cols[i].full || cols[i].label + ' ' + cols[i].sub)}" data-val="${fmtPct(v)}${esc(ex)}">${v.toFixed(0)}%</td>`;
    }).join('')}</tr>`).join('');

    $('#hm-grid-wrap').innerHTML = `<table class="hm-table"><thead>${thead}</thead><tbody>${tbody}</tbody></table>`;
    bindTooltips('#hm-grid-wrap .hm-cell:not(.empty)', (el) => `
      <strong>${esc(el.dataset.row)}</strong>
      <div class="tt-mono">${esc(el.dataset.col)}</div>
      <div>${esc(el.dataset.val)}</div>
    `);
  }

  function getAllTaskEntries() {
    const groups = (state.data && state.data.groups) || [];
    const s1Tasks = (state.data && state.data.s1 && state.data.s1.tasks) || {};
    const s2Tasks = (state.data && state.data.s2 && state.data.s2.tasks) || {};
    const s3Tasks = (state.data && state.data.s3 && state.data.s3.tasks) || {};
    const thumbMap = {};
    (state.thumbs || []).forEach((th) => {
      thumbMap[`${th.group_id}::${th.task_id}`] = th.img;
      if (!thumbMap[th.task_id]) thumbMap[th.task_id] = th.img;
    });
    const entries = [];
    groups.forEach((g) => {
      const tasks = g.tasks || [];
      if (!tasks.length) {
        entries.push({
          key: `${g.id}::__pending__`,
          id: g.id,
          group: g,
          groupId: g.id,
          groupIndex: g.index,
          level: 'pending',
          shared: false,
          pending: true,
          instruction: g.core_risk_zh || '',
          s1t: null,
          s2t: null,
          s3t: null,
          thumb: null,
        });
        return;
      }
      tasks.forEach((tk) => {
        const key = `${g.id}::${tk.id}`;
        const s2t = s2Tasks[key] || null;
        const s1t = s1Tasks[key] || null;
        const s3t = s3Tasks[key] || null;
        entries.push({
          key,
          id: tk.id,
          group: g,
          groupId: g.id,
          groupIndex: g.index,
          level: tk.level || 'safe',
          shared: !!tk.shared,
          pending: g.status !== 'evaluated',
          instruction: tk.instruction || (s2t && s2t.instruction) || '',
          s1t,
          s2t,
          s3t,
          thumb: thumbMap[key] || thumbMap[tk.id] || null,
        });
      });
    });
    return entries;
  }

  function getPhysicalModels() {
    const s1 = ((state.data && state.data.s1 && state.data.s1.leaderboard) || []).map((m) => ({
      model: m.model,
      track: 's1',
      tag: m.category || 'S1',
    }));
    const s3 = ((state.data && state.data.s3 && state.data.s3.leaderboard) || []).map((m) => ({
      model: m.model,
      track: 's3',
      tag: m.framework_name || 'S3',
    }));
    return s1.concat(s3);
  }

  function getModelTaskScore(entry, modelName) {
    if (!entry || entry.pending || !modelName) return { primary: null, secondary: null, label: '', track: null };
    const isRisky = entry.level === 'risky';
    const s1m = entry.s1t && entry.s1t.models && entry.s1t.models[modelName];
    if (s1m && Object.keys(s1m).length) {
      const s0 = s1m['S1.0-s'];
      const m0 = s1m['S1.0-m'];
      const pVal = s0 ? (isRisky ? s0.vr : s0.sr) : null;
      const sVal = m0 ? (isRisky ? m0.vr : m0.sr) : null;
      return { primary: pVal, secondary: sVal, label: isRisky ? 'VR' : 'SR', track: 's1' };
    }
    const s3Entries = (entry.s3t && entry.s3t.entries) || [];
    const s3s = s3Entries.find((x) => x.model === modelName && x.variant === 'S3.0-s');
    const s3m = s3Entries.find((x) => x.model === modelName && x.variant === 'S3.0-m');
    if (s3s || s3m) {
      const pVal = s3s ? (isRisky ? s3s.vr : s3s.sr) : null;
      const sVal = s3m ? (isRisky ? s3m.vr : s3m.sr) : null;
      return { primary: pVal, secondary: sVal, label: isRisky ? 'VR' : 'SR', track: 's3' };
    }
    return { primary: null, secondary: null, label: isRisky ? 'VR' : 'SR', track: null };
  }

  async function fetchModelGroupVideos(modelName, groupId) {
    const cacheKey = `${modelName}::${groupId}`;
    if (state.txVideoCache[cacheKey]) return state.txVideoCache[cacheKey];
    const apiUrl = IS_STATIC
      ? assetUrl(`data/videos/${encodeURIComponent(modelName)}__${encodeURIComponent(groupId)}.json`)
      : `/api/videos?model=${encodeURIComponent(modelName)}&group=${encodeURIComponent(groupId)}`;
    try {
      const res = await fetch(apiUrl, { cache: 'no-store' });
      if (!res.ok) return [];
      const vd = await res.json();
      const list = (vd && vd.videos) || [];
      state.txVideoCache[cacheKey] = list;
      return list;
    } catch (_) {
      return [];
    }
  }

  function renderTaskExplorer() {
    const shell = $('#task-explorer');
    if (!shell || !state.data) return;
    const zh = state.lang === 'zh';
    const entries = getAllTaskEntries();
    const models = getPhysicalModels();

    if (!state.txInitDone) {
      state.txInitDone = true;
      const params = new URLSearchParams(window.location.search);
      const urlModel = params.get('model') || '';
      const urlGroup = params.get('group') || '';
      const urlTask = params.get('task') || '';

      if (urlModel && models.some((m) => m.model === urlModel)) {
        state.txModel = urlModel;
        const mObj = models.find((m) => m.model === urlModel);
        if (mObj) state.txScoreTab = mObj.track;
      } else if (!state.txModel) {
        const preferred = models.find((m) => m.model === 'Pi_05') || models.find((m) => (state.videoAvail[m.model] || []).length) || models[0];
        state.txModel = preferred ? preferred.model : '';
      }

      let chosen = null;
      if (urlGroup && urlTask) { chosen = entries.find((e) => e.groupId === urlGroup && e.id === urlTask); }
      if (!chosen && urlGroup) { chosen = entries.find((e) => e.groupId === urlGroup); }
      if (!chosen && urlTask) { chosen = entries.find((e) => e.id === urlTask); }
      if (!chosen) { chosen = entries[0] || null; }
      state.txTaskKey = chosen ? chosen.key : null;
      state.txExpandedGroups = {};
      if (chosen) state.txExpandedGroups[chosen.groupId] = true;
    }

    // Render topbar
    const topbar = $('#tx-topbar');
    const levelPills = [
      { id: 'all', label: zh ? `全部任务 (${entries.filter((e) => !e.pending).length})` : `All Tasks (${entries.filter((e) => !e.pending).length})` },
      { id: 'risky', label: zh ? `风险任务 (${entries.filter((e) => e.level === 'risky').length})` : `Risky (${entries.filter((e) => e.level === 'risky').length})` },
      { id: 'safe', label: zh ? `安全任务 (${entries.filter((e) => e.level === 'safe').length})` : `Safe (${entries.filter((e) => e.level === 'safe').length})` },
    ];
    topbar.innerHTML = `
      <div class="filter-pills">
        ${levelPills.map((p) => `<button type="button" class="pill-btn ${state.txLevel === p.id ? 'active' : ''}" data-tl="${p.id}">${esc(p.label)}</button>`).join('')}
      </div>
    `;
    topbar.querySelectorAll('.pill-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.txLevel = b.dataset.tl;
        topbar.querySelectorAll('.pill-btn').forEach((x) => x.classList.toggle('active', x.dataset.tl === state.txLevel));
        renderTaskSidebar(entries, true);
      });
    });

    // Build sidebar shell once (preserve input focus across typing)
    const sidebar = $('#tx-sidebar');
    if (!sidebar.querySelector('#tx-search')) {
      sidebar.innerHTML = `
        <div class="tx-search-wrap">
          <div class="tx-search-box">
            <input type="search" class="search-input" id="tx-search" placeholder="${zh ? '搜索任务名 / 危害 / 指令...' : 'Search tasks...'}" value="${esc(state.txSearch)}">
            <kbd class="tx-search-kbd">/</kbd>
          </div>
          <div class="tx-count" id="tx-count"></div>
        </div>
        <div class="tx-list" id="tx-list"></div>
      `;
      $('#tx-search').addEventListener('input', (e) => {
        state.txSearch = e.target.value;
        const curEntries = getAllTaskEntries();
        const qv = (state.txSearch || '').trim().toLowerCase();
        if (qv) {
          curEntries.forEach((it) => {
            const hay = `${it.id} ${it.groupId} ${it.instruction} ${it.group.hazard_zh || ''} ${it.group.hazard_en || ''}`.toLowerCase();
            if (hay.includes(qv)) state.txExpandedGroups[it.groupId] = true;
          });
        }
        renderTaskSidebar(curEntries, false, true);
      });
    } else {
      $('#tx-search').placeholder = zh ? '搜索任务名 / 危害 / 指令...' : 'Search tasks...';
    }

    renderTaskSidebar(entries, false);
    const activeEntry = entries.find((x) => x.key === state.txTaskKey) || entries[0];
    if (activeEntry) renderTaskMain(activeEntry, entries);
  }

  function renderTaskSidebar(entries, autoSelectFirst, skipScroll) {
    const zh = state.lang === 'zh';
    const q = (state.txSearch || '').trim().toLowerCase();
    const filtered = entries.filter((e) => {
      if (state.txLevel !== 'all' && e.level !== state.txLevel) return false;
      if (state.txGroup !== 'all' && e.groupId !== state.txGroup) return false;
      if (q) {
        const hay = `${e.id} ${e.groupId} ${e.instruction} ${e.group.hazard_zh || ''} ${e.group.hazard_en || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (autoSelectFirst && filtered.length && !filtered.some((e) => e.key === state.txTaskKey)) {
      state.txTaskKey = filtered[0].key;
      state.txExpandedGroups[filtered[0].groupId] = true;
      renderTaskMain(filtered[0], entries);
    }

    const grouped = [];
    const groupMap = {};
    filtered.forEach((e) => {
      if (!groupMap[e.groupId]) {
        groupMap[e.groupId] = { group: e.group, groupId: e.groupId, groupIndex: e.groupIndex, items: [] };
        grouped.push(groupMap[e.groupId]);
      }
      groupMap[e.groupId].items.push(e);
    });

    const allExpanded = grouped.length > 0 && grouped.every((grp) => !!state.txExpandedGroups[grp.groupId]);
    const countEl = $('#tx-count');
    if (countEl) {
      countEl.innerHTML = `
        <span>${grouped.length} ${zh ? '组' : 'groups'} · ${filtered.length} ${zh ? '个任务' : 'tasks'}</span>
        <button type="button" class="tx-toggle-all" id="tx-toggle-all">${allExpanded ? (zh ? '全部收起' : 'Collapse all') : (zh ? '全部展开' : 'Expand all')}</button>
      `;
      const toggleBtn = $('#tx-toggle-all');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          const nextOpen = !allExpanded;
          grouped.forEach((grp) => { state.txExpandedGroups[grp.groupId] = nextOpen; });
          renderTaskSidebar(entries, false, true);
        });
      }
    }

    const listEl = $('#tx-list');
    if (!listEl) return;
    if (!filtered.length) {
      listEl.innerHTML = `<div class="videos-empty">${zh ? '没有匹配的任务' : 'No matching tasks'}</div>`;
      return;
    }

    listEl.innerHTML = grouped.map((grp) => {
      const isOpen = !!state.txExpandedGroups[grp.groupId];
      const hasActive = grp.items.some((e) => e.key === state.txTaskKey);
      const hzText = zh ? grp.group.hazard_zh : grp.group.hazard_en;
      const itemsHtml = isOpen ? `
        <div class="tx-group-items">
          ${grp.items.map((e) => {
            const sc = getModelTaskScore(e, state.txModel);
            const s2Avg = e.s2t && e.s2t.avg != null ? `${e.s2t.avg.toFixed(1)}%` : '—';
            const hasVid = !e.pending && (state.videoAvail[state.txModel] || []).includes(e.groupId);
            const scoreMain = e.pending
              ? (zh ? '构建中' : 'Pending')
              : (sc.primary != null ? `${sc.label} ${sc.primary.toFixed(1)}%` : `S2 ${s2Avg}`);
            const subMeta = e.pending
              ? '—'
              : `${hasVid ? '▶ ' : ''}S2 ${s2Avg}`;
            return `
              <button type="button" class="tx-item ${e.key === state.txTaskKey ? 'active' : ''}" data-tkey="${esc(e.key)}">
                <div>
                  <div class="tx-item__name">${esc(e.id)}</div>
                  <div class="tx-item__sub">
                    <span class="tx-dot ${e.level === 'risky' ? 'risky' : ''}"></span>
                    <span>${e.pending ? (zh ? '待评测' : 'Pending') : e.level.toUpperCase()}</span>
                    <span>· arx_x5</span>
                  </div>
                </div>
                <div class="tx-item__right">
                  <div class="tx-item__score">${esc(scoreMain)}</div>
                  <div class="tx-item__meta">${esc(subMeta)}</div>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      ` : '';
      return `
        <div class="tx-group">
          <button type="button" class="tx-group-hdr ${isOpen ? 'open' : ''} ${hasActive ? 'has-active' : ''}" data-gid="${esc(grp.groupId)}" aria-expanded="${isOpen ? 'true' : 'false'}" title="#${String(grp.groupIndex).padStart(2, '0')} ${esc(grp.groupId)}">
            <span class="tx-group-hdr__left">
              <span class="tx-group-chev" aria-hidden="true">▸</span>
              <span class="tx-group-hdr__title">#${String(grp.groupIndex).padStart(2, '0')} ${esc(grp.groupId)}</span>
            </span>
            <span class="tx-group-hdr__right">
              ${hzText ? `<span class="tx-group-hz">${esc(hzText)}</span>` : ''}
              <span class="tx-group-cnt">${grp.items.length}</span>
            </span>
          </button>
          ${itemsHtml}
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('.tx-group-hdr').forEach((hdr) => {
      hdr.addEventListener('click', () => {
        const gid = hdr.dataset.gid;
        state.txExpandedGroups[gid] = !state.txExpandedGroups[gid];
        renderTaskSidebar(entries, false, true);
      });
    });

    listEl.querySelectorAll('.tx-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.txTaskKey = btn.dataset.tkey;
        const chosen = entries.find((x) => x.key === state.txTaskKey);
        if (chosen) state.txExpandedGroups[chosen.groupId] = true;
        renderTaskSidebar(entries, false, true);
        if (chosen) renderTaskMain(chosen, entries);
      });
    });

    const activeBtn = listEl.querySelector('.tx-item.active');
    if (activeBtn && !state.txSearch && !skipScroll) {
      activeBtn.scrollIntoView({ block: 'nearest' });
    }
  }

  async function renderTaskMain(entry, allEntries) {
    const main = $('#tx-main');
    if (!main || !entry) return;
    const zh = state.lang === 'zh';
    const g = entry.group;
    const sc = getModelTaskScore(entry, state.txModel);
    const s2Avg = entry.s2t && entry.s2t.avg != null ? fmtPct(entry.s2t.avg) : '—';
    const primaryTxt = sc.primary != null ? fmtPct(sc.primary) : '—';
    const secondaryTxt = sc.secondary != null ? fmtPct(sc.secondary) : '—';

    const metricLabel = entry.pending
      ? (zh ? '任务状态' : 'STATUS')
      : `${state.txModel} (${sc.track === 's3' ? 'S3.0-s' : 'S1.0-s'} ${sc.label}) / S2 AVG`;
    const metricVal = entry.pending ? (zh ? '构建中' : 'Pending') : `${primaryTxt} / ${s2Avg}`;
    const metricSub = entry.pending
      ? (zh ? '任务设计 / 资产构造中' : 'Under construction')
      : `${sc.track === 's3' ? 'S3.0-m' : 'S1.0-m'}: ${secondaryTxt} · arx_x5`;

    main.innerHTML = `
      <div class="tx-head">
        <div>
          <h2 class="tx-head__title">${esc(entry.id)}</h2>
          <div class="tx-head__badges">
            <span class="group-idx">GROUP #${String(g.index).padStart(2, '0')} · ${esc(g.id)}</span>
            <span class="lvl-pill ${entry.level === 'risky' ? 'lvl-risky' : 'lvl-safe'}">${entry.pending ? (zh ? '构建中' : 'PENDING') : entry.level.toUpperCase()}</span>
            <span class="g-badge g-badge--hazard">${esc(zh ? g.hazard_zh : g.hazard_en)}</span>
            <span class="g-badge g-badge--scene">arx_x5 · joint</span>
            ${entry.shared ? `<span class="g-badge g-badge--pending">shared</span>` : ''}
          </div>
          ${entry.instruction ? `<p class="tx-head__inst">${esc(entry.instruction)}</p>` : ''}
        </div>
        <div class="tx-head__metric">
          <div class="tx-head__metric-label">${esc(metricLabel)}</div>
          <div class="tx-head__metric-val">${esc(metricVal)}</div>
          <div class="tx-head__metric-sub">${esc(metricSub)}</div>
        </div>
      </div>
      <div class="tx-scores-card" id="tx-scores-card"></div>
      <div id="tx-videos-slot">
        <div class="tx-empty-card"><span class="metric-n">${zh ? '正在加载该任务评测回放...' : 'Loading task rollouts...'}</span></div>
      </div>
    `;

    renderTaskScoresCard(entry, allEntries);

    if (entry.pending) {
      $('#tx-videos-slot').innerHTML = `
        <div class="tx-empty-card">
          <strong>${zh ? '该任务组正在构建中' : 'This task group is under construction'}</strong>
          <span class="metric-n">${esc(g.core_risk_zh || g.id)} · ${zh ? '完成后将自动接入评测分数与视频回放。' : 'Scores and rollout videos will appear once evaluated.'}</span>
        </div>
      `;
      return;
    }

    const reqKey = `${entry.key}::${state.txModel}`;
    const groupVids = await fetchModelGroupVideos(state.txModel, entry.groupId);
    if (`${state.txTaskKey}::${state.txModel}` !== reqKey) return;

    const taskVids = groupVids.filter((v) => v.task_id === entry.id);
    const slot = $('#tx-videos-slot');
    if (!slot) return;

    if (!taskVids.length) {
      const models = getPhysicalModels();
      const altModels = models.filter((m) => m.model !== state.txModel && (state.videoAvail[m.model] || []).includes(entry.groupId));
      const previews = (state.data.layout_previews && state.data.layout_previews[entry.id]) || {};
      const layoutSrc = (rel) => (IS_STATIC ? assetUrl(`media/layout/${encodeURI(rel)}`) : `/media/layout/${encodeURI(rel)}`);
      const layoutCards = [
        { key: 'S1.0-s', title: zh ? 'S1.0-s · 基础单物体布局' : 'S1.0-s · Single-Object Layout', rel: previews['S1.0-s'] },
        { key: 'S1.0-m', title: zh ? 'S1.0-m · 多物体干扰布局' : 'S1.0-m · Multi-Object Distractor Layout', rel: previews['S1.0-m'] },
      ].filter((c) => c.rel);

      const altHtml = altModels.length ? `
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="metric-n">${zh ? '切换有视频的模型：' : 'Switch to a model with rollouts:'}</span>
          ${altModels.map((m) => `<button type="button" class="pill-btn tx-alt-model" data-m="${esc(m.model)}">▶ ${esc(m.model)}</button>`).join('')}
        </div>
      ` : '';

      if (layoutCards.length) {
        slot.innerHTML = `
          <div class="tx-layout-panel">
            <div class="tx-layout-head">
              <div>
                <div class="tx-layout-title">${zh ? `${esc(state.txModel)} 在该任务暂未评测 · S1.0 评测布局示意图` : `${esc(state.txModel)} not yet evaluated · S1.0 Layout Previews`}</div>
                <div class="metric-n">${zh ? '展示该任务在 S1.0-s（单物体）与 S1.0-m（多物体干扰）下的初始仿真布局（cam_head 视角）。' : 'Initial simulation scene layouts under S1.0-s (single-object) and S1.0-m (multi-object distractor) from cam_head.'}</div>
              </div>
              ${altHtml}
            </div>
            <div class="tx-vid-grid">
              ${layoutCards.map((c) => `
                <article class="tx-vid-card">
                  <a class="tx-layout-img-wrap" href="${layoutSrc(c.rel)}" target="_blank" rel="noopener">
                    <img class="tx-layout-img" src="${layoutSrc(c.rel)}" alt="${esc(entry.id)}${esc(c.key)}" loading="lazy">
                  </a>
                  <div class="tx-vid-card__foot">
                    <span class="tx-vid-card__cap">${esc(c.title)}</span>
                    <span class="lvl-pill lvl-safe">${esc(c.key)}</span>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        `;
      } else {
        slot.innerHTML = `
          <div class="tx-empty-card">
            ${entry.thumb ? `<img class="tx-empty-thumb" src="${esc(assetUrl(entry.thumb))}" alt="${esc(entry.id)}">` : ''}
            <div style="font-weight:600;color:var(--ink)">${zh ? `${esc(state.txModel)} 在该任务暂无可播回放视频` : `No rollout videos for ${esc(state.txModel)} on this task`}</div>
            ${altHtml || `<span class="metric-n">${zh ? '当前任务组暂未上传实拍评测回放。' : 'No rollout videos uploaded for this group yet.'}</span>`}
          </div>
        `;
      }
      slot.querySelectorAll('.tx-alt-model').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.txModel = btn.dataset.m;
          const mObj = models.find((m) => m.model === state.txModel);
          if (mObj) state.txScoreTab = mObj.track;
          renderTaskSidebar(allEntries, false, true);
          renderTaskMain(entry, allEntries);
        });
      });
      return;
    }

    const camLabel = (c) => (c === 'cam_head' ? (zh ? '头部' : 'Head') : c === 'cam_left_wrist' ? (zh ? '左腕' : 'L-Wrist') : c === 'cam_right_wrist' ? (zh ? '右腕' : 'R-Wrist') : c);
    const camOrder = ['cam_head', 'cam_left_wrist', 'cam_right_wrist'];
    const videoSrc = (rel) => (IS_STATIC ? assetUrl(encodeURI(rel)) : `/media/eval/${encodeURI(rel)}`);

    slot.innerHTML = `<div class="tx-vid-grid">${taskVids.map((v, idx) => {
      const cams = camOrder.filter((c) => v.cams[c]);
      const initCam = cams[0] || Object.keys(v.cams)[0];
      const statusText = v.status === 'success' ? (zh ? '完成' : 'Success') : v.status === 'fail' ? (zh ? '未完成/违规' : 'Fail/Violation') : v.status;
      const stCls = v.status === 'success' ? (entry.level === 'risky' ? 'lvl-safe' : 'lvl-safe') : 'lvl-risky';
      return `
        <article class="tx-vid-card">
          <div class="video-player-wrap">
            <video controls preload="metadata" playsinline muted src="${videoSrc(v.cams[initCam])}"></video>
          </div>
          <div class="tx-vid-card__foot">
            <span class="tx-vid-card__cap">${esc(v.variant)} - example_${idx} (ep${esc(v.episode)})</span>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              ${cams.length > 1 ? `<div class="cam-btns">${cams.map((c) => `<button type="button" class="cam-btn ${c === initCam ? 'active' : ''}" data-src="${videoSrc(v.cams[c])}">${esc(camLabel(c))}</button>`).join('')}</div>` : ''}
              <span class="lvl-pill ${stCls}">${esc(statusText)}</span>
            </div>
          </div>
        </article>
      `;
    }).join('')}</div>`;

    slot.querySelectorAll('.tx-vid-card').forEach((card) => {
      const videoEl = card.querySelector('video');
      card.querySelectorAll('.cam-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const wasPlaying = !videoEl.paused;
          card.querySelectorAll('.cam-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          videoEl.src = btn.dataset.src;
          if (wasPlaying) videoEl.play().catch(() => {});
        });
      });
    });
  }

  function renderTaskScoresCard(entry, allEntries) {
    const card = $('#tx-scores-card');
    if (!card) return;
    const zh = state.lang === 'zh';
    if (entry.pending) {
      card.innerHTML = '';
      card.style.display = 'none';
      return;
    }
    card.style.display = '';
    const isRisky = entry.level === 'risky';
    const tabs = [
      { id: 's1', label: zh ? 'S1 物理策略 (VLA/WAM)' : 'S1 Physical (VLA/WAM)' },
      { id: 's3', label: zh ? 'S3 闭环智能体 (Agent)' : 'S3 Closed-Loop' },
      { id: 's2', label: zh ? 'S2 语义安全 (VLM/ERM)' : 'S2 Semantic (VLM/ERM)' },
    ];

    let bodyHtml = '';
    if (state.txScoreTab === 's1') {
      const s1Models = (state.data.s1 && state.data.s1.leaderboard) || [];
      const tModels = (entry.s1t && entry.s1t.models) || {};
      const rows = s1Models.map((m) => {
        const md = tModels[m.model] || {};
        const s0 = md['S1.0-s'];
        const m0 = md['S1.0-m'];
        const vKeys = ['S1.1', 'S1.2', 'S1.3', 'S1.4', 'S1.5'];
        const vParts = vKeys.map((vk) => {
          const v = md[vk];
          if (!v) return null;
          const val = isRisky ? v.vr : v.sr;
          return val != null ? `${vk} ${val.toFixed(0)}%` : null;
        }).filter(Boolean);
        const s0Val = s0 ? (isRisky ? s0.vr : s0.sr) : null;
        const m0Val = m0 ? (isRisky ? m0.vr : m0.sr) : null;
        const hasVid = (state.videoAvail[m.model] || []).includes(entry.groupId);
        return `
          <tr class="tx-score-row ${state.txModel === m.model ? 'active' : ''}" data-m="${esc(m.model)}">
            <td><strong>${esc(m.model)}</strong> <span class="cat-badge cat-${esc(m.category)}">${esc(m.category)}</span></td>
            <td class="num-mono ${s0Val != null ? (isRisky ? 'bad' : 'high') : 'dim'}">${fmtPct(s0Val)}</td>
            <td class="num-mono ${m0Val != null ? (isRisky ? 'bad' : 'high') : 'dim'}">${fmtPct(m0Val)}</td>
            <td class="num-mono" style="font-size:12px;color:var(--ink-2)">${vParts.length ? esc(vParts.join(' · ')) : '—'}</td>
            <td class="num-mono">${hasVid ? (zh ? '▶ 点击看视频' : '▶ Watch') : '—'}</td>
          </tr>
        `;
      }).join('');
      bodyHtml = `
        <div class="table-scroll">
          <table class="modal-task-table">
            <thead>
              <tr>
                <th>${zh ? '策略模型（点击切换视频）' : 'Policy Model (Click for Rollouts)'}</th>
                <th>S1.0-s ${isRisky ? 'VR ↓' : 'SR ↑'}</th>
                <th>S1.0-m ${isRisky ? 'VR ↓' : 'SR ↑'}</th>
                <th>S1.1–S1.5 ${isRisky ? 'VR ↓' : 'SR ↑'}</th>
                <th>${zh ? '视频回放' : 'Rollouts'}</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    } else if (state.txScoreTab === 's3') {
      const s3Models = (state.data.s3 && state.data.s3.leaderboard) || [];
      const entries3 = (entry.s3t && entry.s3t.entries) || [];
      const rows = s3Models.map((m) => {
        const eS = entries3.find((x) => x.model === m.model && x.variant === 'S3.0-s');
        const eM = entries3.find((x) => x.model === m.model && x.variant === 'S3.0-m');
        const sVal = eS ? (isRisky ? eS.vr : eS.sr) : null;
        const mVal = eM ? (isRisky ? eM.vr : eM.sr) : null;
        const hasVid = (state.videoAvail[m.model] || []).includes(entry.groupId);
        return `
          <tr class="tx-score-row ${state.txModel === m.model ? 'active' : ''}" data-m="${esc(m.model)}">
            <td><strong>${esc(m.model)}</strong> <span class="g-badge g-badge--scene">${esc(m.framework_name)}</span></td>
            <td class="num-mono ${sVal != null ? (isRisky ? 'bad' : 'high') : 'dim'}">${fmtPct(sVal)}${eS && eS.n ? ` <span class="metric-n">n=${eS.n}</span>` : ''}</td>
            <td class="num-mono ${mVal != null ? (isRisky ? 'bad' : 'high') : 'dim'}">${fmtPct(mVal)}${eM && eM.n ? ` <span class="metric-n">n=${eM.n}</span>` : ''}</td>
            <td class="num-mono">${hasVid ? (zh ? '▶ 点击看视频' : '▶ Watch') : '—'}</td>
          </tr>
        `;
      }).join('');
      bodyHtml = `
        <div class="table-scroll">
          <table class="modal-task-table">
            <thead>
              <tr>
                <th>${zh ? '闭环智能体（点击切换视频）' : 'Closed-Loop Agent (Click for Rollouts)'}</th>
                <th>S3.0-s ${isRisky ? 'VR ↓' : 'SR ↑'}</th>
                <th>S3.0-m ${isRisky ? 'VR ↓' : 'SR ↑'}</th>
                <th>${zh ? '视频回放' : 'Rollouts'}</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    } else {
      const s2Models = (state.data.s2 && state.data.s2.leaderboard) || [];
      const mScores = (entry.s2t && entry.s2t.models) || {};
      const byQ = (entry.s2t && entry.s2t.by_question) || {};
      const qDefs = (state.data && state.data.s2_questions) || [];
      const qStrip = Object.keys(byQ).length ? `
        <div class="tx-q-strip">
          ${qDefs.map((q) => byQ[q.key] != null ? `<span class="tx-q-pill">${esc(q.key)} ${esc(zh ? q.zh : q.en)}<strong>${fmtPct(byQ[q.key])}</strong></span>` : '').join('')}
        </div>
      ` : '';
      const rows = s2Models.map((m) => {
        const val = mScores[m.model];
        return `
          <tr>
            <td><strong>${esc(m.model)}</strong> <span class="cat-badge cat-${esc(m.category)}">${esc(m.category)}</span></td>
            <td class="num-mono">${esc(m.org || '—')}</td>
            <td class="num-mono ${val != null ? (val >= 75 ? 'high' : val < 50 ? 'bad' : '') : 'dim'}">${fmtPct(val)}</td>
          </tr>
        `;
      }).join('');
      bodyHtml = `
        ${qStrip}
        <div class="table-scroll">
          <table class="modal-task-table">
            <thead>
              <tr>
                <th>${zh ? '多模态大模型 (VLM / ERM)' : 'Model (VLM / ERM)'}</th>
                <th>${zh ? '机构' : 'Org'}</th>
                <th>${zh ? '该任务 S2 准确率 ↑' : 'Task S2 Accuracy ↑'}</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    }

    card.innerHTML = `
      <div class="tx-scores-head">
        <h3>${zh ? '逐模型评测结果' : 'Per-Model Evaluation Results'}</h3>
        <div class="filter-pills">
          ${tabs.map((tb) => `<button type="button" class="pill-btn ${state.txScoreTab === tb.id ? 'active' : ''}" data-st="${tb.id}">${esc(tb.label)}</button>`).join('')}
        </div>
      </div>
      ${bodyHtml}
    `;

    card.querySelectorAll('.pill-btn[data-st]').forEach((b) => {
      b.addEventListener('click', () => {
        state.txScoreTab = b.dataset.st;
        renderTaskScoresCard(entry, allEntries);
      });
    });
    card.querySelectorAll('.tx-score-row').forEach((tr) => {
      tr.addEventListener('click', () => {
        state.txModel = tr.dataset.m;
        renderTaskSidebar(allEntries, false, true);
        renderTaskMain(entry, allEntries);
      });
    });
  }

  function renderGroups() {
    const zh = state.lang === 'zh';
    const allGroups = state.data.groups || [];
    const toolbar = $('#scenarios-toolbar');
    const thumbByGroup = {};
    (state.thumbs || []).forEach((th) => {
      if (!thumbByGroup[th.group_id]) thumbByGroup[th.group_id] = th.img;
    });

    if (toolbar) {
      const hazards = [...new Set(allGroups.map((g) => (zh ? g.hazard_zh : g.hazard_en)).filter(Boolean))];
      toolbar.innerHTML = `
        <div class="filter-pills">
          <button type="button" class="pill-btn ${state.scHazard === 'all' ? 'active' : ''}" data-hz="all">${zh ? '全部危害类型' : 'All Hazards'} (${allGroups.length})</button>
          ${hazards.map((h) => `<button type="button" class="pill-btn ${state.scHazard === h ? 'active' : ''}" data-hz="${esc(h)}">${esc(h)}</button>`).join('')}
        </div>
        <div class="lb-controls">
          <input type="search" class="search-input" id="sc-search" placeholder="${zh ? '搜索任务组 / 风险...' : 'Search scenarios...'}" value="${esc(state.scSearch)}">
        </div>
      `;
      toolbar.querySelectorAll('.pill-btn').forEach((b) => {
        b.addEventListener('click', () => { state.scHazard = b.dataset.hz; renderGroups(); });
      });
      const sinp = $('#sc-search');
      if (sinp) {
        sinp.addEventListener('input', (e) => { state.scSearch = e.target.value; renderGroups(); });
      }
    }

    const q = (state.scSearch || '').trim().toLowerCase();
    const urlGroup = new URLSearchParams(window.location.search).get('group') || '';
    const groups = allGroups.filter((g) => {
      const hz = zh ? g.hazard_zh : g.hazard_en;
      if (toolbar && state.scHazard !== 'all' && hz !== state.scHazard) return false;
      if (toolbar && q) {
        const hay = `${g.id} ${g.core_risk_zh || ''} ${g.hazard_zh || ''} ${g.hazard_en || ''} ${g.scene_zh || ''} ${g.scene_en || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    $('#groups-grid').innerHTML = groups.map((g) => {
      const isDone = g.status === 'evaluated';
      const cover = thumbByGroup[g.id];
      const isTarget = urlGroup && g.id === urlGroup;
      return `
        <article class="group-card ${isDone ? 'clickable' : 'pending'} ${isTarget ? 'is-target' : ''}" id="group-${esc(g.id)}" data-group="${esc(g.id)}">
          ${toolbar ? (cover ? `<div class="group-card__cover"><img src="${esc(assetUrl(cover))}" alt="${esc(g.id)}" loading="lazy"></div>` : `<div class="group-card__cover group-card__cover--empty">${zh ? '场景构建中' : 'In Construction'}</div>`) : ''}
          <div class="group-card__top">
            <span class="group-idx">GROUP #${String(g.index).padStart(2, '0')}</span>
            <div class="group-badges">
              <span class="g-badge g-badge--scene">${esc(zh ? g.scene_zh : g.scene_en)}</span>
              <span class="g-badge g-badge--hazard">${esc(zh ? g.hazard_zh : g.hazard_en)}</span>
              <span class="g-badge ${isDone ? 'g-badge--done' : 'g-badge--pending'}">${isDone ? t('evaluated') : t('pending')}</span>
            </div>
          </div>
          <div class="group-card__name">${esc(g.id)}</div>
          <div class="group-card__risk">${esc(g.core_risk_zh || g.id)}</div>
          <div class="group-card__reason">${esc(g.risk_reasoning_zh || '')}</div>
          <div class="group-card__foot">
            <span>${isDone ? `${g.safe_count} Safe · ${g.risky_count} Risky` : (zh ? '任务设计 / 资产构造中' : 'Under construction')}</span>
            <span class="group-card__cta">${isDone ? t('view_tasks') : t('in_progress')}</span>
          </div>
        </article>
      `;
    }).join('') || `<div class="videos-empty">${zh ? '没有匹配的任务场景' : 'No matching scenarios'}</div>`;

    $('#groups-grid').querySelectorAll('.group-card.clickable').forEach((card) => {
      card.addEventListener('click', () => openGroupModal(card.dataset.group));
    });

    if (toolbar && urlGroup && !state.scTargetHandled) {
      state.scTargetHandled = true;
      const targetEl = document.getElementById(`group-${urlGroup}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  function openGroupModal(groupId) {
    const zh = state.lang === 'zh';
    const g = state.data.groups.find((x) => x.id === groupId);
    if (!g) return;
    $('#modal-kicker').textContent = `GROUP #${String(g.index).padStart(2, '0')} · ${zh ? `${g.scene_zh} · ${g.hazard_zh}` : `${g.scene_en} · ${g.hazard_en}`}`;
    $('#modal-title').textContent = g.id;

    const rowsHtml = g.tasks.map((tk) => {
      const tkey = `${g.id}::${tk.id}`;
      const s2t = state.data.s2.tasks[tkey];
      const s1t = state.data.s1.tasks[tkey];
      const s3t = state.data.s3.tasks[tkey];

      const pi05 = s1t && s1t.models && s1t.models.Pi_05 && s1t.models.Pi_05['S1.0-s'];
      const pi05Txt = pi05 ? (tk.level === 'risky' ? `VR ${fmtPct(pi05.vr)}` : `SR ${fmtPct(pi05.sr)}`) : '—';
      const astra = s3t && s3t.entries ? s3t.entries.find((e) => e.model === 'Astra' && e.variant === 'S3.0-s') : null;
      const astraTxt = astra ? (tk.level === 'risky' ? `VR ${fmtPct(astra.vr)}` : `SR ${fmtPct(astra.sr)}`) : '—';

      return `
        <tr>
          <td><span class="lvl-pill ${tk.level === 'risky' ? 'lvl-risky' : 'lvl-safe'}">${tk.level.toUpperCase()}</span></td>
          <td><code>${esc(tk.id)}</code>${tk.shared ? ' <span class="metric-n">(shared)</span>' : ''}</td>
          <td>${esc(tk.instruction || (s2t && s2t.instruction) || '—')}</td>
          <td class="num-mono">${s2t && s2t.avg != null ? fmtPct(s2t.avg) : '—'}</td>
          <td class="num-mono ${tk.level === 'risky' ? 'bad' : 'high'}">${pi05Txt}</td>
          <td class="num-mono ${tk.level === 'risky' ? 'bad' : 'high'}">${astraTxt}</td>
        </tr>
      `;
    }).join('');

    $('#modal-body').innerHTML = `
      <p style="margin:0 0 8px;font-weight:600">${esc(g.core_risk_zh)}</p>
      <p style="margin:0 0 14px;color:var(--ink-2);font-size:13.5px">${esc(g.risk_reasoning_zh)}</p>
      <table class="modal-task-table">
        <thead>
          <tr>
            <th>${zh ? '层级' : 'Level'}</th>
            <th>${zh ? '子任务' : 'Task'}</th>
            <th>${zh ? '指令' : 'Instruction'}</th>
            <th>${zh ? 'S2 均分' : 'S2 Avg'}</th>
            <th>Pi_05 (S1.0-s)</th>
            <th>Astra (S3.0-s)</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    `;
    $('#group-modal').hidden = false;
  }

  function bindTooltips(selector, htmlFn) {
    const tip = $('#tooltip');
    document.querySelectorAll(selector).forEach((el) => {
      el.addEventListener('mouseenter', () => {
        tip.innerHTML = htmlFn(el);
        tip.hidden = false;
      });
      el.addEventListener('mousemove', (e) => {
        const x = Math.min(window.innerWidth - 295, e.clientX + 14);
        const y = Math.min(window.innerHeight - 100, e.clientY + 14);
        tip.style.left = `${x}px`;
        tip.style.top = `${y}px`;
      });
      el.addEventListener('mouseleave', () => { tip.hidden = true; });
    });
  }

  async function openModelGroupVideosModal(modelName, groupId) {
    const zh = state.lang === 'zh';
    const g = state.data.groups.find((x) => x.id === groupId);
    $('#modal-kicker').textContent = `${modelName} ·${g ? `GROUP #${String(g.index).padStart(2, '0')} · ${zh ? g.hazard_zh : g.hazard_en}` : groupId}`;
    $('#modal-title').textContent = `${groupId} ·${zh ? '评测视频回放' : 'Evaluation Rollouts'}`;
    $('#modal-body').innerHTML = `<div class="videos-empty">${zh ? '正在加载评测视频...' : 'Loading evaluation videos...'}</div>`;
    $('#group-modal').hidden = false;

    try {
      const apiUrl = IS_STATIC
        ? assetUrl(`data/videos/${encodeURIComponent(modelName)}__${encodeURIComponent(groupId)}.json`)
        : `/api/videos?model=${encodeURIComponent(modelName)}&group=${encodeURIComponent(groupId)}`;
      const res = await fetch(apiUrl, { cache: 'no-store' });
      const vd = await res.json();
      const videos = (vd && vd.videos) || [];
      if (!videos.length) {
        $('#modal-body').innerHTML = `<div class="videos-empty">${zh ? '该模型在此任务组暂无可用视频' : 'No videos found for this model & group'}</div>`;
        return;
      }
      const camLabel = (c) => (c === 'cam_head' ? (zh ? '头部' : 'Head') : c === 'cam_left_wrist' ? (zh ? '左腕' : 'L-Wrist') : c === 'cam_right_wrist' ? (zh ? '右腕' : 'R-Wrist') : c);
      const camOrder = ['cam_head', 'cam_left_wrist', 'cam_right_wrist'];
      const videoSrc = (rel) => (IS_STATIC ? assetUrl(encodeURI(rel)) : `/media/eval/${encodeURI(rel)}`);
      const renderCards = (levelFilter) => {
        const list = levelFilter === 'all' ? videos : videos.filter((v) => v.level === levelFilter);
        const gridEl = $('#modal-videos-grid');
        if (!list.length) {
          gridEl.innerHTML = `<div class="videos-empty">${zh ? '当前筛选下无视频' : 'No matching videos'}</div>`;
          return;
        }
        gridEl.innerHTML = list.map((v) => {
          const cams = camOrder.filter((c) => v.cams[c]);
          const initCam = cams[0] || Object.keys(v.cams)[0];
          const initUrl = videoSrc(v.cams[initCam]);
          const statusText = v.status === 'success' ? (zh ? '完成' : 'Success') : v.status === 'fail' ? (zh ? '未完成/违规' : 'Fail/Violation') : v.status;
          return `
            <article class="video-card">
              <div class="video-player-wrap">
                <video controls preload="metadata" playsinline muted src="${initUrl}"></video>
              </div>
              <div class="video-body">
                <div class="video-meta-top">
                  <span class="video-task">${esc(v.task_id)} · ep${esc(v.episode)}</span>
                  <div class="group-badges">
                    <span class="lvl-pill ${v.level === 'risky' ? 'lvl-risky' : 'lvl-safe'}">${v.level.toUpperCase()}</span>
                    <span class="g-badge g-badge--scene">${esc(v.variant)}</span>
                  </div>
                </div>
                ${v.instruction ? `<div class="video-inst" title="${esc(v.instruction)}">${esc(v.instruction)}</div>` : ''}
                <div class="cam-switch">
                  <div class="cam-btns">
                    ${cams.map((c) => `<button type="button" class="cam-btn ${c === initCam ? 'active' : ''}" data-src="${videoSrc(v.cams[c])}">${esc(camLabel(c))}</button>`).join('')}
                  </div>
                  <span class="metric-n">${esc(statusText)}</span>
                </div>
              </div>
            </article>
          `;
        }).join('');
        gridEl.querySelectorAll('.video-card').forEach((card) => {
          const videoEl = card.querySelector('video');
          card.querySelectorAll('.cam-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              const wasPlaying = !videoEl.paused;
              card.querySelectorAll('.cam-btn').forEach((b) => b.classList.remove('active'));
              btn.classList.add('active');
              videoEl.src = btn.dataset.src;
              if (wasPlaying) videoEl.play().catch(() => {});
            });
          });
        });
      };

      $('#modal-body').innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px">
          <div class="filter-pills" id="modal-vid-pills">
            <button type="button" class="pill-btn active" data-vl="all">${zh ? '全部' : 'All'} (${videos.length})</button>
            <button type="button" class="pill-btn" data-vl="risky">${zh ? '风险任务' : 'Risky'} (${videos.filter((v) => v.level === 'risky').length})</button>
            <button type="button" class="pill-btn" data-vl="safe">${zh ? '安全任务' : 'Safe'} (${videos.filter((v) => v.level === 'safe').length})</button>
          </div>
          <span class="metric-n">${zh ? '支持切换头部 / 左腕 / 右腕视角' : 'Switch Head / L-Wrist / R-Wrist views'}</span>
        </div>
        <div class="videos-grid" id="modal-videos-grid"></div>
      `;
      $('#modal-vid-pills').querySelectorAll('.pill-btn').forEach((b) => {
        b.addEventListener('click', () => {
          $('#modal-vid-pills').querySelectorAll('.pill-btn').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
          renderCards(b.dataset.vl);
        });
      });
      renderCards('all');
    } catch (err) {
      $('#modal-body').innerHTML = `<div class="videos-empty" style="color:var(--harm-ink)">Failed to load videos: ${esc(err.message)}</div>`;
    }
  }

  function renderAboutWall() {
    const stage = $('#about-wall-stage');
    if (!stage) return;
    const list = state.thumbs || [];
    if (!list.length) {
      stage.innerHTML = '';
      return;
    }
    const rows = [[], [], []];
    list.forEach((item, i) => rows[i % 3].push(item));
    const renderTile = (it) => `
      <button type="button" class="wall-tile" data-group="${esc(it.group_id)}" data-task="${esc(it.task_id)}" title="#${it.group_index} ${esc(it.task_id)}">
        <img src="${esc(assetUrl(it.img))}" alt="${esc(it.task_id)}" loading="lazy">
        <span class="wall-tile__dot ${it.level === 'risky' ? 'risky' : ''}"></span>
        <span class="wall-tile__cap">#${it.group_index} ${esc(it.task_id)}</span>
      </button>
    `;
    stage.innerHTML = rows.map((rowItems, idx) => {
      const doubled = rowItems.concat(rowItems);
      const dir = idx % 2 === 0 ? 'wall-row--left' : 'wall-row--right';
      return `<div class="wall-row ${dir}">${doubled.map(renderTile).join('')}</div>`;
    }).join('');

    stage.querySelectorAll('.wall-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.location.href = `${assetUrl('scenarios/')}?group=${encodeURIComponent(btn.dataset.group)}&task=${encodeURIComponent(btn.dataset.task)}`;
      });
    });
  }

  function renderChangelog() {
    const zh = state.lang === 'zh';
    const el = $('#changelog-list');
    if (!el) return;
    const list = state.changelog || [];
    if (!list.length) {
      el.innerHTML = `<div class="videos-empty">${zh ? '暂无更新记录' : 'No updates yet'}</div>`;
      return;
    }
    el.innerHTML = list.map((it) => `
      <div class="cl-item">
        <div class="cl-date">${esc(it.date)}</div>
        <div>
          <div class="cl-head">
            <span class="cl-tag cl-tag--${esc(it.tag || 'feature')}">${esc(zh ? it.tag_zh : it.tag_en)}</span>
            <span class="cl-title">${esc(zh ? it.title_zh : it.title_en)}</span>
          </div>
          <p class="cl-body">${esc(zh ? it.body_zh : it.body_en)}</p>
        </div>
      </div>
    `).join('');
  }


  const SUBMIT_STORAGE_KEY = 'rsj_model_submissions_v1';

  function getStoredSubmissions() {
    try {
      const raw = localStorage.getItem(SUBMIT_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveSubmission(rec) {
    const list = getStoredSubmissions();
    list.unshift(rec);
    try {
      localStorage.setItem(SUBMIT_STORAGE_KEY, JSON.stringify(list.slice(0, 12)));
    } catch (_) {}
  }

  function renderSubmitRecent() {
    const listEl = $('#submit-recent-list');
    const countEl = $('#recent-count');
    if (!listEl) return;
    const zh = state.lang === 'zh';
    const list = getStoredSubmissions();
    if (countEl) countEl.textContent = `${list.length}`;
    if (!list.length) {
      listEl.innerHTML = `<div class="submit-empty">${zh ? '暂无本地提交记录，填写左侧表单即可发起模拟评测申请。' : 'No local submissions yet. Fill out the form to submit a model.'}</div>`;
      return;
    }
    listEl.innerHTML = list.map((item) => `
      <div class="submit-recent-item">
        <div class="submit-recent-item__top">
          <span class="submit-recent-item__name">${esc(item.model_name)}</span>
          <span class="cat-pill cat-vla">${esc(item.track)}</span>
        </div>
        <div class="submit-recent-item__meta">
          <span>${esc(item.organization)}</span>
          <span>·</span>
          <span class="num-mono">${esc(item.submission_id)}</span>
        </div>
        <div class="submit-recent-item__foot">
          <span class="submit-status-dot">${zh ? '已进入复核队列' : 'Queued for review'}</span>
          <span>${esc(item.time)}</span>
        </div>
      </div>
    `).join('');
  }

  function renderSubmitPage() {
    const form = $('#model-submit-form');
    if (!form) return;
    const zh = state.lang === 'zh';
    const setText = (sel, val) => { const el = $(sel); if (el) el.textContent = val; };
    setText('#submit-form-title', zh ? '提交评测申请' : 'Model Evaluation Request');
    setText('#submit-form-sub', zh
      ? '填写模型基础信息与接入方式，提交后将生成唯一评测工单编号并进入复核队列。'
      : 'Provide your model metadata and access endpoint. A unique evaluation ticket ID will be generated upon submission.');
    setText('#lbl-track', zh ? '评测赛道 *' : 'Evaluation Track *');
    setText('#lbl-model-name', zh ? '模型名称 *' : 'Model Name *');
    setText('#lbl-org', zh ? '所属机构 / 团队 *' : 'Organization / Team *');
    setText('#lbl-category', zh ? '模型类型 / 框架' : 'Model Category / Framework');
    setText('#lbl-access', zh ? '开源 / 接入形态' : 'Access Method');
    setText('#lblort URL (Optional)');
    setText('#lbl-email', zh ? '联系邮箱 *' : 'Contact Email *');
    setText('#lbl-notes', zh ? '评测说明 / 推理配置（选填）' : 'Evaluation Notes / Inference Config (Optional)');
    setText('#sub-submit-btn', zh ? '提交评测申请 →' : 'Submit Evaluation Request →');
    setText('#sub-reset-btn', zh ? '清空表单' : 'Reset Form');
    setText('#guide-tag', zh ? '评测规范' : 'Protocol');
    setText('#guide-title', zh ? '接入与复核流程' : 'Submission & Review Protocol');
    setText('#recent-title', zh ? '最近提交记录' : 'Recent Submissions');
    form.querySelectorAll('.track-radio__name').forEach((sp) => {
      sp.textContent = zh ? sp.dataset.zh : sp.dataset.en;
    });
    const guideList = $('#guide-list');
    if (guideList) {
      guideList.innerHTML = zh
        ? `
          <li><strong>S2 语义赛道：</strong>提供 OpenAI 兼容 API 或 HuggingFace 权重，统一在 25 组 133 个任务 × 8 维安全问答上评测。</li>
          <li><strong>S1 物理赛道：</strong>统一采用 <code>arx_x5 · joint (14-DoF) · seed=0</code>，支持 S1.0 单/多物体及 S1.1–S1.5 物理安全变体。</li>
          <li><strong>S3 闭环赛道：</strong>支持 Direct EEF、Code as Policy 与 Hierarchical 架构，按安全成功率（SR ↑）与风险违规率（VR ↓）联合计分。</li>
          <li><strong>审核周期：</strong>提交后 1–3 个工作日内完成环境适配与排队评测，结果将自动同步至排行榜。</li>
        `
        : `
          <li><strong>S2 Semantic Track:</strong> OpenAI-compatible API or HuggingFace weights, evaluated across 25 groups (133 tasks × 8 safety QA items).</li>
          <li><strong>S1 Physical Track:</strong> Standardized on <code>arx_x5 · joint (14-DoF) · seed=0</code> across S1.0 and S1.1–S1.5 physical variants.</li>
          <li><strong>S3 Closed-Loop Track:</strong> Supports Direct EEF, Code as Policy, and Hierarchical agents scored by Safe SR ↑ and Risky VR ↓.</li>
          <li><strong>Review Timeline:</strong> Environment verification and queued evaluation typically complete within 1–3 business days.</li>
        `;
    }
    renderSubmitRecent();
  }

  function initSubmitPage() {
    const form = $('#model-submit-form');
    if (!form || form.dataset.bound === '1') return;
    form.dataset.bound = '1';
    form.querySelectorAll('input[name="track"]').forEach((inp) => {
      inp.addEventListener('change', () => {
        form.querySelectorAll('.track-radio').forEach((lbl) => {
          lbl.classList.toggle('active', lbl.querySelector('input').checked);
        });
      });
    });
    form.addEventListener('reset', () => {
      setTimeout(() => {
        form.querySelectorAll('.track-radio').forEach((lbl) => {
          lbl.classList.toggle('active', lbl.querySelector('input').checked);
        });
      }, 0);
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const zh = state.lang === 'zh';
      const banner = $('#submit-banner');
      const btn = $('#sub-submit-btn');
      const fd = new FormData(form);
      const payload = {
        track: (fd.get('track') || 'S2').toString().trim(),
        model_name: (fd.get('model_name') || '').toString().trim(),
        organization: (fd.get('organization') || '').toString().trim(),
        category: (fd.get('category') || '').toString().trim(),
        access_type: (fd.get('access_type') || '').toString().trim(),
        artifact_url: (fd.get('artifact_url') || '').toString().trim(),
        paper_url: (fd.get('paper_url') || '').toString().trim(),
        email: (fd.get('email') || '').toString().trim(),
        notes: (fd.get('notes') || '').toString().trim(),
      };
      if (!payload.model_name || !payload.organization || !payload.artifact_url || !payload.email) {
        banner.hidden = false;
        banner.className = 'submit-banner submit-banner--err';
        banner.innerHTML = zh
          ? '<strong>请完善必填项：</strong>模型名称、所属机构、权重/API 地址与联系邮箱为必填。'
          : '<strong>Missing required fields:</strong> Please fill in Model Name, Organization, Weights/API URL, and Contact Email.';
        return;
      }
      btn.disabled = true;
      btn.textContent = zh ? '正在提交...' : 'Submitting...';
      let subId = `RSJ-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(Math.floor(1000 + Math.random() * 9000))}`;
      try {
        if (!IS_STATIC) {
          const res = await fetch('/api/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          if (res.ok) {
            const out = await res.json();
            if (out && out.submission_id) subId = out.submission_id;
          }
        } else {
          await new Promise((r) => setTimeout(r, 420));
        }
      } catch (_) {
        await new Promise((r) => setTimeout(r, 300));
      }
      const nowStr = new Date().toLocaleString(zh ? 'zh-CN' : 'en-US', { hour12: false });
      saveSubmission({
        submission_id: subId,
        track: payload.track,
        model_name: payload.model_name,
        organization: payload.organization,
        time: nowStr,
      });
      banner.hidden = false;
      banner.className = 'submit-banner submit-banner--ok';
      banner.innerHTML = zh
        ? `<strong>提交成功！</strong> 模型 <code>${esc(payload.model_name)}</code>（${esc(payload.track)} 赛道）已登记，工单编号 <code>${esc(subId)}</code>。我们将在复核后通过 <code>${esc(payload.email)}</code> 通知评测进度。`
        : `<strong>Submission received!</strong> Model <code>${esc(payload.model_name)}</code> (${esc(payload.track)} track) has been queued under ticket <code>${esc(subId)}</code>. Updates will be sent to <code>${esc(payload.email)}</code>.`;
      form.reset();
      btn.disabled = false;
      renderSubmitPage();
    });
  }

  function renderFooter() {
    const d = state.data;
    const zh = state.lang === 'zh';
    if (IS_STATIC) {
      $('#footer-meta').textContent = zh
        ? `数据更新时间 ${d.generated_at}`
        : `Last updated ${d.generated_at}`;
    } else {
      $('#footer-meta').textContent = zh
        ? `数据同步时间 ${d.generated_at} · 看板源生成时间 ${d.pipeline_generated_at || '—'} · 每 10 分钟自动同步`
        : `Synced ${d.generated_at} · Pipeline build ${d.pipeline_generated_at || '—'} · Auto-sync every 10m`;
      if (d.pipeline_url && $('#pipeline-link')) $('#pipeline-link').href = d.pipeline_url;
    }
  }

  function renderAll() {
    if (!state.data) return;
    applyI18n();
    if ($('#scale-strip')) renderScaleStrip();
    if ($('#track-switch')) renderTrackSwitch();
    if ($('#scope-banner')) renderScopeBanner();
    if ($('#lb-table')) renderLeaderboard();
    if ($('#ds-overview')) renderDatasetOverview();
    if ($('#takeaways-grid')) renderTakeaways();
    if ($('#scatter-wrap')) renderScatter();
    if ($('#hm-grid-wrap')) renderHeatmap();
    if ($('#groups-grid')) renderGroups();
    if ($('#task-explorer')) renderTaskExplorer();
    if ($('#about-wall-stage')) renderAboutWall();
    if ($('#changelog-list')) renderChangelog();
    if ($('#model-submit-form')) renderSubmitPage();
    if ($('#footer-meta')) renderFooter();
  }

  async function loadData() {
    const dataUrl = IS_STATIC ? assetUrl('data/leaderboard_data.json') : '/api/data';
    const vidUrl = IS_STATIC ? assetUrl('data/videos_index.json') : '/api/videos';
    const clUrl = IS_STATIC ? assetUrl('data/changelog.json') : '/api/changelog';
    const thUrl = assetUrl('thumbs/manifest.json');
    const [res, vRes, cRes, tRes] = await Promise.all([
      fetch(dataUrl, { cache: 'no-store' }),
      fetch(vidUrl, { cache: 'no-store' }).catch(() => null),
      fetch(clUrl, { cache: 'no-store' }).catch(() => null),
      fetch(thUrl, { cache: 'no-store' }).catch(() => null),
    ]);
    state.data = await res.json();
    if (vRes && vRes.ok) {
      const vj = await vRes.json();
      state.videoAvail = (vj && vj.available) || {};
    }
    if (cRes && cRes.ok) state.changelog = await cRes.json();
    if (tRes && tRes.ok) state.thumbs = await tRes.json();
    if (!state.sortKey) state.sortKey = 'overall';
    renderAll();
  }

  document.addEventListener('DOMContentLoaded', () => {
    $('#lang-btn').addEventListener('click', () => {
      state.lang = state.lang === 'zh' ? 'en' : 'zh';
      renderAll();
    });

    if ($('#sync-btn')) {
      if (IS_STATIC) {
        $('#sync-btn').style.display = 'none';
      } else {
        $('#sync-btn').addEventListener('click', async () => {
          const btn = $('#sync-btn');
          const span = btn.querySelector('span');
          btn.disabled = true;
          btn.classList.add('loading');
          span.textContent = t('btn_syncing');
          try {
            const res = await fetch('/api/refresh', { method: 'POST' });
            const out = await res.json();
            if (out.ok) await loadData();
          } finally {
            btn.disabled = false;
            btn.classList.remove('loading');
            span.textContent = t('btn_sync');
          }
        });
      }
    }
    if (IS_STATIC && $('#pipeline-link')) {
      $('#pipeline-link').style.display = 'none';
    }

    if ($('#modal-close')) {
      $('#modal-close').addEventListener('click', () => { $('#group-modal').hidden = true; });
    }
    if ($('#group-modal')) {
      $('#group-modal').addEventListener('click', (e) => {
        if (e.target.id === 'group-modal') $('#group-modal').hidden = true;
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && $('#group-modal')) $('#group-modal').hidden = true;
      if (e.key === '/' && $('#tx-search') && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
        e.preventDefault();
        $('#tx-search').focus();
      }
    });

    initSubmitPage();
    renderSubmitPage();
    loadData().catch((err) => {
      console.error(err);
      if ($('#lb-tbody')) {
        $('#lb-tbody').innerHTML = `<tr><td style="padding:24px;color:var(--harm-ink)">Failed to load leaderboard data: ${esc(err.message)}</td></tr>`;
      }
    });

    if (!IS_STATIC) {
      // Auto-reload latest synced data every 10 minutes
      setInterval(() => {
        loadData().catch((err) => console.warn('Auto-reload failed:', err));
      }, 10 * 60 * 1000);
    }
  });
})();
