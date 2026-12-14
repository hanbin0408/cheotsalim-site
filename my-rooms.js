// ---- 내가 본 방: 매물 글 붙여넣기 → 주소 확인 → 저장 → 시세 비교·건축물대장·확인 질문 ----
// 붙여넣은 글은 이 브라우저 안에서만 읽고, 값(숫자·주소)만 이 브라우저 localStorage에 저장한다.
// 주소는 첫살림 서버(/api/geocode, /api/building)를 거쳐 카카오·국토부 조회에만 쓴다.
// DOM은 textContent로만 채운다. app.js의 방 목록·주변 시설·비용 계산기·현장 체크를 그대로 쓴다.
(() => {
  const STORE_KEY = "cheotsalim-my-rooms-v1";
  const STATS_URL = "data/rent-stats.json";
  const REQUEST_TIMEOUT_MS = 8000;
  const MAX_ROOMS = 30;
  const { parseListing } = globalThis.CheotsalimListing ?? {};
  const { findStatsArea, rentPercentile, cautions } = globalThis.CheotsalimInsight ?? {};
  const layout = document.querySelector(".room-layout");
  const roomSelected = document.querySelector("#room-selected");
  if (!layout || !roomSelected || !parseListing || !findStatsArea) {
    console.warn("[my-rooms] 필요한 요소나 스크립트가 없어요 (listing-parse.js, room-insight.js 순서 확인)");
    return;
  }

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const monthLabel = ym => `${ym.slice(0, 4)}.${ym.slice(4)}`;
  const statsPeriod = stats => `${monthLabel(stats.period.from)}~${monthLabel(stats.period.to)} 계약`;
  const man = value => `${Number(value).toLocaleString("ko-KR")}만 원`;

  async function getJson(url) {
    const request = url.startsWith("api/") ? fetchServerFeature : fetch;
    const response = await request(url, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.error || `HTTP ${response.status}`);
    return body;
  }
  let statsPromise;
  const loadStats = () => (statsPromise ??= getJson(STATS_URL).catch(error => {
    statsPromise = undefined;
    throw error;
  }));

  // ---- 저장소: app.js가 같은 객체를 계속 받아야 선택이 유지되므로 메모리 배열을 그대로 돌려준다 ----
  const isValidRoom = room => room && room.mine === true && typeof room.name === "string"
    && [room.deposit, room.rent, room.fees].every(Number.isFinite)
    && room.area && Number.isFinite(room.area.x) && Number.isFinite(room.area.y);
  let rooms = [];
  try { rooms = JSON.parse(localStorage.getItem(STORE_KEY) || "[]").filter(isValidRoom) } catch { rooms = [] }
  function persist() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(rooms));
      return true;
    } catch {
      return false;
    }
  }
  window.CheotsalimMyRooms = { rooms: () => rooms };

  // ---- 추가 카드 ----
  const card = el("details", "my-room");
  card.id = "my-room";
  const summary = el("summary", "", "내가 본 방 추가하기");
  card.append(summary);
  const intro = el("p", "my-room-intro", "직방·다방·네이버부동산 같은 곳에서 본 방의 글을 복사해 붙여넣으면 금액과 주소를 찾아 채워요. 시세 비교·주변 시설·건축물대장·비용 계산·현장 체크를 한 번에 볼 수 있어요.");
  const links = el("p", "my-room-links");
  links.append(el("span", "", "매물 찾아보기:"));
  for (const [label, href] of [["네이버부동산", "https://new.land.naver.com/"], ["직방", "https://www.zigbang.com/"], ["다방", "https://www.dabangapp.com/"]]) {
    const link = el("a", "", `${label} ↗`);
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    links.append(link);
  }

  // ---- 어디를 복사·캡처하면 되는지 안내 (네이버부동산 화면 2026.12 기준) ----
  const guide = el("details", "my-room-guide");
  guide.append(el("summary", "", "어디를 복사·캡처하면 되나요?"));
  const guideList = el("ol", "my-room-guide-steps");
  for (const [title, detail] of [
    ["매물 맨 위", "가격(예: 월세 1,000/55), 면적·층(예: 33㎡ (전용19) | 3/5층), 관리비가 모여 있는 부분이에요. 이 부분 하나면 대부분 채워져요."],
    ["기본 정보 (있으면 더 정확해요)", "전용면적(예: 19.83㎡)과 해당층/총층(예: 3/5층) 줄이에요."],
    ["위치", "주소 줄이에요. 동까지만 나오면 번지는 중개사에게 물어서 직접 넣어 주세요. 번지가 있어야 건축물대장을 볼 수 있어요."],
  ]) {
    const item = el("li");
    item.append(el("strong", "", title), el("span", "", ` — ${detail}`));
    guideList.append(item);
  }
  guide.append(
    guideList,
    el("p", "my-room-guide-note", "대출·실거래가·중개사(이름·전화·사무소 주소) 부분은 넣지 않아도 돼요. 같이 들어가도 읽지 않고 건너뛰어요."),
  );

  const form = el("form", "my-room-form");
  form.noValidate = true;
  const field = (id, label, input) => {
    const wrap = el("div", "my-room-field");
    const labelNode = el("label", "", label);
    labelNode.htmlFor = id;
    input.id = id;
    wrap.append(labelNode, input);
    return wrap;
  };
  const input = (type, attrs = {}) => Object.assign(document.createElement("input"), { type, ...attrs });

  const paste = Object.assign(document.createElement("textarea"), { rows: 4, maxLength: 5000, placeholder: "예: 보증금 1000 / 월세 55 / 관리비 7만\n서울 마포구 노고산동 31-10, 전용 6평, 3층" });
  const parseButton = el("button", "button button-secondary", "글에서 자동 채우기");
  parseButton.type = "button";
  const parseStatus = el("p", "my-room-status");
  parseStatus.setAttribute("role", "status");

  const nameInput = input("text", { maxLength: 30, placeholder: "예: 노고산동 3층 방" });
  const addressInput = input("text", { maxLength: 100, placeholder: "예: 서울 마포구 노고산동 31-10", autocomplete: "off" });
  const checkAddress = el("button", "button button-secondary", "주소 확인");
  checkAddress.type = "button";
  const addressStatus = el("p", "my-room-status");
  addressStatus.setAttribute("role", "status");
  const money = () => input("number", { min: 0, step: "any", inputMode: "decimal" });
  const depositInput = money();
  const rentInput = money();
  const feesInput = money();
  const areaInput = input("number", { min: 0, step: "any", inputMode: "decimal" });
  const floorInput = input("text", { maxLength: 20, placeholder: "예: 3층, 반지하, 옥탑" });
  const formError = el("p", "my-room-error");
  formError.setAttribute("role", "alert");
  const saveButton = el("button", "button button-primary", "저장하고 분석하기");
  saveButton.type = "submit";

  const addressRow = el("div", "my-room-address");
  addressRow.append(field("my-room-address", "주소 (번지까지 쓰면 건축물대장도 볼 수 있어요)", addressInput), checkAddress);
  const grid = el("div", "my-room-grid");
  grid.append(
    field("my-room-deposit", "보증금 (만 원)", depositInput),
    field("my-room-rent", "월세 (만 원)", rentInput),
    field("my-room-fees", "관리비 (만 원, 없으면 0)", feesInput),
    field("my-room-area", "전용면적 (㎡)", areaInput),
    field("my-room-floor", "층", floorInput),
    field("my-room-name", "방 이름 (선택)", nameInput),
  );
  const privacy = el("p", "my-room-privacy", "붙여넣은 글은 이 브라우저 안에서만 읽어요. 저장한 방은 이 브라우저에만 남고, 주소는 첫살림 서버를 거쳐 카카오·국토부 조회에만 쓰여요.");
  form.append(field("my-room-paste", "매물 글 붙여넣기", paste), parseButton, parseStatus, addressRow, addressStatus, grid, formError, saveButton, privacy);

  const list = el("ul", "my-room-list");
  card.append(intro, links, guide, form, list);
  layout.after(card);

  // ---- 자동 채우기 ----
  let place = null; // 확인된 주소 (/api/geocode 결과)
  parseButton.addEventListener("click", () => {
    const parsed = parseListing(paste.value);
    const fill = (target, value) => { if (value != null) target.value = value; };
    fill(depositInput, parsed.deposit);
    fill(rentInput, parsed.rent);
    fill(feesInput, parsed.fees);
    fill(areaInput, parsed.areaM2);
    fill(floorInput, parsed.floor?.label);
    if (parsed.address && parsed.address !== addressInput.value) {
      addressInput.value = parsed.address;
      place = null;
      addressStatus.textContent = "주소를 찾았어요. [주소 확인]을 눌러 주세요.";
    }
    parseStatus.textContent = parsed.found.length
      ? `찾았어요: ${parsed.found.join(", ")}${parsed.missing.length ? ` · 직접 넣어 주세요: ${parsed.missing.join(", ")}` : ""}. 값이 맞는지 꼭 확인해 주세요.`
      : "글에서 금액이나 주소를 찾지 못했어요. 아래 칸에 직접 넣어 주세요.";
  });

  // ---- 주소 확인 ----
  addressInput.addEventListener("input", () => {
    place = null;
    addressStatus.textContent = "";
  });
  async function confirmAddress() {
    const query = addressInput.value.trim();
    if (!query) {
      addressStatus.textContent = "주소를 넣어 주세요.";
      return null;
    }
    checkAddress.disabled = true;
    addressStatus.textContent = "주소를 확인하고 있어요…";
    try {
      const result = await getJson(`api/geocode?${new URLSearchParams({ query })}`);
      if (!result.found) {
        addressStatus.textContent = "이 주소를 찾지 못했어요. 구·동·번지를 확인해 주세요.";
        return null;
      }
      place = result;
      addressStatus.textContent = `확인했어요: ${result.address}${result.roadAddress ? ` (${result.roadAddress})` : ""}${result.lot ? "" : " · 번지가 없어 건축물대장은 볼 수 없어요"}`;
      return result;
    } catch (error) {
      addressStatus.textContent = error instanceof ServerVersionRequired
        ? "주소 확인은 서버 버전에서만 할 수 있어요."
        : "지금은 주소를 확인할 수 없어요. 잠시 후 다시 해 주세요.";
      return null;
    } finally {
      checkAddress.disabled = false;
    }
  }
  checkAddress.addEventListener("click", confirmAddress);

  // ---- 저장 ----
  function readNumber(target, label, required) {
    const raw = target.value.trim();
    if (!raw) {
      if (required) throw new RangeError(`${label} 칸을 채워 주세요.`);
      return null;
    }
    const value = Number(raw);
    if (!Number.isFinite(value) || value < 0) throw new RangeError(`${label} 칸에는 0 이상의 숫자를 넣어 주세요.`);
    return value;
  }
  function uniqueName(base) {
    let name = base;
    for (let n = 2; rooms.some(room => room.name === name); n++) name = `${base} (${n})`;
    return name;
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    formError.textContent = "";
    let values;
    try {
      values = {
        deposit: readNumber(depositInput, "보증금", true),
        rent: readNumber(rentInput, "월세", true),
        fees: readNumber(feesInput, "관리비", true),
        areaM2: readNumber(areaInput, "전용면적", false),
      };
    } catch (error) {
      formError.textContent = error.message;
      return;
    }
    if (rooms.length >= MAX_ROOMS) {
      formError.textContent = `방은 ${MAX_ROOMS}개까지 저장할 수 있어요. 필요 없는 방을 지워 주세요.`;
      return;
    }
    const confirmed = place ?? await confirmAddress();
    if (!confirmed) {
      formError.textContent = "주소를 확인해야 저장할 수 있어요.";
      return;
    }
    let statsArea = null;
    try { statsArea = findStatsArea(await loadStats(), confirmed.dong) } catch { statsArea = null }
    const floorText = floorInput.value.trim();
    const room = {
      id: `r${Date.now().toString(36)}`,
      mine: true,
      name: uniqueName(nameInput.value.trim() || `${confirmed.dong ?? "내가 본"} 방`),
      ...values,
      floor: floorText ? parseListing(/층|지하|옥탑/.test(floorText) ? floorText : `${floorText}층`).floor ?? { label: floorText, level: null } : null,
      address: confirmed.address,
      roadAddress: confirmed.roadAddress,
      dong: confirmed.dong,
      lot: confirmed.lot,
      area: {
        name: confirmed.dong ?? confirmed.address,
        keywords: [confirmed.address, confirmed.roadAddress, statsArea?.chip, statsArea?.name, ...(statsArea?.dongs ?? [])].filter(Boolean).join(" ").toLowerCase(),
        x: confirmed.x,
        y: confirmed.y,
      },
    };
    rooms = [room, ...rooms];
    if (!persist()) formError.textContent = "브라우저 저장 공간에 저장하지 못했어요. 이 화면을 닫으면 사라져요.";
    form.reset();
    place = null;
    parseStatus.textContent = "";
    addressStatus.textContent = `저장했어요: ${room.name}`;
    renderList();
    refreshRooms(room);
  });

  // ---- 저장한 방 목록 (지우기) ----
  function renderList() {
    list.replaceChildren(...rooms.map(room => {
      const item = el("li");
      item.append(el("span", "", `${room.name} · 월 ${room.rent + room.fees}만 원 · 보증금 ${man(room.deposit)}`));
      const remove = el("button", "my-room-remove", "지우기");
      remove.type = "button";
      remove.setAttribute("aria-label", `${room.name} 지우기`);
      remove.addEventListener("click", () => {
        if (remove.dataset.confirm !== "1") {
          remove.dataset.confirm = "1";
          remove.textContent = "한 번 더 누르면 지워요";
          return;
        }
        rooms = rooms.filter(other => other !== room);
        persist();
        renderList();
        refreshRooms();
      });
      item.append(remove);
      return item;
    }));
    summary.textContent = rooms.length ? `내가 본 방 추가하기 · 저장한 방 ${rooms.length}개` : "내가 본 방 추가하기";
  }

  function refreshRooms(selectRoom) {
    const api = window.cheotsalimRooms;
    if (!api) return;
    if (selectRoom) {
      // 새로 저장한 방이 목록에 보이도록 지역 필터를 풀고 그 방을 고른다.
      document.querySelector('.area-chips button[data-area=""]')?.click();
      api.refresh();
      const cardButton = [...document.querySelectorAll("#room-results [data-room]")].find(button => button.dataset.room === selectRoom.name);
      cardButton?.click();
      cardButton?.scrollIntoView({ block: "nearest" });
    } else {
      api.refresh();
    }
  }

  // ---- 고른 방 분석 ----
  const analysis = el("div", "my-room-analysis");
  analysis.setAttribute("aria-live", "polite");
  analysis.hidden = true;
  roomSelected.after(analysis);
  let analysisToken = 0;
  new MutationObserver(() => { if (roomSelected.hidden) analysis.hidden = true }).observe(roomSelected, { attributes: true, attributeFilter: ["hidden"] });

  function row(label, value) {
    const item = el("div", "my-room-row");
    item.append(el("dt", "", label), el("dd", "", value));
    return item;
  }

  async function showAnalysis(room) {
    const token = ++analysisToken;
    analysis.hidden = false;
    const facts = el("dl", "my-room-facts");
    facts.append(row("주소", room.address));
    if (room.areaM2 != null) facts.append(row("전용면적", `${room.areaM2}㎡ (약 ${(room.areaM2 / 3.3058).toFixed(1)}평)`));
    if (room.floor) facts.append(row("층", room.floor.label));
    const market = el("p", "my-room-market", "동네 시세와 비교하는 중이에요…");
    const building = el("div", "my-room-building");
    building.append(el("h4", "", "건축물대장"), el("p", "", room.lot ? "불러오는 중이에요…" : "번지가 없는 주소라 건축물대장을 볼 수 없어요."));
    const cautionBox = el("div", "my-room-cautions");
    const ledger = el("p", "my-room-ledger", "위반건축물 여부는 세움터에서 건축물대장을 무료로 열람해 확인하고, 근저당·압류는 인터넷등기소에서 등기부등본으로 확인해 보세요.");
    analysis.replaceChildren(el("h4", "", "이 방 살펴보기"), facts, market, building, cautionBox, ledger);

    let percentile = null;
    try {
      const stats = await loadStats();
      const area = findStatsArea(stats, room.dong);
      percentile = area?.count ? rentPercentile(area.rents, room.rent) : null;
      market.textContent = percentile != null
        ? `${area.chip} 원룸 계약 ${area.count.toLocaleString("ko-KR")}건 중 ${percentile}%가 월세 ${room.rent}만 원 이하예요 (중간값 ${area.rent.median}만 원, ${statsPeriod(stats)}).`
        : "이 동네는 아직 시세 데이터가 없어요. 지금은 대학로·신촌·사당만 비교할 수 있어요.";
    } catch {
      market.textContent = "동네 시세를 불러오지 못했어요.";
    }
    if (token !== analysisToken) return;

    let buildingInfo = null;
    if (room.lot) {
      try {
        buildingInfo = await getJson(`api/building?${new URLSearchParams(room.lot)}`);
        if (token !== analysisToken) return;
        const body = el("dl", "my-room-facts");
        if (!buildingInfo.found) {
          building.replaceChildren(el("h4", "", "건축물대장"), el("p", "", "이 번지의 건축물대장(표제부)을 찾지 못했어요. 주소를 다시 확인하거나 세움터에서 직접 열람해 보세요."));
        } else {
          if (buildingInfo.name) body.append(row("건물 이름", buildingInfo.name));
          body.append(row("주용도", buildingInfo.mainPurpose ?? "정보 없음"));
          if (buildingInfo.otherPurpose) body.append(row("기타 용도", buildingInfo.otherPurpose));
          if (buildingInfo.approvalDate) body.append(row("사용승인일", buildingInfo.approvalDate));
          if (buildingInfo.floorsAbove != null) body.append(row("층수", `지상 ${buildingInfo.floorsAbove}층${buildingInfo.floorsBelow ? ` · 지하 ${buildingInfo.floorsBelow}층` : ""}`));
          building.replaceChildren(el("h4", "", "건축물대장"), body, el("p", "my-room-source", "출처: 국토교통부 건축물대장 표제부. 같은 번지에 건물이 여러 동이면 첫 번째 건물이에요."));
        }
      } catch (error) {
        if (token !== analysisToken) return;
        const message = error instanceof ServerVersionRequired
          ? "건축물대장 조회는 서버 버전에서만 할 수 있어요. 세움터에서 직접 열람해 보세요."
          : "지금은 건축물대장을 불러올 수 없어요. 세움터에서 직접 열람해 보세요.";
        building.replaceChildren(el("h4", "", "건축물대장"), el("p", "", message));
      }
    }

    const items = cautions({ percentile, building: buildingInfo?.found ? buildingInfo : null, floor: room.floor });
    if (items.length) {
      const ul = el("ul");
      for (const item of items) ul.append(el("li", item.level === "high" ? "is-high" : "", item.text));
      cautionBox.replaceChildren(el("h4", "", "계약 전에 확인해 볼 것"), ul);
    }
  }

  document.addEventListener("cheotsalim:room-selected", event => {
    if (event.detail?.mine) showAnalysis(event.detail);
    else {
      analysisToken++;
      analysis.hidden = true;
    }
  });

  renderList();
  if (rooms.length) refreshRooms();
})();
