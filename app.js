// ===== 活动数据 =====
const activities = [
    {
        id: 1,
        title: "秋季迎新晚会",
        category: "文艺演出",
        date: "2026-09-20",
        location: "大学生活动中心大礼堂",
        description: "一年一度的迎新晚会，汇聚歌唱、舞蹈、话剧、器乐等精彩节目，欢迎新生加入大家庭！",
        image: "https://picsum.photos/seed/welcome-night/400/560"
    },
    {
        id: 2,
        title: "校园马拉松挑战赛",
        category: "体育赛事",
        date: "2026-10-15",
        location: "校园环形跑道",
        description: "5公里/10公里两个组别，完赛即获纪念奖牌，前三名有丰厚奖品。快来挑战自我极限！",
        image: "https://picsum.photos/seed/marathon-run/400/500"
    },
    {
        id: 3,
        title: "AI技术前沿讲座",
        category: "学术讲座",
        date: "2026-11-05",
        location: "图书馆学术报告厅",
        description: "邀请业界AI专家分享大模型最新进展与产业应用，探讨人工智能的未来发展方向。",
        image: "https://picsum.photos/seed/ai-talk/400/620"
    },
    {
        id: 4,
        title: "动漫社Cosplay嘉年华",
        category: "社团活动",
        date: "2026-10-28",
        location: "学生广场",
        description: "百名Coser齐聚校园，还原经典角色，现场投票评选最佳Cosplay，还有同人画作展销。",
        image: "https://picsum.photos/seed/cosplay-fest/400/480"
    },
    {
        id: 5,
        title: "中秋游园会",
        category: "节日庆典",
        date: "2026-09-15",
        location: "中心花园",
        description: "猜灯谜、做月饼、汉服体验、古风音乐表演，在月下共度团圆之夜，感受传统文化魅力。",
        image: "https://picsum.photos/seed/moon-fest/400/580"
    },
    {
        id: 6,
        title: "校园歌手大赛决赛",
        category: "文艺演出",
        date: "2026-11-30",
        location: "体育馆主馆",
        description: "经过初赛复赛层层选拔，十强选手巅峰对决，现场观众投票决定最终冠军归属！",
        image: "https://picsum.photos/seed/singer-final/400/520"
    },
    {
        id: 7,
        title: "三人篮球联赛",
        category: "体育赛事",
        date: "2026-10-08",
        location: "室外篮球场",
        description: "以院系为单位组队参赛，半场3v3赛制，单场10分钟，淘汰赛制决出校园篮球之王。",
        image: "https://picsum.photos/seed/basketball-3v3/400/450"
    },
    {
        id: 8,
        title: "量子计算入门讲座",
        category: "学术讲座",
        date: "2026-11-12",
        location: "理工楼A301",
        description: "从量子比特到量子算法，深入浅出讲解量子计算基本原理，零基础也能听懂的前沿科普。",
        image: "https://picsum.photos/seed/quantum-talk/400/600"
    },
    {
        id: 9,
        title: "摄影社户外采风",
        category: "社团活动",
        date: "2026-10-20",
        location: "校园后山·湖畔",
        description: "金秋时节，摄影社组织户外采风活动，指导老师现场教学，优秀作品将在校内展出。",
        image: "https://picsum.photos/seed/photo-walk/400/550"
    },
    {
        id: 10,
        title: "万圣节狂欢夜",
        category: "节日庆典",
        date: "2026-10-31",
        location: "国际学院广场",
        description: "南瓜灯、变装派对、恐怖密室逃脱、糖果大派送，一起来"鬼混"吧！",
        image: "https://picsum.photos/seed/halloween-night/400/500"
    },
    {
        id: 11,
        title: "话剧《雷雨》校内公演",
        category: "文艺演出",
        date: "2026-11-18",
        location: "黑匣子剧场",
        description: "话剧社历时三个月排演经典剧目《雷雨》，全新解读曹禺先生代表作，限量售票。",
        image: "https://picsum.photos/seed/thunderstorm-play/400/630"
    },
    {
        id: 12,
        title: "校园电竞联赛·决赛",
        category: "体育赛事",
        date: "2026-11-25",
        location: "学生活动中心B1",
        description: "英雄联盟项目决赛，两支顶尖战队争夺冠军，现场大屏观赛，还有抽奖互动环节。",
        image: "https://picsum.photos/seed/esports-final/400/470"
    },
    {
        id: 13,
        title: "创业沙龙：从0到1",
        category: "学术讲座",
        date: "2026-11-08",
        location: "创新创业学院",
        description: "成功校友分享创业历程，从创意到产品到融资的完整路径，现场可提交项目BP获得点评。",
        image: "https://picsum.photos/seed/startup-talk/400/520"
    },
    {
        id: 14,
        title: "辩论赛半决赛",
        category: "社团活动",
        date: "2026-11-15",
        location: "人文楼报告厅",
        description: "辩题：人工智能是否会取代人类创造力？四支队伍唇枪舌剑，现场观众可参与提问环节。",
        image: "https://picsum.photos/seed/debate-semi/400/510"
    },
    {
        id: 15,
        title: "圣诞·新年双节晚会",
        category: "节日庆典",
        date: "2026-12-24",
        location: "大学生活动中心",
        description: "年终巨献！乐队Live、魔术表演、互动游戏、幸运抽奖，在欢笑中告别2026迎接2027！",
        image: "https://picsum.photos/seed/xmas-newyear/400/590"
    },
    {
        id: 16,
        title: "街舞Battle大赛",
        category: "文艺演出",
        date: "2026-11-22",
        location: "校园广场",
        description: "Breaking、Popping、Locking三大舞种1v1 Battle，评委打分+观众欢呼，舞出青春态度！",
        image: "https://picsum.photos/seed/street-dance/400/540"
    },
    {
        id: 17,
        title: "羽毛球公开赛",
        category: "体育赛事",
        date: "2026-11-10",
        location: "体育馆副馆",
        description: "设男单、女单、混双三个项目，面向全校师生开放报名，奖品丰富，参与即有纪念品。",
        image: "https://picsum.photos/seed/badminton-open/400/460"
    },
    {
        id: 18,
        title: "读书分享会·冬日特辑",
        category: "社团活动",
        date: "2026-12-05",
        location: "图书馆咖啡角",
        description: "本期主题：村上春树《挪威的森林》。带上你喜欢的书，在咖啡香气中分享阅读感悟。",
        image: "https://picsum.photos/seed/book-share/400/500"
    }
];

// ===== 全局状态 =====
let currentCategory = "all";
let currentPage = 1;
const ITEMS_PER_PAGE = 8;

// ===== DOM 元素 =====
const posterGrid = document.getElementById("posterGrid");
const pagination = document.getElementById("pagination");
const emptyState = document.getElementById("emptyState");
const modalOverlay = document.getElementById("modalOverlay");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");

// ===== 获取过滤后的数据 =====
function getFilteredData() {
    if (currentCategory === "all") return activities;
    return activities.filter(a => a.category === currentCategory);
}

// ===== 渲染海报卡片 =====
function renderPosters() {
    const filtered = getFilteredData();
    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

    // 修正越界页码
    if (currentPage > totalPages) currentPage = 1;

    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const pageItems = filtered.slice(start, start + ITEMS_PER_PAGE);

    if (pageItems.length === 0) {
        posterGrid.innerHTML = "";
        emptyState.style.display = "block";
        pagination.innerHTML = "";
        return;
    }

    emptyState.style.display = "none";

    posterGrid.innerHTML = pageItems.map(item => `
        <div class="poster-card" data-id="${item.id}">
            <img class="poster-img" src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="poster-info">
                <h3 class="poster-title">${item.title}</h3>
                <div class="poster-meta">
                    <span class="poster-tag tag-${item.category}">${item.category}</span>
                </div>
                <div class="poster-date">📅 ${item.date}</div>
                <div class="poster-location">📍 ${item.location}</div>
                <p class="poster-desc">${item.description}</p>
            </div>
        </div>
    `).join("");

    // 绑定卡片点击事件
    document.querySelectorAll(".poster-card").forEach(card => {
        card.addEventListener("click", () => {
            const id = parseInt(card.dataset.id);
            showModal(id);
        });
    });

    renderPagination(totalPages);
}

// ===== 渲染分页 =====
function renderPagination(totalPages) {
    if (totalPages <= 1) {
        pagination.innerHTML = "";
        return;
    }

    let html = "";

    // 上一页
    html += `<button class="page-btn" ${currentPage === 1 ? "disabled" : ""} data-page="prev">‹ 上一页</button>`;

    // 页码按钮
    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="page-btn ${i === currentPage ? "active" : ""}" data-page="${i}">${i}</button>`;
    }

    // 下一页
    html += `<button class="page-btn" ${currentPage === totalPages ? "disabled" : ""} data-page="next">下一页 ›</button>`;

    pagination.innerHTML = html;

    // 绑定分页点击
    pagination.querySelectorAll(".page-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const page = btn.dataset.page;
            if (page === "prev") currentPage--;
            else if (page === "next") currentPage++;
            else currentPage = parseInt(page);

            renderPosters();
            // 滚动到顶部
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });
}

// ===== 显示详情模态框 =====
function showModal(id) {
    const item = activities.find(a => a.id === id);
    if (!item) return;

    modalContent.innerHTML = `
        <img class="modal-img" src="${item.image}" alt="${item.title}">
        <div class="modal-body">
            <h2 class="modal-title">${item.title}</h2>
            <div class="modal-meta-row">
                <span class="poster-tag tag-${item.category}">${item.category}</span>
            </div>
            <div class="modal-info-item">📅 活动日期：${item.date}</div>
            <div class="modal-info-item">📍 活动地点：${item.location}</div>
            <p class="modal-desc">${item.description}</p>
            <div class="modal-info-item" style="margin-top:16px;color:#00b4d8;font-weight:500;">
                ✨ 欢迎全体同学积极参与！
            </div>
        </div>
    `;

    modalOverlay.classList.add("show");
}

// ===== 关闭模态框 =====
function closeModal() {
    modalOverlay.classList.remove("show");
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
});

// ESC 关闭
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
});

// ===== 筛选标签点击 =====
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        // 更新激活状态
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        // 更新分类和重置页码
        currentCategory = btn.dataset.category;
        currentPage = 1;
        renderPosters();
    });
});

// ===== 初始化 =====
renderPosters();
