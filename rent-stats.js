// ---- 동네 원룸 월세 시세: data/rent-stats.json(국토부 실거래가 요약)을 원룸 찾기 패널에 보여 준다 ----
// app.js의 지역 칩·검색·예산 슬라이더를 그대로 따라간다. DOM은 textContent로만 채운다.
(() => {
  const STATS_URL = "data/rent-stats.json";
  const FEW_CONTRACTS = 10; // 이보다 적으면 참고용이라고 알린다
  const HISTOGRAM_CAP = 150; // 만 원. 이 금액 이상 계약은 막대 하나로 묶는다
  const panel = document.querySelector(".room-panel");
  const layout = document.querySelector(".room-layout");
  const budgetInput = document.querySelector("#room-budget");
  const areaInput = document.querySelector("#room-area");
  if (!panel || !layout || !budgetInput || !areaInput) return;

  const card = document.createElement("section");
  card.className = "rent-stats";
  card.setAttribute("aria-labelledby", "rent-stats-title");
  const budgetStatus = document.createElement("p");
  budgetStatus.className = "visually-hidden";
  budgetStatus.setAttribute("aria-live", "polite");
  budgetStatus.setAttribute("aria-atomic", "true");
  panel.querySelector(".room-toolbar").before(card, budgetStatus);

  let stats;
  let query = "";
  const expandedAreas = new Set();

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const monthLabel = ym => `${ym.slice(0, 4)}.${ym.slice(4)}`;

  function findArea(text) {
    const words = text.trim().split(/\s+/).filter(Boolean);
    if (!words.length) return null;
    return stats.areas.find(area => words.every(word => `${area.name} ${area.chip} ${area.dongs.join(" ")}`.includes(word))) ?? null;
  }

  function shareWithin(rents, budget) {
    if (!rents.length) return 0;
    return Math.round(rents.filter(rent => rent <= budget).length / rents.length * 100);
  }

  // 드물게 있는 고가 계약 때문에 막대가 수십 개로 늘어나 모바일 화면을 넘지 않도록, 상한 이상은 한 막대로 묶는다.
  function capBins(bins) {
    const kept = bins.filter(bar => bar.from < HISTOGRAM_CAP);
    const overflow = bins.filter(bar => bar.from >= HISTOGRAM_CAP).reduce((sum, bar) => sum + bar.count, 0);
    return overflow ? [...kept, { from: HISTOGRAM_CAP, to: null, count: overflow }] : kept;
  }

  function histogramView(area, budget) {
    const bins = capBins(area.histogram);
    const max = Math.max(...bins.map(bar => bar.count));
    const chart = el("div", "rent-histogram");
    chart.setAttribute("aria-hidden", "true");
    for (const bar of bins) {
      const isOpen = bar.to === null;
      const column = el("span", !isOpen && bar.to <= budget ? "is-within" : "");
      column.style.setProperty("--h", `${Math.max(6, bar.count / max * 100)}%`);
      column.title = isOpen ? `${bar.from}만 원 이상: ${bar.count}건` : `${bar.from}~${bar.to}만 원: ${bar.count}건`;
      chart.append(column);
    }
    const last = bins.at(-1);
    const axis = el("div", "rent-axis");
    axis.setAttribute("aria-hidden", "true");
    axis.append(el("span", "", `${bins[0].from}만 원`), el("span", "", last.to === null ? `${last.from}만 원 이상` : `${last.to}만 원`));
    return [chart, axis];
  }

  function areaDetail(area, budget) {
    const box = el("div", "rent-detail");
    if (!area.count) {
      box.append(el("p", "rent-note", "이 기간에 신고된 원룸 월세 계약이 없어요."));
      return box;
    }
    const headline = el("p", "rent-headline");
    headline.append(el("span", "", "월세 중간값"), el("strong", "", `${area.rent.median}만 원`));
    const range = el("p", "rent-range", `가운데 절반은 ${area.rent.p25}~${area.rent.p75}만 원 · 보증금 중간값 ${area.deposit.median.toLocaleString("ko-KR")}만 원 · 계약 ${area.count}건`);
    const share = shareWithin(area.rents, budget);
    const budgetLine = el("p", "rent-budget");
    budgetLine.append(`예산 ${budget}만 원이면 이 동네 원룸 계약의 `, el("strong", "", `${share}%`), "가 그 금액 이하 월세예요.");
    box.append(headline, range, ...histogramView(area, budget), budgetLine);
    if (area.count < FEW_CONTRACTS) box.append(el("p", "rent-note", "계약 건수가 적어서 참고용으로만 보세요."));
    return box;
  }

  function overview(budget) {
    const list = el("div", "rent-overview");
    for (const area of stats.areas) {
      const details = el("details", "rent-area");
      details.open = expandedAreas.has(area.name);
      details.append(el("summary", "", area.name), areaDetail(area, budget));
      details.addEventListener("toggle", () => {
        if (details.open) expandedAreas.add(area.name);
        else expandedAreas.delete(area.name);
      });
      list.append(details);
    }
    return list;
  }

  function render() {
    const budget = Number(budgetInput.value);
    const area = findArea(query);
    card.replaceChildren(
      el("h3", "", area ? `${area.name} 원룸 월세 시세` : "동네별 원룸 월세 시세"),
      el("p", "rent-period", `${monthLabel(stats.period.from)}~${monthLabel(stats.period.to)} 실제 계약 · 전용 ${stats.criteria.maxAreaM2}㎡ 이하 · 관리비 제외`),
      area ? areaDetail(area, budget) : overview(budget),
      el("p", "rent-source", `출처: ${stats.source}. 실제 계약 신고 자료라 지금 나와 있는 방의 가격과는 다를 수 있어요.`),
    );
    card.querySelector("h3").id = "rent-stats-title";
  }

  function showError() {
    card.replaceChildren(
      el("h3", "", "동네별 원룸 월세 시세"),
      el("p", "rent-note", "시세 정보를 불러오지 못했어요. 잠시 후 다시 확인해 주세요."),
    );
    card.querySelector("h3").id = "rent-stats-title";
  }

  function isValid(data) {
    return data && Array.isArray(data.areas) && data.period && data.criteria
      && data.areas.every(area => Array.isArray(area.rents) && Array.isArray(area.histogram) && Array.isArray(area.dongs));
  }

  document.querySelectorAll(".area-chips button").forEach(chip => chip.addEventListener("click", () => {
    query = chip.dataset.area;
    if (stats) render();
  }));
  document.querySelector("#room-search-form")?.addEventListener("submit", () => {
    query = areaInput.value;
    if (stats) render();
  });
  budgetInput.addEventListener("input", () => {
    if (!stats) return;
    render();
    const budgetLine = card.querySelector(".rent-area[open] .rent-budget, :scope > .rent-detail .rent-budget");
    const areaName = budgetLine?.closest(".rent-area")?.querySelector("summary").textContent ?? findArea(query)?.name;
    const message = budgetLine ? areaName + " · " + budgetLine.textContent : "";
    if (budgetStatus.textContent !== message) budgetStatus.textContent = message;
  });

  fetch(STATS_URL, { cache: "no-cache" })
    .then(response => {
      if (!response.ok) throw new Error(`rent-stats HTTP ${response.status}`);
      return response.json();
    })
    .then(data => {
      if (!isValid(data)) throw new Error("rent-stats: 형식이 맞지 않아요");
      stats = data;
      if (stats.areas.length) expandedAreas.add(stats.areas[0].name);
      render();
    })
    .catch(error => {
      console.warn("[rent-stats]", error); // 원인은 개발자 콘솔에, 화면에는 사용자 문구만
      showError();
    });
})();
