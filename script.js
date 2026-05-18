/* ================= 页面元素获取 ================= */

const pageHome = document.getElementById("pageHome");
const pageQuiz = document.getElementById("pageQuiz");
const pageResult = document.getElementById("pageResult");

const startBtn = document.getElementById("startBtn");
const backHomeBtn = document.getElementById("backHomeBtn");
const restartBtn = document.getElementById("restartBtn");
const copyBtn = document.getElementById("copyBtn");

const currentStep = document.getElementById("currentStep");
const progressFill = document.getElementById("progressFill");
const questionTitle = document.getElementById("questionTitle");
const optionList = document.getElementById("optionList");

const resultTitle = document.getElementById("resultTitle");
const resultDesc = document.getElementById("resultDesc");
const sceneTags = document.getElementById("sceneTags");
const posterCard = document.getElementById("posterCard");


/* ================= 测试题目数据 ================= */

/*
  type 对应四种气味人格：
  orchid：白鸢尾型
  magnolia：白兰型
  sandalwood：檀木型
  grass：草木型
*/

const questions = [
  {
    title: "如果给你一段空闲时间，你最想待在哪个校园场景？",
    options: [
      {
        label: "图书馆靠窗的位置",
        desc: "安静、自律、干净，适合把自己重新整理好。",
        type: "orchid"
      },
      {
        label: "宿舍阳台和柔软床铺",
        desc: "晒过太阳的床单、刚洗好的衣服，是最舒服的小世界。",
        type: "magnolia"
      },
      {
        label: "教学楼后的树荫小路",
        desc: "不喧闹，但有自己的节奏和稳定气场。",
        type: "sandalwood"
      },
      {
        label: "操场、健身房或球场",
        desc: "流汗之后再清爽回来，整个人都重新启动。",
        type: "grass"
      }
    ]
  },
  {
    title: "你最在意衣服上出现哪一种气味？",
    options: [
      {
        label: "衣柜久放后的闷味",
        desc: "明明洗过，却总觉得不够清新。",
        type: "orchid"
      },
      {
        label: "宿舍混味和潮味",
        desc: "空间很小，味道却很容易被放大。",
        type: "magnolia"
      },
      {
        label: "火锅、烧烤、外出后的残留味",
        desc: "不想让衣服带着上一场聚会的气味。",
        type: "sandalwood"
      },
      {
        label: "运动后的汗味",
        desc: "不是怕流汗，而是想清爽地靠近别人。",
        type: "grass"
      }
    ]
  },
  {
    title: "你希望衣服留下什么样的气味印象？",
    options: [
      {
        label: "清冷、高级、若有若无",
        desc: "不刻意，但让人觉得你很有质感。",
        type: "orchid"
      },
      {
        label: "温柔、干净、亲近自然",
        desc: "像刚晒过太阳的床单和柔软花香。",
        type: "magnolia"
      },
      {
        label: "沉稳、安静、有分寸感",
        desc: "不甜腻，有一种稳定和可靠的气息。",
        type: "sandalwood"
      },
      {
        label: "清爽、活力、像草木呼吸",
        desc: "适合运动后、通勤路上和每一个想重新开始的早晨。",
        type: "grass"
      }
    ]
  }
];


/* ================= 结果数据 ================= */

const results = {
  orchid: {
    title: "白鸢尾型",
    theme: "theme-orchid",
    desc: "清冷、自律、精致。你像图书馆清晨的一束光，干净、克制，却自带高级感。适合在课堂、面试与汇报前，用自然香气整理好自己的状态。",
    tags: ["图书馆", "面试", "课堂汇报"],
    shareText:
      "我的校园气味人格是「白鸢尾型」：清冷、自律、精致。把日常，洗成花园。"
  },
  magnolia: {
    title: "白兰型",
    theme: "theme-magnolia",
    desc: "温柔、松弛、亲和。你更在意日常里的舒适感，喜欢干净床单、宿舍阳光和自然花香。你的衣物气味，是一种让人愿意靠近的柔软氛围。",
    tags: ["宿舍", "约会", "社团活动"],
    shareText:
      "我的校园气味人格是「白兰型」：温柔、松弛、亲和。把日常，洗成花园。"
  },
  sandalwood: {
    title: "檀木型",
    theme: "theme-sandalwood",
    desc: "沉静、稳定、有分寸感。你不喜欢过分张扬的气味，更偏爱干净、沉稳、自然的高级感。你的香气像一条安静的小路，让人觉得可靠而舒服。",
    tags: ["通勤", "答辩", "换季收纳"],
    shareText:
      "我的校园气味人格是「檀木型」：沉静、稳定、有分寸感。把日常，洗成花园。"
  },
  grass: {
    title: "草木型",
    theme: "theme-grass",
    desc: "清爽、运动、活力。你不怕奔跑和流汗，但希望汗味退场之后，留下草木一样的清新。你的气味关键词是自由、轻盈和重新启动。",
    tags: ["操场", "健身", "体育课"],
    shareText:
      "我的校园气味人格是「草木型」：清爽、运动、活力。把日常，洗成花园。"
  }
};


/* ================= 状态变量 ================= */

let questionIndex = 0;

let score = {
  orchid: 0,
  magnolia: 0,
  sandalwood: 0,
  grass: 0
};

let finalType = "orchid";


/* ================= 页面切换函数 ================= */

function showPage(page) {
  pageHome.classList.remove("active");
  pageQuiz.classList.remove("active");
  pageResult.classList.remove("active");

  page.classList.add("active");
}


/* ================= 初始化测试 ================= */

function startQuiz() {
  questionIndex = 0;

  score = {
    orchid: 0,
    magnolia: 0,
    sandalwood: 0,
    grass: 0
  };

  showPage(pageQuiz);
  renderQuestion();
}


/* ================= 渲染题目 ================= */

function renderQuestion() {
  const currentQuestion = questions[questionIndex];

  currentStep.textContent = String(questionIndex + 1).padStart(2, "0");

  const progress = ((questionIndex + 1) / questions.length) * 100;
  progressFill.style.width = `${progress}%`;

  questionTitle.textContent = currentQuestion.title;

  optionList.innerHTML = "";

  currentQuestion.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";

    btn.innerHTML = `
      <strong>${option.label}</strong>
      <span>${option.desc}</span>
    `;

    btn.addEventListener("click", () => {
      handleAnswer(option.type);
    });

    optionList.appendChild(btn);
  });
}


/* ================= 处理选择 ================= */

function handleAnswer(type) {
  score[type] += 1;

  if (questionIndex < questions.length - 1) {
    questionIndex += 1;
    renderQuestion();
  } else {
    calculateResult();
    renderResult();
    showPage(pageResult);
  }
}


/* ================= 计算结果 ================= */

function calculateResult() {
  let maxScore = -1;
  let selectedType = "orchid";

  for (const type in score) {
    if (score[type] > maxScore) {
      maxScore = score[type];
      selectedType = type;
    }
  }

  finalType = selectedType;
}


/* ================= 渲染结果 ================= */

function renderResult() {
  const result = results[finalType];

  resultTitle.textContent = result.title;
  resultDesc.textContent = result.desc;

  sceneTags.innerHTML = "";

  result.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    sceneTags.appendChild(span);
  });

  posterCard.classList.remove(
    "theme-orchid",
    "theme-magnolia",
    "theme-sandalwood",
    "theme-grass"
  );

  posterCard.classList.add(result.theme);
}


/* ================= 复制分享文案 ================= */

function copyShareText() {
  const text = results[finalType].shareText;

  navigator.clipboard
    .writeText(text)
    .then(() => {
      alert("分享文案已复制，可以粘贴到朋友圈、小红书或校园墙啦！");
    })
    .catch(() => {
      alert("当前浏览器不支持自动复制，你可以手动截图保存海报。");
    });
}


/* ================= 按钮事件绑定 ================= */

startBtn.addEventListener("click", startQuiz);

backHomeBtn.addEventListener("click", () => {
  showPage(pageHome);
});

restartBtn.addEventListener("click", startQuiz);

copyBtn.addEventListener("click", copyShareText);