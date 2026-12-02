(function () {
  "use strict";

  var projects = [
    {
      id: "ironfire", no: "01", title: "铁火生花", en: "IRON FIRE BLOOM",
      type: "交互现场 / 非遗数字化", category: "interactive", year: "2026",
      cover: "assets/images/projects/ironfire.jpg",
      alt: "铁火粒子在暗色空间中汇聚为一朵金色莲花",
      description: "把打铁花的炽热与绽放转译为实时粒子。观众的手势成为火花的方向，让一项转瞬即逝的非遗拥有可以反复进入的数字现场。",
      role: "独立创作：概念、分镜、TouchDesigner 粒子与成片脚本",
      tools: "TouchDesigner / GPU 粒子 / PowerShell / ffmpeg",
      credit: "第十四届全国大学生数字媒体科技作品及创意竞赛参赛作品 · 编号 328499",
      feature: "独立创作 · TouchDesigner 粒子与手势交互",
      preview: "assets/images/projects/ironfire-screen.jpg",
      study: {
        video: "assets/video/ironfire-excerpt.mp4",
        poster: "assets/images/projects/ironfire.jpg",
        caption: "22 秒成片节选 · 金莲绽放与 TouchDesigner 制作画面",
        heading: "铁火如何变成可交互的花",
        steps: [
          ["概念", "从打铁花的迸发中提取火花轨迹，以莲花作为最后的视觉形态。", "assets/images/process/ironfire-concept.jpg"],
          ["输入与反馈", "在分镜里安排熔炼、迸发与绽放的顺序，让手势成为火花的方向。", "assets/images/process/ironfire-storyboard.jpg"],
          ["粒子实现", "用 TouchDesigner 搭建 GPU 粒子和反馈合成，让粒子从散开到聚成金莲。", "assets/images/process/ironfire-td.jpg"]
        ]
      },
      gallery: [
        ["assets/images/design/ironfire-board.jpg", "《铁火生花》设计展板"]
      ]
    },
    {
      id: "xiuzang", no: "02", title: "绣藏", en: "RUSTING MYSTERIES",
      type: "生成影像 / AI 漫剧", category: "image", year: "2026",
      cover: "assets/images/projects/xiuzang.jpg",
      alt: "《绣藏》AI 漫剧视觉海报",
      description: "以道家符箓与非遗纹样搭建世界观，从设定集、角色与场景概念，到 PV 镜头设计和生成影像，和团队一起推进完整创作管线。",
      role: "团队主创 · 推进世界观和概念设计，参与 PV 分镜、AI 生成与剪辑",
      tools: "即梦 / Midjourney / After Effects / 剪辑合成",
      credit: "西湖新风 AI 漫剧创作大赛参赛作品",
      feature: "团队主创 · 世界观、分镜与生成影像",
      preview: "assets/images/process/xiuzang-pv-flight.jpg",
      study: {
        video: "assets/video/xiuzang-excerpt.mp4",
        poster: "assets/images/process/xiuzang-pv-flight.jpg",
        caption: "19 秒 PV 节选 · 山间飞兽段落",
        heading: "从世界观到 PV",
        steps: [
          ["概念设定", "从道家符箓与非遗纹样出发，建立角色、服装与场景共用的视觉规则。", "assets/images/process/xiuzang-concept-01.jpg"],
          ["PV 分镜", "用分镜表安排景别、动作、时长和转场。这里展示的是开场分镜原稿。", "assets/images/process/xiuzang-storyboard.jpg"],
          ["生成与剪辑", "参与生成和剪辑，将角色、飞兽和环境串成可以连续观看的镜头。", "assets/images/process/xiuzang-pv-flight.jpg"]
        ]
      },
      gallery: [
        ["assets/images/process/xiuzang-concept-02.jpg", "概念设计 · 角色与场景"],
        ["assets/images/process/xiuzang-pv-scene.jpg", "《绣藏》PV 静帧 · 角色对峙"]
      ]
    },
    {
      id: "shange", no: "03", title: "山歌回音壁", en: "BOOK OF SEDIMENTS",
      type: "交互现场 / 声光装置", category: "interactive", year: "2026",
      cover: "assets/images/projects/shange.jpg",
      alt: "《山歌回音壁》山谷中的声音与灯光互动装置",
      description: "以声音与动作驱动灯光和画面回应，把山歌转译为空间中的声光回响。观众不再只是观看者，而是让作品发生的输入。",
      role: "独立创作：概念、Processing 音画程序与声光联动",
      tools: "Processing / 音频输入 / 灯光联动",
      credit: "中国好创意大赛 · 学术组国家级二等奖",
      feature: "独立创作 · Processing 音画与声光联动",
      preview: "assets/images/projects/shange-screen.jpg",
      gallery: []
    },
    {
      id: "xinmai", no: "04", title: "心脉·花影", en: "HEARTBEAT / FLOWER SHADOW",
      type: "交互现场 / 情绪可视化", category: "interactive", year: "2025",
      cover: "assets/images/projects/xinmai.jpg",
      alt: "《心脉·花影》心率与面部表情驱动的流体粒子画面",
      description: "把心率和面部微表情转译为流动的花影粒子，让不可见的情绪变化在空间中具象显现。",
      role: "第九组组长：传感器接入与流体粒子交互",
      tools: "TouchDesigner / MediaPipe / 心率传感",
      credit: "交互装置设计课程 · 小组协作",
      gallery: []
    },
    {
      id: "yixiu", no: "05", title: "一绣成祥", en: "THE WEAVER’S BLESSING",
      type: "交互现场 / 壮锦纹样", category: "interactive", year: "2026",
      cover: "assets/images/projects/yixiu.jpg",
      alt: "《一绣成祥》星空视觉片名画面",
      description: "以壮锦和绣球为线索，把蛙纹、花卉与祥云拆解成粒子。观众的自然手势让纹样汇聚、生长，再解构重组。",
      role: "独立创作 · 队长：TD 粒子、手势交互与展板",
      tools: "TouchDesigner / 粒子系统 / 手势识别",
      credit: "米兰设计周 · 国家级三等奖",
      gallery: [["assets/images/design/yixiu-board.jpg", "《一绣成祥》竞赛展板"]]
    },
    {
      id: "salt", no: "06", title: "盐阳叹", en: "SALT / SUN / SIGH",
      type: "生成影像 / AI 影像诗", category: "image", year: "2026",
      cover: "assets/images/projects/salt-sigh.jpg",
      alt: "《盐阳叹》蓝色雾气中的东方水墨影像",
      description: "以水墨留白、金色流线与蓝雾聚散建立情绪节奏，让抽象的东方意象随着影像呼吸。",
      role: "主创 · 概念、分镜、AI 生成与剪辑",
      tools: "即梦 / AIGC 视频生成 / 后期调色剪辑",
      credit: "中国好创意大赛 · 应用组国家级二等奖",
      gallery: []
    },
    {
      id: "honghua", no: "07", title: "红花峰林十六点", en: "16 POINTS / EN-SHI",
      type: "交互现场 / 文旅地图", category: "interactive", year: "2026",
      cover: "assets/images/projects/honghua.jpg",
      alt: "《红花峰林十六点》互动地图作品海报",
      description: "把景区十六处核心景点组织成可交互的游览动线，让地域文化从静态介绍变成可探索的数字地图。",
      role: "交互视觉与地图实现 · 计时赛团队",
      tools: "TouchDesigner / 互动地图 / 文旅视觉",
      credit: "中国好创意大赛 · 国家级三等奖",
      gallery: []
    },
    {
      id: "reverse-palm", no: "08", title: "倒退的棕榈叶", en: "REVERSE PALM",
      type: "生成影像 / AI 剧情短片", category: "image", year: "2026",
      cover: "assets/images/projects/reverse-palm.jpg",
      alt: "《倒退的棕榈叶》AI 剧情短片主视觉",
      description: "疲惫的设计师驾车、伏案绘图，与白发角色的往事在镜头间交织，探讨创作与时间。",
      role: "主创 · 概念、分镜、AI 生成与剪辑",
      tools: "即梦 / Midjourney / 剪辑调色",
      credit: "电影感真实系 AI 剧情短片",
      gallery: []
    },
    {
      id: "catastrophe", no: "09", title: "灾厄战线", en: "THE CATASTROPHE LINE",
      type: "生成影像 / AI 概念片", category: "image", year: "2026",
      cover: "assets/images/projects/catastrophe.jpg",
      alt: "《灾厄战线》暗黑科幻概念片海报",
      description: "低饱和废墟与巨物压迫感构成世界规则，女性战士和巨兽的对峙把「灾厄降临」推到画面中心。",
      role: "主创 · 概念、关键帧生成与剪辑",
      tools: "即梦 / AIGC 视频生成 / 剪辑合成",
      credit: "暗黑科幻大场面 · 概念预告视觉探索",
      gallery: []
    },
    {
      id: "wusheng", no: "10", title: "无声暗涌", en: "SILENT UNDERTOW",
      type: "视觉系统 / 实验影像", category: "visual", year: "2025",
      cover: "assets/images/projects/wusheng.jpg",
      alt: "《无声暗涌》实验影像海报",
      description: "把难以宣泄的情绪转译为粘稠液体、机械与生物组织的碰撞，建立克制而有压迫感的视觉系统。",
      role: "独立创作：概念、动态视觉与后期合成",
      tools: "After Effects / 动态图形 / 影像合成",
      credit: "情绪物质化实验影像",
      gallery: [["assets/images/design/wusheng-board.jpg", "《无声暗涌》设计展板"]]
    },
    {
      id: "hongcang", no: "11", title: "红仓 / 江仓", en: "THE MOUNTAIN KEEPERS",
      type: "视觉系统 / 文旅 IP", category: "visual", year: "2026",
      cover: "assets/images/design/hongcang-board.jpg",
      lightBoard: true,
      alt: "《红仓》山仓之灵 IP 角色与视觉展板",
      description: "从恩施地域文化提炼山与水的角色线索，发展出三视图、标准色、表情和延展应用。",
      role: "角色 IP 与视觉延展设计",
      tools: "角色设定 / 三视图 / 品牌视觉",
      credit: "红花峰林文旅 IP 视觉设计",
      gallery: [
        ["assets/images/design/hongcang-board.jpg", "《红仓》山仓之灵"]
      ]
    },
    {
      id: "east-lake", no: "12", title: "湖城烟雨", en: "EAST LAKE IN RAIN",
      type: "实拍影像 / 城市实验", category: "image", year: "2025",
      cover: "assets/images/projects/east-lake.jpg",
      alt: "雨雾中的武汉东湖影像画面",
      description: "等待雨天去东湖实地拍摄，以栈桥、荷叶和古亭的雨雾层次，探索城市空间与东方水墨意境。",
      role: "拍摄 / 剪辑 / 调色 · 与焦星宇合作",
      tools: "实拍 / 剪辑调色 / 影像设计",
      credit: "城市与自然的影像实验",
      gallery: []
    }
  ];

  var processItems = [
    { no: "A—01", title: "世界观与概念", image: "assets/images/process/xiuzang-concept-01.jpg", alt: "《绣藏》世界观与概念设计" },
    { no: "A—02", title: "分镜与镜头", image: "assets/images/process/ironfire-storyboard.jpg", alt: "《铁火生花》分镜脚本" },
    { no: "A—03", title: "实时节点", image: "assets/images/process/ironfire-td.jpg", alt: "《铁火生花》TouchDesigner 粒子系统画面" },
    { no: "A—04", title: "角色一致性", image: "assets/images/process/character-sheet.jpg", alt: "AI 角色正侧背三视图" }
  ];

  var atlasItems = [
    { title: "《铁火生花》视觉展板", type: "PROJECT BOARD", image: "assets/images/design/ironfire-board.jpg" },
    { title: "《一绣成祥》展板", type: "INTERACTIVE DESIGN", image: "assets/images/design/yixiu-board.jpg" },
    { title: "文物拟人 IP", type: "CHARACTER SYSTEM", image: "assets/images/design/bronze-ip.jpg", lightBoard: true },
    { title: "壮锦纹样衍生", type: "CULTURAL OBJECT", image: "assets/images/design/brocade-fan.jpg" },
    { title: "《红仓》角色档案", type: "LOCAL IDENTITY", image: "assets/images/design/hongcang-board.jpg", lightBoard: true },
    { title: "文创包装提案", type: "OBJECT / MOCKUP", image: "assets/images/design/bronze-bag.jpg", lightBoard: true }
  ];

  var screeningEntries = [
    { id: "ironfire", image: "assets/images/projects/ironfire-screen.jpg", alt: "金色火花沿同心圆聚成一朵莲花", type: "交互装置 · TouchDesigner", tagline: "将打铁花转译为手势驱动的粒子。", color: "230 169 104", motion: "assets/video/screen-ironfire.mp4" },
    { id: "xiuzang", image: "assets/images/process/xiuzang-pv-flight.jpg", alt: "两名角色乘紫色飞兽穿过山间云雾", type: "生成影像 · AI 漫剧", tagline: "以符箓和非遗纹样构建一个影像世界。", color: "164 153 233", motion: "assets/video/screen-xiuzang.mp4" },
    { id: "shange", image: "assets/images/projects/shange-screen.jpg", alt: "交叠的岩层纹理和绿色声光画面", type: "交互装置 · 声光联动", tagline: "让山歌在灯光与画面之间回响。", color: "140 204 174", motion: "assets/video/screen-shange.mp4" },
    { id: "salt", image: "assets/images/projects/salt-screen.jpg", alt: "蓝色雾气与光点旋流的影像画面", type: "生成影像 · AI 影像诗", tagline: "用流动的水墨、金线和蓝雾组织情绪。", color: "119 192 239", motion: "assets/video/screen-salt.mp4" }
  ];

  var constellationPositions = {
    ironfire: [14, 20], xiuzang: [50, 13], shange: [86, 19], xinmai: [91, 49],
    yixiu: [82, 79], salt: [58, 88], honghua: [22, 80], "reverse-palm": [9, 53],
    catastrophe: [29, 39], wusheng: [72, 39], hongcang: [38, 66], "east-lake": [66, 66]
  };
  var constellationConnections = [
    ["ironfire", "xiuzang"], ["xiuzang", "shange"], ["shange", "xinmai"],
    ["xinmai", "yixiu"], ["yixiu", "salt"], ["salt", "honghua"],
    ["honghua", "reverse-palm"], ["reverse-palm", "ironfire"],
    ["ironfire", "catastrophe"], ["catastrophe", "wusheng"], ["wusheng", "shange"],
    ["catastrophe", "hongcang"], ["hongcang", "east-lake"], ["east-lake", "wusheng"],
    ["hongcang", "honghua"], ["east-lake", "salt"], ["xiuzang", "catastrophe"],
    ["xiuzang", "wusheng"], ["yixiu", "east-lake"]
  ];

  var featuredGrid = document.getElementById("featuredGrid");
  var projectGrid = document.getElementById("projectGrid");
  var processStrip = document.getElementById("processStrip");
  var atlasGrid = document.getElementById("atlasGrid");
  var projectDialog = document.getElementById("projectDialog");
  var mediaDialog = document.getElementById("mediaDialog");
  var lightboxDialog = document.getElementById("lightboxDialog");
  var showreel = document.getElementById("showreel");
  var dialogTriggers = new WeakMap();
  var projectDialogIndex = -1;
  var lightboxItems = [];
  var lightboxIndex = 0;
  var previousHash = "";

  function getProject(id) {
    return projects.find(function (project) { return project.id === id; });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[char];
    });
  }

  function enableIntroReel() {
    var video = document.getElementById("introVideo");
    var hero = document.getElementById("home");
    var clock = document.getElementById("hudTime");
    var chapter = document.getElementById("hudChapter");
    var technique = document.getElementById("hudTechnique");
    var progress = document.getElementById("hudProgress");
    var shots = [
      [0,"铁火生花","实时粒子"], [38,"绣藏","生成叙事"], [69,"山歌回音壁","声光联动"],
      [97,"盐阳叹","生成影像"], [127,"铁火生花","手势交互"], [145,"绣藏","镜头生成"],
      [167,"盐阳叹","影像诗"], [190,"铁火生花","粒子聚合"]
    ];
    var scrubbing = false, scrubStart = 0, hudFrame = 0, scrollFrame = 0;
    function drawHud() {
      var frame = Math.floor(video.currentTime * 24);
      var shot = shots.findLastIndex(function (item) { return frame >= item[0]; });
      shot = Math.max(0, shot);
      clock.textContent = [0,Math.floor(frame/1440),Math.floor(frame/24)%60,frame%24]
        .map(function (n) { return String(n).padStart(2,"0"); }).join(":");
      chapter.textContent = String(shot+1).padStart(2,"0") + " / 08 · " + shots[shot][1];
      technique.textContent = shots[shot][2];
      progress.style.setProperty("--progress", String(video.currentTime / (video.duration || 10)));
    }
    function tickHud() {
      hudFrame = 0;
      drawHud();
      if (!video.paused && !document.hidden) { hudFrame = requestAnimationFrame(tickHud); }
    }
    video.addEventListener("playing", function () { if (!hudFrame) { tickHud(); } });
    video.addEventListener("timeupdate", drawHud);
    video.addEventListener("seeked", drawHud);
    var button = document.getElementById("introToggle");
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var wantsPlayback = !reducedMotion.matches && !(navigator.connection && navigator.connection.saveData);
    var inView = !("IntersectionObserver" in window);
    var playbackAttempt = 0;

    function updateButton() {
      button.firstElementChild.textContent = wantsPlayback ? "Ⅱ" : "▷";
      button.lastElementChild.textContent = wantsPlayback ? "暂停开场混剪" : "播放开场混剪";
    }

    function syncPlayback() {
      var shouldPlay = wantsPlayback && inView && !scrubbing && !document.hidden && !document.querySelector("dialog[open]");
      if (!shouldPlay) {
        playbackAttempt += 1;
        video.pause();
        return;
      }
      if (!video.paused) { return; }
      if (!video.hasAttribute("src")) {
        var wideScreen = window.matchMedia("(min-width: 900px)").matches;
        var saveData = navigator.connection && navigator.connection.saveData;
        video.src = wideScreen && !saveData ? video.dataset.hdSrc : video.dataset.src;
      }
      var attempt = ++playbackAttempt;
      video.play().catch(function () {
        if (attempt !== playbackAttempt) { return; }
        wantsPlayback = false;
        updateButton();
      });
    }

    button.hidden = false;
    updateButton();
    button.addEventListener("click", function () {
      wantsPlayback = !wantsPlayback;
      updateButton();
      syncPlayback();
    });
    function scrollPrologue() {
      scrollFrame = 0;
      var fraction = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
      var moving = !reducedMotion.matches;
      hero.style.setProperty("--scroll-lift", (moving ? -32 * fraction : 0) + "px");
      hero.style.setProperty("--title-opacity", String(moving ? 1 - fraction * .6 : 1));
      var scrub = moving && wantsPlayback && fraction > 0 && fraction < 1 && Number.isFinite(video.duration);
      if (scrub !== scrubbing) {
        scrubbing = scrub;
        if (scrub) { scrubStart = video.currentTime; }
        syncPlayback();
      }
      if (scrub) {
        var next = Math.min(video.duration - 1/24, scrubStart + (video.duration - scrubStart) * fraction);
        if (Math.abs(video.currentTime-next) >= 1/24) { video.currentTime = next; }
      }
    }
    window.addEventListener("scroll", function () {
      if (!scrollFrame) { scrollFrame = requestAnimationFrame(scrollPrologue); }
    }, { passive:true });
    video.addEventListener("loadedmetadata", scrollPrologue);
    reducedMotion.addEventListener("change", scrollPrologue);
    button.addEventListener("click", scrollPrologue);
    document.addEventListener("visibilitychange", syncPlayback);
    if (typeof reducedMotion.addEventListener === "function") {
      reducedMotion.addEventListener("change", function () {
        if (reducedMotion.matches) {
          wantsPlayback = false;
          updateButton();
          syncPlayback();
        }
      });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting && entries[0].intersectionRatio >= 0.2;
        syncPlayback();
      }, { threshold: 0.2 }).observe(video);
    }
    var dialogObserver = new MutationObserver(syncPlayback);
    [projectDialog, mediaDialog, lightboxDialog].forEach(function (dialog) {
      dialogObserver.observe(dialog, { attributeFilter: ["open"] });
    });
    syncPlayback();
  }

  function enableScreening() {
    var section = document.getElementById("screening");
    var stage = document.getElementById("screenStage");
    var image = document.getElementById("screenImage");
    var motion = document.getElementById("screenMotion");
    var list = document.getElementById("screenList");
    var play = document.getElementById("screenPlay");
    var playText = play.lastElementChild;
    var playIcon = play.firstElementChild;
    var open = document.getElementById("screenOpen");
    var title = document.getElementById("screenTitle");
    var type = document.getElementById("screenType");
    var tagline = document.getElementById("screenTagline");
    var position = document.getElementById("screenPosition");
    var status = document.getElementById("screenStatus");
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var selected = 1;
    var availableIndices = screeningEntries.map(function (entry, index) { return index; });
    var pendingPlayback = 0;
    var swipeStart = null;
    var revealAnimation;

    list.innerHTML = screeningEntries.map(function (entry, index) {
      return '<button type="button" class="screening-item" data-screen-index="' + index + '" aria-pressed="false">' +
        '<span class="screening-item-number">' + String(index + 1).padStart(2, "0") + '</span>' +
        '<img src="' + escapeHtml(entry.image) + '" alt="" width="96" height="60">' +
        '<span class="screening-item-copy"><strong>' + escapeHtml(getProject(entry.id).title) + '</strong>' +
        '<small>' + escapeHtml(entry.type.split(" · ")[0]) + '</small></span></button>';
    }).join("");
    var buttons = Array.from(list.querySelectorAll(".screening-item"));

    function stopMotion() {
      pendingPlayback += 1;
      motion.pause();
      stage.classList.remove("is-playing");
      play.setAttribute("aria-pressed", "false");
      playText.textContent = "动态预览";
      playIcon.textContent = "▷";
      if (motion.hasAttribute("src")) {
        motion.removeAttribute("src");
        motion.load();
      }
    }

    function showEntry(index, announce) {
      if (announce && selected !== index) { playShutter(); }
      selected = (index + screeningEntries.length) % screeningEntries.length;
      var entry = screeningEntries[selected];
      var project = getProject(entry.id);
      var number = String(selected + 1).padStart(2, "0");
      stopMotion();
      section.style.setProperty("--screen-color", entry.color);
      if (image.getAttribute("src") !== entry.image) {
        image.src = entry.image;
        image.alt = entry.alt;
      }
      motion.poster = entry.image;
      if (announce && !reducedMotion.matches) {
        if (revealAnimation) { revealAnimation.cancel(); }
        revealAnimation = image.animate([
          { opacity: .45, transform: "scale(1.025)" },
          { opacity: 1, transform: "scale(1)" }
        ], { duration: 380, easing: "cubic-bezier(.22,.75,.25,1)" });
      }
      title.textContent = project.title;
      type.textContent = entry.type;
      tagline.textContent = entry.tagline;
      var filteredPosition = availableIndices.indexOf(selected) + 1;
      position.textContent = String(filteredPosition).padStart(2, "0") + " / " + String(availableIndices.length).padStart(2, "0");
      open.dataset.openProject = entry.id;
      buttons.forEach(function (button, buttonIndex) {
        button.setAttribute("aria-pressed", String(buttonIndex === selected));
      });
      if (announce) { status.textContent = project.title + "，第 " + filteredPosition + " 部，共 " + availableIndices.length + " 部。"; }
    }

    section.addEventListener("click", function (event) {
      var filter = event.target.closest("[data-screen-filter]");
      if (filter) {
        availableIndices = screeningEntries.map(function (entry, index) { return index; }).filter(function (index) {
          return filter.dataset.screenFilter === "all" || getProject(screeningEntries[index].id).category === filter.dataset.screenFilter;
        });
        buttons.forEach(function (button, index) { button.hidden = !availableIndices.includes(index); });
        section.querySelectorAll("[data-screen-filter]").forEach(function (button) { button.setAttribute("aria-pressed", String(button === filter)); });
        showEntry(availableIndices.includes(selected) ? selected : availableIndices[0], true);
        return;
      }
      var item = event.target.closest("[data-screen-index]");
      if (item) { showEntry(Number(item.dataset.screenIndex), true); }
      var step = event.target.closest("[data-screen-step]");
      if (step) { moveScreening(Number(step.dataset.screenStep)); }
    });
    function moveScreening(direction) {
      var next = (availableIndices.indexOf(selected) + direction + availableIndices.length) % availableIndices.length;
      showEntry(availableIndices[next], true);
    }
    list.addEventListener("keydown", function (event) {
      var directions = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 };
      var direction = directions[event.key];
      if (!direction) { return; }
      event.preventDefault();
      var focused = buttons.indexOf(event.target);
      if (focused < 0) { return; }
      moveScreening(direction);
      buttons[selected].focus({ preventScroll: true });
      buttons[selected].scrollIntoView({ block: "nearest", inline: "nearest" });
    });
    stage.addEventListener("pointerdown", function (event) {
      if (!event.isPrimary || event.pointerType !== "touch" || event.target.closest("button")) { return; }
      swipeStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
    });
    stage.addEventListener("pointerup", function (event) {
      if (!swipeStart || swipeStart.id !== event.pointerId) { return; }
      var dx = event.clientX - swipeStart.x;
      var dy = event.clientY - swipeStart.y;
      swipeStart = null;
      if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        moveScreening(dx < 0 ? 1 : -1);
      }
    });
    stage.addEventListener("pointercancel", function () { swipeStart = null; });
    play.addEventListener("click", function () {
      if (play.getAttribute("aria-pressed") === "true") {
        stopMotion();
        return;
      }
      var request = ++pendingPlayback;
      motion.src = screeningEntries[selected].motion;
      play.setAttribute("aria-pressed", "true");
      playText.textContent = "暂停预览";
      playIcon.textContent = "Ⅱ";
      motion.play().then(function () {
        if (request === pendingPlayback) { stage.classList.add("is-playing"); }
      }).catch(function () {
        if (request !== pendingPlayback) { return; }
        stopMotion();
        status.textContent = "动态预览暂时无法播放，可打开项目案例。";
      });
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting && motion.hasAttribute("src")) { stopMotion(); }
      }).observe(stage);
    }
    showEntry(1, false);
    return stopMotion;
  }

  function renderFeatured() {
    featuredGrid.innerHTML = projects.filter(function (project) { return project.feature; }).map(function (project) {
      return '<button class="featured-card" type="button" data-open-project="' + escapeHtml(project.id) + '" aria-haspopup="dialog">' +
        '<span class="featured-visual"><img src="' + escapeHtml(project.preview || project.cover) + '" alt="" loading="lazy"></span>' +
        '<span class="featured-copy"><span class="featured-type">' + escapeHtml(project.type) + '</span>' +
        '<span class="featured-title">' + escapeHtml(project.title) + '<span aria-hidden="true">↗</span></span>' +
        '<span class="featured-role">' + escapeHtml(project.feature) + '</span></span></button>';
    }).join("");
  }

  function renderProjects() {
    projectGrid.innerHTML = projects.map(function (project) {
      return '<button class="project-card" type="button" data-open-project="' + escapeHtml(project.id) + '" aria-haspopup="dialog" aria-label="打开《' + escapeHtml(project.title) + '》档案">' +
        '<span class="project-visual' + (project.lightBoard ? ' light-board' : '') + '"><img src="' + escapeHtml(project.cover) + '" alt="' + escapeHtml(project.alt) + '" loading="lazy"><span class="project-open" aria-hidden="true">↗</span></span>' +
        '<span class="project-meta"><span class="project-title">' + escapeHtml(project.title) + '</span><span class="project-type">' + escapeHtml(project.year) + ' / ' + escapeHtml(project.type) + '</span></span>' +
        '</button>';
    }).join("");
  }

  function renderProcess() {
    processStrip.innerHTML = processItems.map(function (item) {
      return '<button class="process-item" type="button" data-image="' + escapeHtml(item.image) + '" data-caption="' + escapeHtml(item.title) + '" aria-label="查看 ' + escapeHtml(item.title) + ' 大图">' +
        '<span>' + escapeHtml(item.no) + '</span><b>' + escapeHtml(item.title) + '</b><img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.alt) + '" loading="lazy"></button>';
    }).join("");
  }

  function renderAtlas() {
    atlasGrid.innerHTML = atlasItems.map(function (item) {
      return '<button class="atlas-item" type="button" data-image="' + escapeHtml(item.image) + '" data-caption="' + escapeHtml(item.title) + '" aria-label="查看 ' + escapeHtml(item.title) + ' 大图">' +
        '<span class="atlas-visual' + (item.lightBoard ? ' light-board' : '') + '"><img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.title) + '" loading="lazy"><span class="project-open" aria-hidden="true">↗</span></span>' +
        '<span class="atlas-caption"><b>' + escapeHtml(item.title) + '</b><span>' + escapeHtml(item.type) + '</span></span></button>';
    }).join("");
  }

  function renderConstellation() {
    var nodes = document.getElementById("starNodes");
    var lines = document.getElementById("starLines");
    nodes.innerHTML = projects.map(function (project) {
      var position = constellationPositions[project.id];
      var side = position[0] > 58 ? "left" : "right";
      return '<button class="star-node" type="button" data-star-project="' + escapeHtml(project.id) + '" data-category="' + escapeHtml(project.category) + '" data-side="' + side + '" style="--x:' + position[0] + '%;--y:' + position[1] + '%" aria-label="预览《' + escapeHtml(project.title) + '》" aria-pressed="false">' +
        '<i class="star-node-point" aria-hidden="true"></i><span class="star-label" aria-hidden="true">' + escapeHtml(project.title) + '</span></button>';
    }).join("");

    var byId = {};
    projects.forEach(function (project) { byId[project.id] = constellationPositions[project.id]; });
    lines.innerHTML = constellationConnections.map(function (pair, index) {
      var a = byId[pair[0]], b = byId[pair[1]];
      return '<line class="constellation-line line-' + (index % 3) + '" x1="' + (a[0] * 10) + '" y1="' + (a[1] * 6) + '" x2="' + (b[0] * 10) + '" y2="' + (b[1] * 6) + '" />';
    }).join("");
  }

  function enableConstellationInteraction() {
    var viewport = document.getElementById("starfieldViewport");
    var world = document.getElementById("starWorld");
    var reset = document.querySelector("[data-reset-constellation]");
    var previewImage = document.getElementById("starPreviewImage");
    var previewType = document.getElementById("starPreviewType");
    var previewTitle = document.getElementById("starPreviewTitle");
    var previewRole = document.getElementById("starPreviewRole");
    var previewDescription = document.getElementById("starPreviewDescription");
    var previewAction = document.getElementById("starPreviewAction");
    var previewStatus = document.getElementById("starPreviewStatus");
    var starNodes = world.querySelectorAll(".star-node");
    var categoryButtons = document.querySelectorAll("[data-star-category]");
    var selectedId = "ironfire";
    var previewId = null;
    var panX = 0, panY = 0, drag = null;
    var actualX = 0, actualY = 0, depthX = 0, depthY = 0, panFrame = 0;
    var pointerX = 0, pointerY = 0, focusNode = null;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var lines = document.getElementById("starLines");
    var edges = Array.from(lines.children);
    var ray = document.createElementNS("http://www.w3.org/2000/svg", "line");
    ray.setAttribute("class","star-ray");
    ray.setAttribute("x2","500"); ray.setAttribute("y2","300");
    lines.appendChild(ray);
    ray.style.display = "none";

    function focusStar(node) {
      if (node === focusNode) { return; }
      if (focusNode) { focusNode.classList.remove("optical-focus"); }
      focusNode = node;
      world.classList.toggle("has-star-focus", Boolean(node));
      if (node) { node.classList.add("optical-focus"); }
      ray.style.display = node && !node.classList.contains("star-core") ? "" : "none";
      applyPan();
    }

    function showPreview(id) {
      if (id === previewId) { return; }
      var project = getProject(id);
      previewId = id;
      previewImage.src = project.preview || project.cover;
      previewType.textContent = project.type;
      previewType.dataset.category = project.category;
      previewTitle.textContent = project.title;
      previewRole.textContent = project.feature || project.role;
      previewDescription.textContent = project.description;
      previewAction.dataset.openProject = id;
      starNodes.forEach(function (node) {
        node.classList.toggle("is-previewing", node.dataset.starProject === id);
      });
    }
    function selectProject(id, announce) {
      selectedId = id;
      showPreview(id);
      starNodes.forEach(function (node) {
        node.setAttribute("aria-pressed", String(node.dataset.starProject === id));
      });
      if (announce) { previewStatus.textContent = "已选中：" + getProject(id).title + "。可查看项目档案。"; }
    }
    function renderPan() {
      panFrame = 0;
      function approach(current, target) {
        return reduce.matches || Math.abs(target-current)<.08 ? target : current + (target-current)*.09;
      }
      actualX = approach(actualX,panX); actualY = approach(actualY,panY);
      depthX = approach(depthX,reduce.matches ? 0 : pointerX);
      depthY = approach(depthY,reduce.matches ? 0 : pointerY);
      world.style.setProperty("--pan-x", actualX + "px");
      world.style.setProperty("--pan-y", actualY + "px");
      var width = viewport.clientWidth || 1, height = viewport.clientHeight || 1;
      var points = {};
      starNodes.forEach(function (node,index) {
        var depth = (index % 3 - 1) * .65;
        var x = depth * depthX, y = depth * depthY;
        node.style.translate = x + "px " + y + "px";
        var pos = constellationPositions[node.dataset.starProject];
        points[node.dataset.starProject] = [pos[0]*10 + x*1000/width,pos[1]*6 + y*600/height];
      });
      function end(line, number, point) {
        line.setAttribute("x"+number,point[0]); line.setAttribute("y"+number,point[1]);
      }
      constellationConnections.forEach(function (pair,index) {
        end(edges[index],1,points[pair[0]]); end(edges[index],2,points[pair[1]]);
      });
      if (focusNode) { end(ray,1,points[focusNode.dataset.starProject]); }
      if (actualX!==panX || actualY!==panY || (!reduce.matches && (depthX!==pointerX || depthY!==pointerY))) { applyPan(); }
    }
    function applyPan() { if (!panFrame) { panFrame = requestAnimationFrame(renderPan); } }
    function resetPan() {
      panX = 0;
      panY = 0;
      pointerX = 0; pointerY = 0;
      applyPan();
    }

    selectProject(selectedId, false);
    categoryButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var active = button.getAttribute("aria-pressed") !== "true";
        categoryButtons.forEach(function (option) {
          option.setAttribute("aria-pressed", String(active && option === button));
        });
        if (active) {
          world.dataset.highlight = button.dataset.starCategory;
        } else {
          delete world.dataset.highlight;
        }
      });
    });
    viewport.addEventListener("click", function (event) {
      var node = event.target.closest("[data-star-project]");
      if (node) { playShutter(); selectProject(node.dataset.starProject, true); }
    });
    viewport.addEventListener("pointerover", function (event) {
      if (drag || event.pointerType !== "mouse") { return; }
      var node = event.target.closest("[data-star-project]");
      focusStar(node);
      showPreview(node ? node.dataset.starProject : selectedId);
    });
    viewport.addEventListener("pointerleave", function () {
      pointerX = 0; pointerY = 0; applyPan(); focusStar(null); showPreview(selectedId);
    });
    viewport.addEventListener("focusin", function (event) {
      var node = event.target.closest("[data-star-project]");
      if (!node || !node.matches(":focus-visible")) { return; }
      var bounds = viewport.getBoundingClientRect();
      var target = node.getBoundingClientRect();
      if (target.left < bounds.left || target.right > bounds.right || target.top < bounds.top || target.bottom > bounds.bottom) {
        resetPan();
      }
    });

    viewport.addEventListener("pointerdown", function (event) {
      if (!event.isPrimary || event.button !== 0 || event.target.closest("[data-star-project]")) { return; }
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, panX: panX, panY: panY };
      viewport.classList.add("is-dragging");
      viewport.setPointerCapture(event.pointerId);
    });
    viewport.addEventListener("pointermove", function (event) {
      var bounds = viewport.getBoundingClientRect();
      if (event.pointerType === "mouse" && !reduce.matches) {
        pointerX = ((event.clientX-bounds.left)/bounds.width-.5)*18;
        pointerY = ((event.clientY-bounds.top)/bounds.height-.5)*18;
        applyPan();
      }
      if (!drag || drag.id !== event.pointerId) { return; }
      var limitX = bounds.width * .19;
      var limitY = bounds.height * .18;
      panX = Math.max(-limitX, Math.min(limitX, drag.panX + event.clientX - drag.x));
      panY = Math.max(-limitY, Math.min(limitY, drag.panY + event.clientY - drag.y));
      applyPan();
    });
    function finishDrag(event) {
      if (!drag || drag.id !== event.pointerId) { return; }
      drag = null;
      viewport.classList.remove("is-dragging");
      if (viewport.hasPointerCapture(event.pointerId)) { viewport.releasePointerCapture(event.pointerId); }
    }
    viewport.addEventListener("pointerup", finishDrag);
    viewport.addEventListener("pointercancel", finishDrag);
    viewport.addEventListener("lostpointercapture", finishDrag);
    reset.addEventListener("click", resetPan);
  }

  function imageButton(src, caption, className, alt) {
    return '<button class="' + className + '" type="button" data-image="' + escapeHtml(src) + '" data-caption="' + escapeHtml(caption) + '" aria-label="查看大图：' + escapeHtml(caption) + '">' +
      '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(alt || "") + '" loading="lazy"></button>';
  }

  function renderStudy(study) {
    var steps = study.steps.map(function (step) {
      return '<li>' + imageButton(step[2], step[0], "case-image") +
        '<h4>' + escapeHtml(step[0]) + '</h4><p>' + escapeHtml(step[1]) + '</p></li>';
    }).join("");
    return '<section class="case-study"><h3>' + escapeHtml(study.heading) + '</h3><ol class="case-flow">' + steps + '</ol></section>';
  }

  function openProject(id, trigger) {
    var project = getProject(id);
    if (!project) { return; }
    if (projectDialog.open || trigger) { playShutter(); }
    if (!projectDialog.open) { dialogTriggers.set(projectDialog, trigger || document.activeElement); }
    var previousVideo = projectDialog.querySelector("video");
    if (previousVideo) { previousVideo.pause(); }
    projectDialogIndex = projects.indexOf(project);
    if (!projectDialog.open) { previousHash = location.hash.startsWith("#work=") ? "" : location.hash; }
    history.replaceState(null, "", location.pathname + location.search + "#work=" + encodeURIComponent(id));
    document.getElementById("dialogKicker").textContent =
      "作品档案 · " + String(projectDialogIndex + 1).padStart(2, "0") + " / " + projects.length;
    var gallery = project.gallery.map(function (item) {
      return '<figure>' + imageButton(item[0], item[1], "gallery-image") + '<figcaption>' + escapeHtml(item[1]) + '</figcaption></figure>';
    }).join("");
    var study = project.study;
    var visual = study
      ? '<figure class="case-video"><video controls playsinline preload="metadata" aria-label="' + escapeHtml(study.caption) + '" poster="' + escapeHtml(study.poster) + '" src="' + escapeHtml(study.video) + '">当前浏览器无法播放此视频。</video><figcaption>' + escapeHtml(study.caption) + '</figcaption></figure>'
      : imageButton(project.cover, project.title, "dialog-hero-image", project.alt);
    document.getElementById("dialogContent").innerHTML =
      '<div class="dialog-hero' + (study ? ' has-study' : '') + '">' + visual +
        '<div class="dialog-hero-copy"><span class="dialog-category">' + escapeHtml(project.type) + ' · ' + escapeHtml(project.year) + '</span>' +
        '<h2 id="dialogTitle">' + escapeHtml(project.title) + '</h2>' +
        '<p class="dialog-description">' + escapeHtml(project.description) + '</p></div></div>' +
      '<dl class="dialog-facts"><div><dt>我的工作</dt><dd>' + escapeHtml(project.role) + '</dd></div><div><dt>工具与方法</dt><dd>' + escapeHtml(project.tools) + '</dd></div></dl>' +
      (study ? renderStudy(study) : '') +
      (gallery ? '<div class="dialog-gallery">' + gallery + '</div>' : '') +
      '<p class="dialog-credit">' + escapeHtml(project.credit) + '</p>';
    if (!projectDialog.open) { projectDialog.showModal(); }
    projectDialog.scrollTop = 0;
    document.body.classList.add("dialog-open");
  }

  function openLightbox(src, caption, trigger) {
    dialogTriggers.set(lightboxDialog, trigger || document.activeElement);
    var container = trigger && trigger.closest("#atlasGrid, .dialog-gallery, .case-flow, #processStrip");
    lightboxItems = container ? Array.from(container.querySelectorAll("[data-image]")).map(function (item) {
      return { src: item.dataset.image, caption: item.dataset.caption || item.getAttribute("alt") || "" };
    }) : [{ src: src, caption: caption }];
    lightboxIndex = Math.max(0, lightboxItems.findIndex(function (item) { return item.src === src; }));
    showLightboxItem();
    lightboxDialog.showModal();
    document.body.classList.add("dialog-open");
  }
  function showLightboxItem() {
    var item = lightboxItems[lightboxIndex];
    var image = document.getElementById("lightboxImage");
    image.src = item.src;
    image.alt = item.caption || "作品图像";
    document.getElementById("lightboxCaption").textContent = item.caption + (lightboxItems.length > 1 ? "  ·  " + (lightboxIndex + 1) + " / " + lightboxItems.length : "");
    lightboxDialog.querySelectorAll("[data-lightbox-step]").forEach(function (button) { button.hidden = lightboxItems.length < 2; });
  }

  function closeDialog(dialog) {
    if (dialog && dialog.open) { dialog.close(); }
  }

  var playShutter = enableSound();
  function enableSound() {
    var button = document.getElementById("soundToggle");
    var Audio = window.AudioContext || window.webkitAudioContext;
    var audio, noise, volume, on = false, revision = 0;
    if (!Audio) { button.disabled = true; }
    function display() {
      button.setAttribute("aria-pressed", String(on));
      button.textContent = on ? "SOUND · ON" : "SOUND · OFF";
    }
    function prepare() {
      audio = new Audio();
      var buffer = audio.createBuffer(1, audio.sampleRate*2, audio.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i=0; i<data.length; i++) { data[i] = Math.random()*2-1; }
      noise = audio.createBufferSource(); noise.buffer = buffer; noise.loop = true;
      var low = audio.createBiquadFilter(); low.type = "lowpass"; low.frequency.value = 175;
      volume = audio.createGain(); volume.gain.value = 0;
      noise.connect(low).connect(volume).connect(audio.destination); noise.start();
    }
    async function sync() {
      var request = ++revision;
      var audible = on && !document.hidden;
      try {
        if (audible) {
          if (!audio) { prepare(); }
          await audio.resume();
          if (request === revision) { volume.gain.setTargetAtTime(.032,audio.currentTime,.08); }
        } else if (audio) {
          volume.gain.cancelScheduledValues(audio.currentTime);
          volume.gain.setTargetAtTime(0,audio.currentTime,.015);
          window.setTimeout(function () {
            if (request === revision) { audio.suspend().catch(function () {}); }
          },90);
        }
      } catch (error) { if (request === revision) { on=false; display(); } }
    }
    button.addEventListener("click",function () { on=!on; display(); sync(); });
    document.addEventListener("visibilitychange",sync);
    return function () {
      if (!on || !audio || audio.state!=="running" || document.hidden) { return; }
      var tick = audio.createBufferSource(), gain = audio.createGain();
      tick.buffer = noise.buffer;
      gain.gain.setValueAtTime(.052,audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.020);
      tick.connect(gain).connect(audio.destination);
      tick.start(); tick.stop(audio.currentTime+.020);
      tick.onended = function () { tick.disconnect(); gain.disconnect(); };
    };
  }

  renderProjects();
  document.querySelectorAll(".project-card").forEach(function (card) { card.hidden = !getProject(card.dataset.openProject).feature; });
  renderProcess();
  renderAtlas();
  renderConstellation();
  enableConstellationInteraction();
  enableIntroReel();
  var stopScreeningMotion = enableScreening();

  function enableWaterWake() {
    var enabled = window.matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    var surface = document.createElement("div");
    surface.className = "water-surface";
    surface.setAttribute("aria-hidden", "true");
    var previous = null;

    function trail(event) {
      if (event.pointerType !== "mouse" || event.buttons || document.querySelector("dialog[open]")) {
        previous = null;
        return;
      }
      var point = { x: event.clientX, y: event.clientY, time: event.timeStamp };
      if (previous && point.time - previous.time < 300) {
        var dx = point.x - previous.x, dy = point.y - previous.y;
        if (Math.hypot(dx, dy) < 18 || point.time - previous.time < 52) { return; }
        var wake = document.createElement("i");
        wake.className = "water-wake";
        wake.style.left = point.x + "px";
        wake.style.top = point.y + "px";
        wake.style.setProperty("--direction", Math.atan2(dy, dx) + "rad");
        surface.appendChild(wake);
        window.setTimeout(function () { wake.remove(); }, 960);
      }
      previous = point;
    }

    function configure() {
      previous = null;
      if (enabled.matches) {
        document.body.appendChild(surface);
        document.addEventListener("pointermove", trail, { passive: true });
      } else {
        document.removeEventListener("pointermove", trail);
        surface.replaceChildren();
        surface.remove();
      }
    }
    enabled.addEventListener("change", configure);
    configure();
  }
  enableWaterWake();
  enableOpticalPointer();
  function enableOpticalPointer() {
    var eligible = window.matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
    var cursor = document.createElement("div"), label = document.createElement("span");
    cursor.className = "optical-cursor"; cursor.setAttribute("aria-hidden","true"); cursor.appendChild(label);
    document.body.appendChild(cursor);
    var hero = document.getElementById("home"), portrait = document.querySelector(".about-portrait");
    var x=0, y=0, targetX=0, targetY=0, lookX=0, lookY=0, aimX=0, aimY=0;
    var ghost=0, aimGhost=0, frame=0, seen=false, magnet=null;
    function smooth(a,b) { return Math.abs(a-b)<.09 ? b : a+(b-a)*.14; }
    function draw() {
      frame=0;
      x=smooth(x,targetX); y=smooth(y,targetY);
      lookX=smooth(lookX,aimX); lookY=smooth(lookY,aimY); ghost=smooth(ghost,aimGhost);
      cursor.style.transform="translate3d("+x+"px,"+y+"px,0)";
      hero.style.setProperty("--look-x",lookX+"px"); hero.style.setProperty("--look-y",lookY+"px");
      portrait.style.setProperty("--ghost-x",ghost+"px");
      if (x!==targetX || y!==targetY || lookX!==aimX || lookY!==aimY || ghost!==aimGhost) { queue(); }
    }
    function queue() { if (!frame) { frame=requestAnimationFrame(draw); } }
    function clearMagnet() {
      if (magnet) { magnet.style.removeProperty("--mag-x"); magnet.style.removeProperty("--mag-y"); magnet=null; }
    }
    function leave() {
      seen=false; cursor.style.visibility="hidden"; clearMagnet();
      aimX=0; aimY=0; aimGhost=0; queue();
    }
    function move(event) {
      if (!eligible.matches || event.pointerType!=="mouse") { return; }
      var target=event.target;
      targetX=event.clientX; targetY=event.clientY;
      if (!seen) { x=targetX; y=targetY; seen=true; }
      cursor.style.visibility=target.closest("dialog") ? "hidden" : "visible";
      var mode="";
      if (target.closest(".project-card,.atlas-item")) { mode="VIEW"; }
      if (target.closest(".starfield-viewport")) { mode=event.buttons ? "ORBIT" : "DRAG"; }
      label.textContent=mode; cursor.classList.toggle("expanded",Boolean(mode));
      var inHero=window.scrollY<1 && hero.contains(target);
      aimX=inHero ? (targetX/hero.clientWidth-.5)*24 : 0;
      aimY=inHero ? (targetY/hero.clientHeight-.5)*24 : 0;
      aimGhost=portrait.contains(target) ? (targetX-portrait.getBoundingClientRect().left)/portrait.clientWidth*16-8 : 0;
      var next=target.closest("[data-open-reel],.screening-navigation button,[data-project-step],[data-lightbox-step],.project-open");
      if (next!==magnet) { clearMagnet(); magnet=next; }
      if (magnet) {
        var bounds=magnet.getBoundingClientRect();
        function offset(v) { return Math.max(-5,Math.min(5,(v-.5)*10))+"px"; }
        magnet.style.setProperty("--mag-x",offset((targetX-bounds.left)/bounds.width));
        magnet.style.setProperty("--mag-y",offset((targetY-bounds.top)/bounds.height));
      }
      queue();
    }
    document.addEventListener("pointermove",move,{passive:true});
    document.documentElement.addEventListener("pointerleave",leave);
    window.addEventListener("blur",leave);
    window.addEventListener("scroll",leave,{passive:true});
    eligible.addEventListener("change",leave);
  }

  document.addEventListener("click", function (event) {
    var anchor = event.target.closest('a[href^="#"]');
    if (anchor && !event.defaultPrevented && event.button === 0 &&
        !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      var hash = anchor.getAttribute("href");
      var destination = document.getElementById(hash.slice(1));
      if (destination) {
        event.preventDefault();
        if (location.hash !== hash) { history.pushState(null, "", hash); }
        var behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
        if (hash === "#home") {
          window.scrollTo({ top: 0, behavior: behavior });
        } else {
          destination.scrollIntoView({ behavior: behavior });
        }
        return;
      }
    }
    var lightboxStep = event.target.closest("[data-lightbox-step]");
    if (lightboxStep && lightboxDialog.open) {
      lightboxIndex = (lightboxIndex + Number(lightboxStep.dataset.lightboxStep) + lightboxItems.length) % lightboxItems.length;
      showLightboxItem();
      return;
    }
    var view = event.target.closest("[data-view]");
    if (view) {
      document.getElementById("starView").hidden = view.dataset.view !== "star";
      document.getElementById("gridView").hidden = view.dataset.view !== "grid";
      document.querySelectorAll("[data-view]").forEach(function (button) { button.setAttribute("aria-pressed", String(button === view)); });
      return;
    }
    var projectStep = event.target.closest("[data-project-step]");
    if (projectStep && projectDialog.open) {
      var nextIndex = (projectDialogIndex + Number(projectStep.dataset.projectStep) + projects.length) % projects.length;
      openProject(projects[nextIndex].id);
      return;
    }
    var projectButton = event.target.closest("[data-open-project]");
    if (projectButton) {
      stopScreeningMotion();
      openProject(projectButton.getAttribute("data-open-project"), projectButton);
      return;
    }
    var imageButton = event.target.closest("[data-image]");
    if (imageButton) {
      openLightbox(imageButton.getAttribute("data-image"), imageButton.getAttribute("data-caption") || imageButton.getAttribute("alt"), imageButton);
      return;
    }
    var reelButton = event.target.closest("[data-open-reel]");
    if (reelButton) {
      stopScreeningMotion();
      dialogTriggers.set(mediaDialog, reelButton);
      mediaDialog.showModal();
      document.body.classList.add("dialog-open");
      showreel.play().catch(function () { /* The video still has manual playback controls. */ });
      return;
    }
    if (event.target.closest("[data-close-dialog]")) {
      closeDialog(event.target.closest("dialog"));
      return;
    }
    var filter = event.target.closest("[data-project-filter]");
    if (filter) {
      var value = filter.getAttribute("data-project-filter");
      document.querySelectorAll("[data-project-filter]").forEach(function (button) {
        var active = button === filter;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });
      document.querySelectorAll(".project-card").forEach(function (card) {
        var project = getProject(card.dataset.openProject);
        card.hidden = value === "featured" ? !project.feature : value !== "all" && project.category !== value;
      });
      return;
    }
    var copyButton = event.target.closest("[data-copy]");
    if (copyButton) {
      var text = copyButton.getAttribute("data-copy");
      var originalLabel = copyButton.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { copyButton.textContent = "已复制 ✓"; window.setTimeout(function () { copyButton.textContent = originalLabel; }, 1500); }).catch(function () { copyButton.textContent = "复制失败"; });
      } else {
        var helper = document.createElement("textarea");
        helper.value = text;
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        helper.remove();
        copyButton.textContent = "已复制 ✓";
        window.setTimeout(function () { copyButton.textContent = originalLabel; }, 1500);
      }
    }
  });

  [projectDialog, mediaDialog, lightboxDialog].forEach(function (dialog) {
    dialog.addEventListener("close", function () {
      document.body.classList.toggle("dialog-open", projectDialog.open || mediaDialog.open || lightboxDialog.open);
      if (dialog === mediaDialog) {
        showreel.pause();
        showreel.currentTime = 0;
      }
      if (dialog === projectDialog) {
        var video = projectDialog.querySelector("video");
        if (video) { video.pause(); }
        if (location.hash.startsWith("#work=")) { history.replaceState(null, "", location.pathname + location.search + previousHash); }
      }
      var trigger = dialogTriggers.get(dialog);
      if (trigger && trigger.isConnected) { trigger.focus({ preventScroll: true }); }
      dialogTriggers.delete(dialog);
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) { dialog.close(); }
    });
  });
  lightboxDialog.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") { return; }
    event.preventDefault();
    lightboxIndex = (lightboxIndex + (event.key === "ArrowRight" ? 1 : -1) + lightboxItems.length) % lightboxItems.length;
    showLightboxItem();
  });
  function openHashProject() {
    if (!location.hash.startsWith("#work=")) { return; }
    var requestedId;
    try { requestedId = decodeURIComponent(location.hash.slice(6)); } catch (error) { requestedId = ""; }
    if (getProject(requestedId)) { openProject(requestedId); }
  }
  window.addEventListener("hashchange", openHashProject);
  openHashProject();

  var menuToggle = document.getElementById("menuToggle");
  var mainNav = document.getElementById("mainNav");
  menuToggle.addEventListener("click", function () {
    var open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", open ? "关闭导航" : "打开导航");
  });
  mainNav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "打开导航");
    }
  });

  var meter = document.getElementById("scrollMeter");
  function updateScrollMeter() {
    var root = document.documentElement;
    var max = root.scrollHeight - root.clientHeight;
    meter.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + "%";
  }
  window.addEventListener("scroll", updateScrollMeter, { passive: true });
  window.addEventListener("resize", updateScrollMeter);
  updateScrollMeter();

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          var curtain = entry.target.querySelector(".curtain-media");
          if (curtain) { curtain.classList.add("visible"); }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .08 });
    document.querySelectorAll(".section-pad").forEach(function (section) {
      section.classList.add("curtain-ready"); observer.observe(section);
    });
    document.querySelectorAll(".project-visual,.atlas-visual,.workbench-visual").forEach(function (media) {
      media.classList.add("curtain-media");
      observer.observe(media.parentElement);
    });
    document.querySelectorAll(".reveal").forEach(function (element) { observer.observe(element); });
    document.querySelectorAll(".atlas-item, .process-item").forEach(function (element) {
      observer.observe(element);
      element.classList.add("reveal");
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (element) { element.classList.add("visible"); });
  }
})();
