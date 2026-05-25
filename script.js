const screens = document.querySelectorAll(".screen");
const navButtons = document.querySelectorAll(".bottom-nav button");

const questions = [
  {
    title: "这次和谁一起去？",
    options: ["独自一人", "情侣出行", "朋友结伴", "带家人"],
  },
  {
    title: "你们体力怎么样？",
    options: ["日行两万步没问题", "正常走走停停", "能少走就少走"],
  },
  {
    title: "吃的方面有什么偏好吗？",
    options: ["什么都吃", "偏好海鲜和当地特色", "需要素食", "有食物禁忌"],
  },
  {
    title: "这趟更看重什么？",
    options: ["打卡热门景点", "体验当地生活", "拍照出片", "放松度假"],
  },
];

let questionIndex = 0;
const answers = [];

function showScreen(name) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === `screen-${name}`);
  });
  navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.screen === name);
  });
}

function renderQuestion() {
  const question = questions[questionIndex];
  const title = document.querySelector("#questionTitle");
  const optionGrid = document.querySelector("#optionGrid");

  if (!question) {
    document.querySelector("#needSummary").hidden = false;
    document.querySelector(".question-card").hidden = true;
    return;
  }

  title.textContent = question.title;
  optionGrid.innerHTML = "";
  question.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => chooseOption(option, button));
    optionGrid.appendChild(button);
  });
}

function chooseOption(option, button) {
  answers[questionIndex] = option;
  document.querySelectorAll("#optionGrid button").forEach((item) => {
    item.classList.toggle("selected", item === button);
  });

  window.setTimeout(() => {
    const thread = document.querySelector("#chatThread");
    const bubble = document.createElement("p");
    bubble.className = "bubble user";
    bubble.textContent = option;
    thread.insertBefore(bubble, document.querySelector(".question-card"));
    questionIndex += 1;
    renderQuestion();
  }, 260);
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => showScreen(button.dataset.screen));
});

document.querySelectorAll("[data-screen]").forEach((button) => {
  button.addEventListener("click", () => showScreen(button.dataset.screen));
});

document.querySelector("#startClarify").addEventListener("click", () => {
  const goal = document.querySelector("#tripGoal").value.trim();
  const firstBubble = document.querySelector(".bubble.user");
  firstBubble.textContent = goal || "想去青岛玩3天，节奏轻松一点。";
  showScreen("chat");
});

document.querySelector("#skipQuestion").addEventListener("click", () => {
  answers[questionIndex] = "跳过";
  questionIndex += 1;
  renderQuestion();
});

document.querySelector("#generateItinerary").addEventListener("click", () => {
  showScreen("trip");
});

document.querySelector("#budgetRange").addEventListener("input", (event) => {
  document.querySelector("#budgetValue").textContent = `人均 ${event.target.value} 元/天`;
});

function applyReplan() {
  document.querySelector("#timeline").innerHTML = `
    <li><span>09:20</span><strong>天主教堂</strong><p>排队低于5分钟 · 先拍照</p></li>
    <li><span>11:10</span><strong>栈桥</strong><p>人流回落 · 保留海边步行</p></li>
    <li><span>12:40</span><strong>白玉餐厅</strong><p>海鲜与家常菜双菜单 · 适合同伴</p></li>
    <li><span>16:10</span><strong>信号山公园</strong><p>日落窗口不变 · 可30秒撤回</p></li>
  `;
  document.querySelector("#liveAlert").innerHTML = `
    <span>已调整，可撤回</span>
    <h3>路线顺序已更新</h3>
    <p>AI 保留日落目标，同时避开栈桥高峰。30 秒内可以恢复原计划。</p>
    <div class="action-row">
      <button class="primary-action" type="button" id="undoReplan">撤回调整</button>
      <button class="ghost-action" type="button">确认</button>
    </div>
  `;
  document.querySelector("#undoReplan").addEventListener("click", () => {
    window.location.reload();
  });
}

document.querySelector("#replan").addEventListener("click", applyReplan);
document.querySelector("#acceptReplan").addEventListener("click", applyReplan);

document.querySelectorAll("[data-vote]").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.add("selected");
    const count = button.querySelector("span");
    count.textContent = Number(count.textContent) + 1;
  });
});

document.querySelectorAll("[data-privacy]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-privacy]").forEach((item) => {
      item.classList.toggle("active", item === button);
    });
    document.querySelector("#privacyText").textContent = button.dataset.privacy;
  });
});

renderQuestion();
