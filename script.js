const screens = document.querySelectorAll(".screen");
const navButtons = document.querySelectorAll(".bottom-nav button");

function showScreen(name) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === `screen-${name}`);
  });
  navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.screen === name);
  });
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => showScreen(button.dataset.screen));
});

document.querySelector("#generatePlan").addEventListener("click", () => {
  const goal = document.querySelector("#tripGoal").value.trim() || "3天轻松城市漫游";
  document.querySelector("#agentSuggestion").textContent =
    `已根据“${goal}”生成首尔路线：先低排队小店，再保留日落和夜景。`;
  showScreen("plan");
});

document.querySelector("#replan").addEventListener("click", () => {
  const timeline = document.querySelector("#timeline");
  timeline.innerHTML = `
    <li><span>10:50</span><strong>景福宫外部街区</strong><p>避开 2 小时排队，保留文化氛围。</p></li>
    <li><span>13:20</span><strong>北村茶屋休息</strong><p>步行减少 1.2 公里，适合小雨天气。</p></li>
    <li><span>18:20</span><strong>汉江日落</strong><p>AI 已锁定最佳拍照窗口。</p></li>
  `;
});

document.querySelectorAll("[data-mood]").forEach((button) => {
  button.addEventListener("click", () => {
    const mood = button.dataset.mood;
    document.querySelector("#moodState").textContent = mood;
    document.querySelector("#agentReply").textContent =
      mood === "太累了"
        ? "我把下一站改成 20 分钟内可达的茶屋，并把购物街压缩到 35 分钟。"
        : mood === "想吃东西"
          ? "我插入了一家步行 6 分钟的韩食小店，保留汉江日落不变。"
          : "收到，维持原路线，只在热门点自动规避排队高峰。";
  });
});
