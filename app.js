// 青禾 · 校园海报集 —— 交互逻辑（原生 JS，无依赖）
"use strict";

// 活动数据：图片均为本地 SVG（assets/posters/），离线可用
const POSTERS = [
  { id: 1,  title: "春日樱花节",       category: "校园节日", date: "03.28", fullDate: "2026年3月28日 14:00", location: "樱花大道",       img: "assets/posters/poster-01.svg", c1: "#f78fb3", c2: "#ffd6e0", desc: "樱花盛放的季节，赏花、市集与汉服巡游轮番上演，共赴一场春日的浪漫之约。" },
  { id: 2,  title: "中秋湖畔灯会",     category: "校园节日", date: "09.21", fullDate: "2026年9月21日 18:30", location: "湖畔广场",       img: "assets/posters/poster-02.svg", c1: "#f12711", c2: "#f5af19", desc: "赏花灯、猜灯谜、品月饼，在明月映照的湖畔，共度温馨团圆的中秋之夜。" },
  { id: 3,  title: "新年跨年晚会",     category: "校园节日", date: "12.31", fullDate: "2026年12月31日 19:30", location: "大学生活动中心", img: "assets/posters/poster-03.svg", c1: "#2b1055", c2: "#7597de", desc: "烟花、游园与舞台演出精彩不断，和伙伴一起倒数，迎接崭新的一年。" },
  { id: 4,  title: "校园歌手大赛",     category: "音乐艺术", date: "04.20", fullDate: "2026年4月20日 18:30", location: "音乐厅",         img: "assets/posters/poster-04.svg", c1: "#ff6a88", c2: "#ff99ac", desc: "全校歌唱爱好者同台竞技，用声音点亮舞台，唱响属于青春的嘹亮强音。" },
  { id: 5,  title: "春之声交响音乐会", category: "音乐艺术", date: "05.15", fullDate: "2026年5月15日 19:00", location: "大礼堂",         img: "assets/posters/poster-05.svg", c1: "#4b6cb7", c2: "#182848", desc: "校交响乐团倾情演绎中外经典曲目，为你献上一场高雅动人的音乐盛宴。" },
  { id: 6,  title: "话剧之夜《雷雨》", category: "音乐艺术", date: "05.08", fullDate: "2026年5月8日 19:30",  location: "大礼堂",         img: "assets/posters/poster-06.svg", c1: "#232526", c2: "#414345", desc: "经典话剧《雷雨》重现舞台，感受曹禺笔下的家族悲欢与人性深处的张力。" },
  { id: 7,  title: "摄影社作品展",     category: "社团文化", date: "10.12", fullDate: "2026年10月12日 10:00", location: "图书馆一层展厅", img: "assets/posters/poster-07.svg", c1: "#8e2de2", c2: "#4a00e0", desc: "用镜头定格光影瞬间，展出社员年度优秀摄影作品，欢迎前来观展交流。" },
  { id: 8,  title: "动漫社 Cosplay 之夜", category: "社团文化", date: "10.30", fullDate: "2026年10月30日 19:00", location: "大学生活动中心", img: "assets/posters/poster-08.svg", c1: "#ff5f6d", c2: "#ffc371", desc: "Cosplay 展示、宅舞表演与同好交流，一起点燃属于二次元的欢乐之夜。" },
  { id: 9,  title: "书法社雅集",       category: "社团文化", date: "11.22", fullDate: "2026年11月22日 14:00", location: "人文楼中庭",     img: "assets/posters/poster-09.svg", c1: "#d3b88c", c2: "#8b5e3c", desc: "挥毫泼墨、以笔会友，现场书写春联与团扇，在墨香中感受传统文化之美。" },
  { id: 10, title: "秋季校运会",       category: "体育运动", date: "10.18", fullDate: "2026年10月18日 08:30", location: "东区田径场",     img: "assets/posters/poster-10.svg", c1: "#ee0979", c2: "#ff6a00", desc: "为期两天的校运会设有田径与趣味项目，为奋力拼搏的运动健儿加油助威。" },
  { id: 11, title: "篮球争霸赛",       category: "体育运动", date: "11.05", fullDate: "2026年11月5日 16:00",  location: "灯光篮球场",     img: "assets/posters/poster-11.svg", c1: "#f7971e", c2: "#ffd200", desc: "各学院代表队强强对话，热血对抗，一决高下，见证校园篮球之王的诞生。" },
  { id: 12, title: "绿茵足球联赛",     category: "体育运动", date: "09.28", fullDate: "2026年9月28日 15:30", location: "西区足球场",     img: "assets/posters/poster-12.svg", c1: "#11998e", c2: "#38ef7d", desc: "多轮循环赛制，比拼脚下技术与团队默契，欢迎到场为绿茵球员呐喊助威。" },
  { id: 13, title: "志愿者协会招募",   category: "志愿公益", date: "09.12", fullDate: "2026年9月12日 11:00", location: "中央广场",       img: "assets/posters/poster-13.svg", c1: "#56ab2f", c2: "#a8e063", desc: "加入志愿者协会，用行动传递温暖，在服务他人中收获成长与真挚的友谊。" },
  { id: 14, title: "无偿献血公益行",   category: "志愿公益", date: "06.14", fullDate: "2026年6月14日 09:00", location: "校医院门前",     img: "assets/posters/poster-14.svg", c1: "#eb3349", c2: "#f45c43", desc: "挽起袖子献出爱心，用热血为生命接力，做一名有温度、有担当的校园人。" },
  { id: 15, title: "支教助学义卖",     category: "志愿公益", date: "04.08", fullDate: "2026年4月8日 10:00",  location: "中央广场",       img: "assets/posters/poster-15.svg", c1: "#f7971e", c2: "#ffd200", desc: "义卖所得全部用于乡村支教，买一份手作好物，圆孩子们一个读书的梦想。" },
  { id: 16, title: "人工智能前沿讲座", category: "学术科技", date: "09.18", fullDate: "2026年9月18日 14:00", location: "图书馆报告厅",   img: "assets/posters/poster-16.svg", c1: "#141e30", c2: "#243b55", desc: "知名学者解读大模型与人工智能发展趋势，带你走近前沿科技，洞见未来。" },
  { id: 17, title: "新能源科技论坛",   category: "学术科技", date: "10.25", fullDate: "2026年10月25日 09:00", location: "学术报告厅",     img: "assets/posters/poster-17.svg", c1: "#134e5e", c2: "#71b280", desc: "围绕新能源技术与可持续发展展开研讨，碰撞思想火花，激发绿色创新灵感。" },
  { id: 18, title: "数学建模讲座",     category: "学术科技", date: "12.10", fullDate: "2026年12月10日 15:00", location: "理科楼报告厅",   img: "assets/posters/poster-18.svg", c1: "#000428", c2: "#004e92", desc: "系统讲解数学建模的思路与方法，助力竞赛备战与科研实践，体悟逻辑之美。" }
];

const CATEGORIES = ["全部", "校园节日", "音乐艺术", "社团文化", "体育运动", "志愿公益", "学术科技"];
const PAGE_SIZE = 6;

// 分类配色（用于标签）
const CAT_STYLE = {
  "校园节日": { bg: "rgba(239,107,82,.14)",  fg: "#c9462f" },
  "音乐艺术": { bg: "rgba(155,140,201,.18)", fg: "#6f5bb5" },
  "社团文化": { bg: "rgba(111,174,90,.16)",  fg: "#4d8a3d" },
  "体育运动": { bg: "rgba(242,153,74,.18)",  fg: "#c06f18" },
  "志愿公益": { bg: "rgba(233,95,120,.16)",  fg: "#c73a58" },
  "学术科技": { bg: "rgba(74,144,226,.16)",  fg: "#2f6fb8" }
};

const state = { category: "全部", query: "", page: 1 };

// DOM
const galleryEl = document.getElementById("gallery");
const filtersEl = document.getElementById("filters");
const paginationEl = document.getElementById("pagination");
const resultCountEl = document.getElementById("resultCount");
const emptyStateEl = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");
const clearFiltersBtn = document.getElementById("clearFilters");
const eventsSection = document.getElementById("events");
const modal = document.getElementById("modal");
const modalDialog = document.getElementById("modalDialog");
const modalBody = document.getElementById("modalBody");
const modalMask = document.getElementById("modalMask");
const modalClose = document.getElementById("modalClose");

let lastFocused = null;

function esc(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function catStyle(cat) {
  return CAT_STYLE[cat] || { bg: "rgba(111,174,90,.14)", fg: "#4d8a3d" };
}

// 计算概览统计
function initStats() {
  const month = new Date().getMonth() + 1;
  const monthCount = POSTERS.filter((p) => parseInt(p.date.split(".")[0], 10) === month).length;
  document.getElementById("statTotal").textContent = POSTERS.length;
  document.getElementById("statMonth").textContent = monthCount;
  document.getElementById("statCat").textContent = CATEGORIES.length - 1;
}

// 渲染分类按钮
function renderFilters() {
  filtersEl.innerHTML = CATEGORIES.map((cat) => {
    const active = cat === state.category ? " active" : "";
    return `<button class="filter-btn${active}" type="button" data-category="${esc(cat)}" aria-pressed="${cat === state.category}">${esc(cat)}</button>`;
  }).join("");
}

// 应用分类 + 关键词，得到结果
function getResults() {
  const q = state.query.trim().toLowerCase();
  return POSTERS.filter((p) => {
    if (state.category !== "全部" && p.category !== state.category) return false;
    if (!q) return true;
    return (p.title + p.category + p.location + p.desc).toLowerCase().includes(q);
  });
}

// 单张卡片
function cardHTML(p) {
  const s = catStyle(p.category);
  return `
    <article class="card" data-id="${p.id}" tabindex="0" role="button" aria-label="查看《${esc(p.title)}》活动详情">
      <div class="card-media" style="background:linear-gradient(135deg, ${p.c1}, ${p.c2})">
        <img src="${p.img}" alt="${esc(p.title)} 活动海报" loading="lazy">
        <span class="card-badge" style="color:${s.fg}">${esc(p.category)}</span>
      </div>
      <div class="card-content">
        <h3 class="card-title">${esc(p.title)}</h3>
        <p class="card-desc">${esc(p.desc)}</p>
        <div class="card-meta">
          <span class="meta-item meta-date">${esc(p.date)}</span>
          <span class="dot"></span>
          <span class="meta-item">${esc(p.location)}</span>
        </div>
      </div>
    </article>`;
}

// 图片加载失败 → 渐变底色 + 标题占位（不出现破图标）
function attachFallback(scope) {
  scope.querySelectorAll(".card-media img, .modal-media img").forEach((img) => {
    img.addEventListener("error", () => {
      const wrap = img.parentElement;
      const card = img.closest(".card");
      const id = card ? Number(card.dataset.id) : Number(modal.dataset.id);
      const p = POSTERS.find((x) => x.id === id);
      const data = p || { c1: "#cfcabb", c2: "#a9a392", category: "", title: "", date: "" };
      wrap.innerHTML = `
        <div class="media-fallback" style="background:linear-gradient(135deg, ${data.c1}, ${data.c2})">
          <div class="fb-cat">${esc(data.category)}</div>
          <div class="fb-title">${esc(data.title)}</div>
          <div class="fb-date">${esc(data.date)}</div>
        </div>`;
    }, { once: true });
  });
}

// 结果计数
function updateCount(total) {
  let html = `共 <b>${total}</b> 场活动`;
  if (state.category !== "全部") html += ` · 分类「${esc(state.category)}」`;
  const q = state.query.trim();
  if (q) html += ` · 关键词「${esc(q)}」`;
  resultCountEl.innerHTML = html;
}

// 分页
function renderPagination(totalPages) {
  if (totalPages <= 1) { paginationEl.innerHTML = ""; return; }
  let nums = "";
  for (let i = 1; i <= totalPages; i++) {
    const active = i === state.page;
    nums += `<button class="page-btn${active ? " active" : ""}" type="button" data-page="${i}" ${active ? 'aria-current="page"' : ""} aria-label="第 ${i} 页">${i}</button>`;
  }
  paginationEl.innerHTML = `
    <button class="page-btn" type="button" data-action="prev" ${state.page <= 1 ? "disabled" : ""}>上一页</button>
    ${nums}
    <button class="page-btn" type="button" data-action="next" ${state.page >= totalPages ? "disabled" : ""}>下一页</button>`;
}

// 主渲染
function render() {
  const results = getResults();
  const total = results.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (state.page > totalPages) state.page = totalPages;

  updateCount(total);
  searchClear.hidden = !state.query.trim();

  if (total === 0) {
    galleryEl.innerHTML = "";
    paginationEl.innerHTML = "";
    emptyStateEl.hidden = false;
    return;
  }
  emptyStateEl.hidden = true;

  const start = (state.page - 1) * PAGE_SIZE;
  const pageItems = results.slice(start, start + PAGE_SIZE);
  galleryEl.innerHTML = pageItems.map(cardHTML).join("");
  attachFallback(galleryEl);
  renderPagination(totalPages);
}

function scrollToEvents() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  eventsSection.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

// 详情弹窗 —— 打开
function openModal(id) {
  const p = POSTERS.find((x) => x.id === id);
  if (!p) return;
  lastFocused = document.activeElement;
  modal.dataset.id = String(id);
  const s = catStyle(p.category);
  modalBody.innerHTML = `
    <div class="modal-media" style="background:linear-gradient(135deg, ${p.c1}, ${p.c2})">
      <img src="${p.img}" alt="${esc(p.title)} 活动海报">
    </div>
    <div class="modal-content">
      <span class="card-badge" style="background:${s.bg};color:${s.fg}">${esc(p.category)}</span>
      <h2 id="modalTitle">${esc(p.title)}</h2>
      <ul class="modal-meta">
        <li><span class="k">时间</span><span>${esc(p.fullDate)}</span></li>
        <li><span class="k">地点</span><span>${esc(p.location)}</span></li>
        <li><span class="k">类别</span><span>${esc(p.category)}</span></li>
      </ul>
      <p class="modal-desc" id="modalDesc">${esc(p.desc)}</p>
    </div>`;
  attachFallback(modalBody);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

// 详情弹窗 —— 关闭
function closeModal() {
  if (!modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

// ---------------- 事件绑定 ----------------
filtersEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  state.category = btn.dataset.category;
  state.page = 1;
  renderFilters();
  render();
});

let searchTimer = null;
searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  state.page = 1;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(render, 140);
});
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") { e.preventDefault(); clearTimeout(searchTimer); render(); }
});
searchClear.addEventListener("click", () => {
  searchInput.value = "";
  state.query = "";
  state.page = 1;
  render();
  searchInput.focus();
});

clearFiltersBtn.addEventListener("click", () => {
  state.category = "全部";
  state.query = "";
  state.page = 1;
  searchInput.value = "";
  renderFilters();
  render();
  searchInput.focus();
});

paginationEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".page-btn");
  if (!btn || btn.disabled) return;
  if (btn.dataset.action === "prev") {
    if (state.page > 1) state.page--;
  } else if (btn.dataset.action === "next") {
    state.page++;
  } else if (btn.dataset.page) {
    state.page = Number(btn.dataset.page);
  }
  render();
  scrollToEvents();
});

galleryEl.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (card) openModal(Number(card.dataset.id));
});
galleryEl.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const card = e.target.closest(".card");
  if (card) { e.preventDefault(); openModal(Number(card.dataset.id)); }
});

modalClose.addEventListener("click", closeModal);
modalMask.addEventListener("click", closeModal);
// 焦点陷阱：弹窗内仅关闭按钮可聚焦，Tab 时始终停留
modal.addEventListener("keydown", (e) => {
  if (e.key === "Tab") { e.preventDefault(); modalClose.focus(); }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// 初始化
initStats();
renderFilters();
render();
