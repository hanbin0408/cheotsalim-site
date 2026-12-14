const sourceLinks={hug:{label:"HUG 안심전세 앱 안내",url:"https://www.khug.or.kr/hug/web/ci/cc/cicc000021.jsp"},molit:{label:"국토교통부 안전한 집",url:"https://molit.go.kr/2023safehome/main.jsp"},gov:{label:"정부24 주택 임대차신고",url:"https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=16130000132&HighCtgCD=A01010&tp_seq="}};
const stages={view:{questions:[{id:"view-light",text:"창문을 열고 채광과 환기를 확인해도 될까요?",why:"방 안의 밝기와 공기 흐름을 직접 살펴봐요.",tag:"방 상태"},{id:"view-water",text:"수도·온수·난방을 지금 확인해 봐도 될까요?",why:"사용이 가능한지 작동 상태를 확인해요.",tag:"시설"},{id:"view-repair",text:"지금 보이는 하자는 입주 전 수리 가능한가요?",why:"수리 범위와 시기를 서로 확인해 둬요.",tag:"수리 약속"},{id:"view-fee",text:"관리비에 포함되는 항목을 알려주실 수 있나요?",why:"별도 납부 항목과 금액도 함께 물어봐요.",tag:"비용"}]},terms:{questions:[{id:"terms-rent",text:"월세와 관리비, 각각 얼마이고 납부일은 언제인가요?",why:"매달 나가는 비용과 날짜를 구분해 확인해요.",tag:"월 지출"},{id:"terms-utility",text:"전기·가스·수도 요금은 어떻게 정산하나요?",why:"별도 계량인지, 정산 방법이 있는지 물어봐요.",tag:"공과금"},{id:"terms-repair",text:"고장이나 수리가 생기면 누구에게 연락하나요?",why:"연락할 곳과 처리 절차를 미리 알아둬요.",tag:"관리"},{id:"terms-move",text:"입주 가능일과 현재 거주자의 퇴거일은 언제인가요?",why:"입주 일정과 방을 넘겨받는 시점을 맞춰요.",tag:"일정"}]},before:{questions:[{id:"before-registry",text:"등기부등본에 나온 소유자가 계약하실 분과 같은가요?",why:"인터넷등기소에서 등기사항증명서를 직접 떼어 소유자·압류(갑구)와 근저당권(을구)을 확인해요. 대리인이면 위임장과 인감증명서도 함께 봐요.",tag:"권리 확인",critical:true},{id:"before-owner-info",text:"가계약금을 보내기 전에 다른 세입자의 보증금 정보와 집주인의 납세증명서를 볼 수 있을까요?",why:"보증금 반환에 영향을 주는 정보를 돈을 보내기 전에 확인해요. 법은 계약 체결 시 해당 주택의 확정일자 부여일·차임·보증금 등 정보와 국세·지방세 납세증명서를 제시하도록 해요. (주택임대차보호법 제3조의7)",tag:"보증금",critical:true},{id:"before-address",text:"계약할 집의 주소와 호수를 정확히 확인했나요?",why:"안내받은 방과 문서에 적힌 집이 같은지 비교해요.",tag:"대상 확인"},{id:"before-party",text:"계약 상대방의 이름과 계약서 이름을 확인했나요?",why:"누구와 어떤 내용으로 약속하는지 점검해요.",tag:"상대 확인"},{id:"before-terms",text:"보증금·월세·기간·입주일이 글로 정리됐나요?",why:"서로 합의한 핵심 조건을 한 항목씩 대조해요.",tag:"조건 기록"},{critical:true,id:"before-return",text:"가계약금의 반환·취소 조건을 확인했나요?",why:"입금 전 조건을 문자나 문서로 남기고 이해해요.",tag:"입금 전"}]},contract:{questions:[{id:"contract-registry",text:"오늘 날짜로 등기부등본을 다시 확인해도 될까요?",why:"처음 봤을 때와 계약하는 날 사이에 소유자나 근저당이 바뀌지 않았는지 확인해요.",tag:"권리관계",critical:true},{id:"contract-info-recheck",text:"전에 확인한 보증금 정보나 권리관계에 달라진 내용은 없나요?",why:"가계약 전에 받은 정보가 계약 당일까지 그대로인지 다시 확인해요.",tag:"보증금",critical:true},{id:"contract-terms",text:"보증금, 월세, 관리비와 계약 기간이 이야기한 내용과 같은가요?",why:"말로 합의한 조건과 계약서가 같은지, 관리비에 무엇이 포함되는지 확인해요.",tag:"계약조건",critical:true},{id:"contract-special-terms",text:"입주 전에 수리해 주기로 한 내용을 특약에 적어 주실 수 있을까요?",why:"수리 범위와 완료 날짜를 글로 남기면 나중 분쟁을 줄일 수 있어요. (민법 제623조)",tag:"특약"},{id:"contract-documents",text:"서명한 계약서와 중개대상물 확인·설명서를 받을 수 있을까요?",why:"중개사를 통해 계약했다면 두 서류를 받아 보관해요. (공인중개사법 제25조 제3항, 제26조 제1항)",tag:"서류"}]},movein:{questions:[{id:"movein-registry",text:"잔금을 보내기 전에 등기부등본을 한 번 더 확인해도 될까요?",why:"계약일과 입주일 사이에 새 근저당이나 소유자 변경이 없는지 확인해요.",tag:"잔금",critical:true},{id:"movein-registration",text:"입주하는 날 바로 전입신고를 하면 될까요?",why:"대항력은 집을 넘겨받고 전입신고를 마친 다음 날 0시부터 생겨요. 전입신고 기한은 14일이지만 입주 당일에 하는 게 좋아요. (주택임대차보호법 제3조 제1항, 주민등록법 제16조 제1항)",tag:"전입신고",critical:true},{id:"movein-lease-report",text:"이 계약도 임대차 신고 대상인가요? 제가 직접 신고해도 될까요?",why:"보증금 6천만 원 초과 또는 월세 30만 원 초과면 계약일부터 30일 안에 신고해요. 계약서를 첨부하면 임차인 혼자 신고할 수 있어요. (부동산 거래신고 등에 관한 법률 제6조의2)",tag:"임대차 신고",critical:true},{id:"movein-fixed-date",text:"제 계약서에 확정일자가 부여됐는지 어떻게 확인하나요?",why:"우선변제권에는 전입신고에 더해 확정일자가 필요해요. 임대차 신고 때 계약서를 함께 내야 확정일자가 부여된 것으로 봐요. (주택임대차보호법 제3조의2 제2항, 부동산거래신고법 제6조의5 제3항)",tag:"확정일자",critical:true},{id:"movein-condition",text:"입주할 때 기존 파손이나 하자를 사진으로 남겨도 될까요?",why:"벽지·바닥·가전 상태를 날짜와 함께 남기면 퇴실할 때 수리비 분쟁을 줄일 수 있어요.",tag:"하자 기록"}]}};
const terms=[{name:"보증금",category:"money",label:"돈과 비용",summary:"계약을 위해 맡기는 금액이에요.",definition:"임대차 계약에서 임차인이 임대인에게 맡기는 금액을 말해요. 정확한 금액과 돌려받는 시점·조건은 계약서의 내용을 확인하세요.",prompt:"보증금은 언제, 어떤 계좌로 보내면 되나요? 계약서에도 같은 금액이 적히나요?",source:"hug"},{name:"월세(차임)",category:"money",label:"돈과 비용",summary:"집을 사용하는 대가로 매달 내는 돈이에요.",definition:"매달 납부하는 임대료를 말해요. 계약서에 적힌 금액, 납부일, 납부 방법을 확인하세요.",prompt:"월세 금액과 매달 납부일, 입금 계좌를 함께 확인할 수 있을까요?",source:"hug"},{name:"관리비",category:"money",label:"돈과 비용",summary:"공용 공간이나 건물 관리에 드는 비용이에요.",definition:"건물이나 공용 부분을 관리하는 데 드는 비용을 말해요. 항목과 금액은 건물·계약마다 다를 수 있으니 포함·별도 항목을 직접 물어보세요.",prompt:"관리비에는 어떤 항목이 포함되고, 별도로 내는 비용은 무엇인가요?",source:"molit"},{name:"가계약금",category:"money",label:"돈과 비용",summary:"정식 계약 전에 주고받는 돈을 가리킬 때 쓰는 말이에요.",definition:"현장에서 사전 지급금을 가리킬 때 쓰이지만, 이름만으로 반환 여부나 법적 효과를 판단할 수는 없어요. 보내기 전에 금액·조건·반환 기준을 문서나 메시지로 확인하세요.",prompt:"입금 전에 금액, 반환·취소 조건, 받는 사람을 글로 확인할 수 있을까요?",source:"hug"},{name:"임대인",category:"people",label:"사람과 계약",summary:"집을 빌려주는 계약 상대방이에요.",definition:"주택을 빌려주는 사람을 가리켜요. 계약서에 적힌 상대방과 실제 계약하는 사람이 누구인지 확인하세요. 대리인이 나온 경우 추가 확인이 필요할 수 있어요.",prompt:"계약서에 적힐 임대인과 실제 계약을 진행하는 분이 같은 분인가요?",source:"hug"},{name:"공인중개사",category:"people",label:"사람과 계약",summary:"부동산 거래를 중개하는 자격을 가진 사람이에요.",definition:"부동산 거래를 중개하는 공인된 자격을 가진 사람을 말해요. 중개사무소와 담당자 정보를 확인하고, 계약 관련 설명을 기록해 두세요.",prompt:"중개사무소 이름과 담당 공인중개사 정보를 확인할 수 있을까요?",source:"hug"},{name:"등기사항증명서",category:"documents",label:"서류와 확인",summary:"부동산의 표시와 권리 관계 등을 확인하는 문서예요.",definition:"부동산의 표시와 소유권·담보권 등 등기된 권리 사항을 확인하는 문서예요. 문서만으로 모든 상황을 판단하기 어려우므로 공식 발급 자료와 전문가 설명을 함께 확인하세요.",prompt:"이 집의 주소·호수와 서류의 표시가 일치하는지 같이 확인할 수 있을까요?",source:"hug"},{name:"건축물대장",category:"documents",label:"서류와 확인",summary:"건물의 기본 정보와 용도 등을 살펴보는 공적 장부예요.",definition:"건물의 위치, 구조, 용도 등 건축물 정보를 확인하는 공적 장부예요. 실제 공간과 문서에 적힌 정보가 같은지 공식 발급본으로 비교할 수 있어요.",prompt:"건축물대장에 적힌 용도와 현재 방의 사용 상태를 확인할 수 있을까요?",source:"molit"}];
const docPoints=[{n:"01",title:"집의 표시",desc:"안내받은 주소·호수와 문서에 적힌 정보가 같은지 비교해요."},{n:"02",title:"계약 상대방",desc:"계약서에 적힐 임대인과 실제 계약 진행자가 누구인지 확인해요."},{n:"03",title:"보증금",desc:"합의한 금액과 지급 시기를 문서에서 함께 확인해요."},{n:"04",title:"월세와 납부일",desc:"매달 내는 금액과 납부 날짜·방법이 합의 내용과 같은지 봐요."},{n:"05",title:"특약·수리 약속",desc:"수리 범위나 서로 합의한 내용을 구체적으로 적었는지 확인해요."}];
const storeKey="cheotsalim-checks-v1";let checked={};try{checked=JSON.parse(localStorage.getItem(storeKey)||"{}")}catch{checked={}}let currentStage="view";let currentFilter="all";
const $=(s,p=document)=>p.querySelector(s);const $$=(s,p=document)=>[...p.querySelectorAll(s)];

class ServerVersionRequired extends Error {}
async function fetchServerFeature(path, options) {
  // 공개 정적 사이트에서는 주소 등의 입력값을 호스팅 서버로 보내지 않는다.
  if (location.hostname.endsWith(".github.io") || location.protocol === "file:") {
    throw new ServerVersionRequired();
  }
  const response = await fetch(path, options);
  if (response.status === 404 || response.status === 405) throw new ServerVersionRequired();
  return response;
}
let questionIndex = 0;

function playMotion(element, className, ...otherClasses) {
  element.classList.remove(className, ...otherClasses);
  // Restart the CSS animation even when multiple clicks arrive before a paint.
  void element.offsetWidth;
  element.classList.add(className);
}

function slideQuestion(offset) {
  if ($("#field-card").hidden) return;
  const direction = offset > 0 ? "question-forward" : "question-backward";
  const opposite = offset > 0 ? "question-backward" : "question-forward";
  playMotion($("#field-copy"), direction, opposite);
}

function save() {
  try { localStorage.setItem(storeKey, JSON.stringify(checked)); } catch {}
  renderStage();
}

function selectStage(stage) {
  if (currentStage !== stage) {
    $("#field-copy").classList.remove("question-forward", "question-backward");
    currentStage = stage;
    questionIndex = 0;
  }
  renderStage();
}

function renderStage() {
  const questions = stages[currentStage].questions;
  const question = questions[questionIndex];
  const done = questions.filter(item => checked[item.id]).length;
  const view = stages.view.questions;
  $("#home-count").textContent = view.filter(item => checked[item.id]).length + " / " + view.length;
  $("#stage-select").value = currentStage;
  $("#stage-progress").textContent = done + "/" + questions.length + " 확인";
  const progress = $("#stage-bar");
  progress.max = questions.length;
  progress.value = done;
  $(".stage-meter-fill").style.setProperty("--checked-ratio", done / questions.length);

  $("#question-meta").textContent = "질문 " + (questionIndex + 1) + "/" + questions.length + " · " +
    (question.critical ? "중요 · " : "") + question.tag + (checked[question.id] ? " · 확인함" : "");
  const heading = $("#field-question");
  if (heading.textContent !== question.text) heading.textContent = question.text;
  $("#field-help").textContent = question.why;
  $("#prev-question").setAttribute("aria-disabled", String(questionIndex === 0));
  $("#next-question").setAttribute("aria-disabled", String(questionIndex === questions.length - 1));
  const criticalLeft = questions.filter(item => item.critical && !checked[item.id]).length;
  $("#stage-critical").textContent = criticalLeft ? "중요 확인 " + criticalLeft + "개가 남았어요." : "";

  $("#question-list").innerHTML = questions.map(item =>
    '<label class="question-item' + (item.critical ? " is-critical" : "") + '"><input type="checkbox" data-check="' + item.id + '"' +
    (checked[item.id] ? " checked" : "") + '><span class="question-text"><b>' + item.text +
    '</b><small>' + item.why + '</small></span><span class="question-tag">' +
    (item.critical ? '중요 · ' : '') + item.tag + '</span></label>'
  ).join("");
}

function moveQuestion(offset) {
  const nextIndex = questionIndex + offset;
  if (nextIndex < 0 || nextIndex >= stages[currentStage].questions.length) return;
  questionIndex = nextIndex;
  renderStage();
  slideQuestion(offset);
}

function confirmQuestion() {
  checked[stages[currentStage].questions[questionIndex].id] = true;
  const previous = questionIndex;
  questionIndex = Math.min(questionIndex + 1, stages[currentStage].questions.length - 1);
  save();
  if (questionIndex !== previous) slideQuestion(1);
  playMotion($("#confirm-question"), "check-pulse");
}

$("#stage-select").addEventListener("change", event => selectStage(event.target.value));
$("#prev-question").addEventListener("click", () => moveQuestion(-1));
$("#next-question").addEventListener("click", () => moveQuestion(1));
$("#confirm-question").addEventListener("click", confirmQuestion);
$("#skip-question").addEventListener("click", () => moveQuestion(1));
$("#list-toggle").addEventListener("click", event => {
  const list = $("#question-list");
  list.hidden = !list.hidden;
  const card = $("#field-card");
  card.hidden = !list.hidden;
  $("#field-copy").classList.remove("question-forward", "question-backward");
  $("#confirm-question").classList.remove("check-pulse");
  playMotion(list.hidden ? card : list, "check-view-enter");
  event.currentTarget.textContent = list.hidden ? "목록 보기" : "한 질문씩 보기";
  event.currentTarget.setAttribute("aria-expanded", String(!list.hidden));
});
$("#question-list").addEventListener("change", event => {
  const input = event.target;
  checked[input.dataset.check] = input.checked;
  save();
  $("#question-list").querySelector('[data-check="' + input.dataset.check + '"]').focus();
});

function renderTerms(){const query=$("#term-search").value.trim().toLocaleLowerCase();const found=terms.filter(t=>(currentFilter==="all"||t.category===currentFilter)&&`${t.name} ${t.summary} ${t.definition}`.toLocaleLowerCase().includes(query));$("#term-grid").innerHTML=found.map(t=>`<button class="term-card" data-term="${t.name}"><span class="term-category">${t.label}</span><h3>${t.name}</h3><p>${t.summary}</p><span class="term-open">뜻과 질문 보기</span></button>`).join("");$("#empty-state").hidden=found.length>0;$("#search-hint").textContent=`${found.length}개 용어`;$$(".term-card").forEach(card=>card.addEventListener("click",()=>openTerm(card.dataset.term)))}
function openTerm(name){const t=terms.find(x=>x.name===name);if(!t)return;$("#dialog-category").textContent=t.label;$("#dialog-title").textContent=t.name;$("#dialog-definition").textContent=t.definition;$("#dialog-prompt").textContent=t.prompt;$("#dialog-source").href=sourceLinks[t.source].url;$("#term-dialog").showModal()}
function renderDocPoints(){$("#doc-points").innerHTML=docPoints.map(p=>`<article class="doc-point"><button aria-label="${p.n} ${p.title} 위치 강조" data-point="${p.n}">${p.n}</button><div><h3>${p.title}</h3><p>${p.desc}</p></div></article>`).join("");$$(".doc-point button").forEach(button=>button.addEventListener("click",()=>{$$(".doc-point").forEach(el=>el.classList.toggle("active",el.contains(button)));$$(`.paper-line i`).forEach(mark=>mark.style.boxShadow="none");const target=$$(".paper-line i").find(i=>i.textContent===button.dataset.point);if(target)target.style.boxShadow="0 0 0 5px var(--mint-pale)"}))}
$$ (".filter-chip").forEach(chip=>chip.addEventListener("click",()=>{currentFilter=chip.dataset.filter;$$ (".filter-chip").forEach(c=>{c.classList.toggle("active",c===chip);c.setAttribute("aria-pressed",String(c===chip))});renderTerms()}));$("#term-search").addEventListener("input",renderTerms);$("#reset-checks").addEventListener("click",()=>{checked={};save()});$(".dialog-close").addEventListener("click",()=>$("#term-dialog").close());$("#term-dialog").addEventListener("click",e=>{if(e.target.id==="term-dialog")$("#term-dialog").close()});renderStage();renderTerms();renderDocPoints();

// ---- 홈 용어 검색: 입력하는 동안 맞는 용어를 바로 보여 주고, 하나로 좁혀지면 바로 연다 ----
const homeSearch = $("#home-term-search");
const homeSuggest = $("#home-term-suggest");
const homeStatus = $("#home-term-status");
const termText = t => `${t.name} ${t.summary} ${t.definition}`.toLocaleLowerCase();
const matchTerms = query => {
  const q = query.trim().toLocaleLowerCase();
  if (!q) return [];
  const exact = terms.filter(t => t.name.toLocaleLowerCase().startsWith(q));
  return [...exact, ...terms.filter(t => !exact.includes(t) && termText(t).includes(q))];
};

function renderHomeSuggest() {
  const found = matchTerms(homeSearch.value).slice(0, 3);
  homeSuggest.replaceChildren(...found.map(t => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.term = t.name;
    const name = document.createElement("b");
    name.textContent = t.name;
    const summary = document.createElement("span");
    summary.textContent = t.summary;
    button.append(name, summary);
    item.append(button);
    return item;
  }));
  homeSuggest.hidden = !found.length;
  homeStatus.textContent = homeSearch.value.trim() && !found.length
    ? "맞는 용어가 아직 없어요. 아래 자주 찾는 말을 눌러 보세요."
    : "";
}

// 화면별로 도구를 보여 주되, 기존 앵커와 브라우저 뒤로 가기를 유지한다.
const pages = $$("[data-page]");
const pageLinks = $$(".main-nav a");
const scrollPositions = new Map();
let activePage;
let shownHash;
let nextEntry = 0;
let activeEntry;

history.scrollRestoration = "manual";

function anchorTarget(hash) {
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

function showPage({ focusHeading = false, restoreScroll = false } = {}) {
  if (activeEntry !== undefined) scrollPositions.set(activeEntry, window.scrollY);
  if (!history.state?.toolEntry) {
    history.replaceState({ ...history.state, toolEntry: ++nextEntry }, "");
  }
  activeEntry = history.state.toolEntry;
  nextEntry = Math.max(nextEntry, activeEntry);
  shownHash = location.hash;

  const target = anchorTarget(shownHash);
  const section = target?.closest("[data-page]");
  const page = section?.dataset.page || (target?.id === "main" && activePage) || "home";
  const changed = page !== activePage;
  const animate = changed && (activePage !== undefined || page !== "home");
  if (changed) {
    activePage = page;
    pages.forEach(panel => {
      panel.classList.remove("page-enter");
      panel.hidden = panel.dataset.page !== page;
      if (panel.hidden) {
        $$(".histogram-enter, .room-row-enter, .question-forward, .question-backward, .check-pulse, .check-view-enter", panel).forEach(element => {
          element.classList.remove("histogram-enter", "room-row-enter", "question-forward", "question-backward", "check-pulse", "check-view-enter");
        });
      }
    });
    pageLinks.forEach(link => {
      if (link.hash === "#" + page || (link.hash === "#tools" && ["room-search", "glossary", "document-map"].includes(page))) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  if (restoreScroll && scrollPositions.has(activeEntry)) {
    window.scrollTo({ top: scrollPositions.get(activeEntry), behavior: "instant" });
  } else if (target && target.id !== page) {
    target.scrollIntoView({ behavior: "instant" });
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  const deepTarget = target && target.id !== page;
  if (focusHeading && (changed || deepTarget)) {
    const heading = deepTarget
      ? (target === section ? section.querySelector("h2") ?? target : target)
      : document.getElementById(page)?.querySelector(page === "home" ? "h1" : "h2");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }
  if (animate) pages.filter(panel => !panel.hidden).forEach(panel => panel.classList.add("page-enter"));
}

function navigateTo(hash, options) {
  if (location.hash !== hash) {
    history.pushState({ ...history.state, toolEntry: ++nextEntry }, "", hash);
  }
  showPage(options);
}

document.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute("download")) return;
  const target = anchorTarget(link.hash);
  if (!target?.closest("[data-page]")) return;
  event.preventDefault();
  if (link.dataset.stage) selectStage(link.dataset.stage);
  navigateTo(link.hash, { focusHeading: link.matches(".main-nav a, .brand, .situation-link, .tool-index a") });
});

window.addEventListener("popstate", () => showPage({ restoreScroll: true }));
window.addEventListener("hashchange", () => {
  if (shownHash !== location.hash) showPage();
});
showPage();

function goToGlossary(query) {
  currentFilter = "all";
  $$(".filter-chip").forEach(chip => (chip.classList.toggle("active", chip.dataset.filter === "all"), chip.setAttribute("aria-pressed", String(chip.dataset.filter === "all"))));
  const search = $("#term-search");
  search.value = query;
  renderTerms();
  navigateTo("#glossary");
  search.focus({ preventScroll: true });
}

homeSearch.addEventListener("input", renderHomeSuggest);
$("#home-term-form").addEventListener("submit", event => {
  event.preventDefault();
  const query = homeSearch.value.trim();
  const found = matchTerms(query);
  if (found.length === 1) {
    openTerm(found[0].name);
    return;
  }
  if (query && !found.length) {
    homeStatus.textContent = `"${query}"에 맞는 용어가 없어요. 전체 용어에서 골라 보세요.`;
  }
  goToGlossary(found.length ? query : "");
});
$("#home-term-form").addEventListener("click", event => {
  const target = event.target.closest("[data-term]");
  if (target) openTerm(target.dataset.term);
});

// ---- 원룸 비교: 지역 칩, 월 예산, 정렬 ----
// Sample rooms use public area landmarks as reference points, not private addresses.
const roomAreas = [
  { name: "대학로 · 혜화역", keywords: "서울 종로구 혜화동 명륜동 대학로 혜화역", x: 127.0019, y: 37.5823, prices: [[500,48,6],[1000,44,8],[300,52,5]] },
  { name: "신촌 · 신촌역", keywords: "서울 서대문구 마포구 신촌 신촌역 창천동 노고산동 연세대", x: 126.9368, y: 37.5552, prices: [[1000,55,7],[500,59,5],[2000,47,9]] },
  { name: "사당 · 사당역", keywords: "서울 동작구 관악구 서초구 사당 사당역 사당동 남현동", x: 126.9816, y: 37.4765, prices: [[500,53,7],[1000,49,6],[300,57,4]] },
];
const sampleRooms = roomAreas.flatMap(area => area.prices.map(([deposit, rent, fees], index) => ({
  area, deposit, rent, fees, name: `${area.name} 원룸 ${index + 1}`,
})));
// 내가 본 방(my-rooms.js)이 있으면 예시 매물 앞에 함께 보여 준다.
const myRooms = () => window.CheotsalimMyRooms?.rooms() ?? [];
const monthly = room => room.rent + room.fees;
const roomResults = $("#room-results");
const placesStatus = $("#room-nearby-status");
const placesList = $("#room-places");
const startRoomCheck = $("#start-room-check");
const roomSelected = $("#room-selected");
const budgetInput = $("#room-budget");
let selectedRoom;
let nearbyRequest;
let submittedArea = "";

// 방별 체크 결과는 기존 체크 기록(cheotsalim-checks-v1)과 따로, 이 브라우저에만 저장한다.
const roomCheckKey = "cheotsalim-room-checks-v1";
let roomChecks = {};
try { roomChecks = JSON.parse(localStorage.getItem(roomCheckKey) || "{}") } catch { roomChecks = {} }
function saveRoomChecks() { try { localStorage.setItem(roomCheckKey, JSON.stringify(roomChecks)) } catch {} }

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function resetNearby() {
  nearbyRequest?.abort();
  selectedRoom = undefined;
  startRoomCheck.hidden = true;
  roomSelected.hidden = true;
  placesStatus.textContent = "방을 고르면 주변 시설이 여기에 나와요.";
  placesList.replaceChildren();
}

function syncAreaChips() {
  const value = submittedArea.trim();
  $$(".area-chips button").forEach(chip => chip.setAttribute("aria-pressed", String(chip.dataset.area === value)));
}

const roomPreviewCount = 4;
const roomToggle = $("#room-results-toggle");
let showAllRooms = false;

function updateRoomVisibility({ animate = false } = {}) {
  const rows = Array.from(roomResults.rows);
  const selectedBeyondPreview = rows.findIndex(row => row.querySelector("[aria-pressed=true]")) >= roomPreviewCount;
  const canExpand = rows.length > roomPreviewCount;
  showAllRooms = canExpand && (showAllRooms || selectedBeyondPreview);
  rows.forEach((row, index) => {
    const wasHidden = row.hidden;
    row.hidden = !showAllRooms && index >= roomPreviewCount;
    if (row.hidden) row.classList.remove("room-row-enter");
    if (animate && wasHidden && !row.hidden) {
      row.style.setProperty("--row-delay", Math.min((index - roomPreviewCount) * 20, 80) + "ms");
      row.classList.add("room-row-enter");
    }
  });
  roomToggle.hidden = !canExpand;
  roomToggle.disabled = selectedBeyondPreview;
  roomToggle.setAttribute("aria-expanded", String(showAllRooms));
  roomToggle.textContent = selectedBeyondPreview
    ? `${rows.length}곳 모두 표시 중`
    : showAllRooms ? "접기" : `${rows.length}곳 모두 보기`;
}

roomToggle.addEventListener("click", () => {
  showAllRooms = !showAllRooms;
  if (showAllRooms) void roomResults.offsetWidth;
  updateRoomVisibility({ animate: showAllRooms });
});

// The rent statistics script replaces its chart when the area or budget changes.
const rentPanel = $(".room-panel");
const chartVisibility = new IntersectionObserver(entries => {
  const chart = entries.find(entry => entry.isIntersecting && entry.target.isConnected)?.target;
  if (!chart) return;
  chartVisibility.disconnect();
  chartChanges.disconnect();
  const bars = Array.from(chart.children);
  const steps = Math.min(bars.length, 14);
  bars.forEach((bar, index) => {
    const step = Math.floor(index * steps / bars.length);
    bar.style.setProperty("--bar-delay", step * 16 + "ms");
  });
  chart.classList.add("histogram-enter");
});
const chartChanges = new MutationObserver(() => {
  chartVisibility.disconnect();
  $$(".rent-histogram", rentPanel).forEach(chart => chartVisibility.observe(chart));
});
chartChanges.observe(rentPanel, { childList: true, subtree: true });

const roomSort = $("#room-sort");
const sortButtons = $$(".comparison-table [data-sort]");
const sortValue = {
  name: room => room.name,
  deposit: room => room.deposit,
  rent: room => room.rent,
  fees: room => room.fees,
  monthly,
};
let sortKey = roomSort.value;
let sortDirection = 1;

function renderRooms({ resetPreview = false } = {}) {
  if (resetPreview) showAllRooms = false;
  const words = submittedArea.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const budget = Number(budgetInput.value);
  const rooms = [...myRooms(), ...sampleRooms].filter(room => words.every(word => room.area.keywords.includes(word)));
  const value = sortValue[sortKey];
  rooms.sort((a, b) => sortDirection * (sortKey === "name"
    ? value(a).localeCompare(value(b), "ko", { numeric: true })
    : value(a) - value(b)));
  for (const button of sortButtons) {
    const order = button.dataset.sort === sortKey
      ? (sortDirection === 1 ? "ascending" : "descending")
      : "none";
    button.parentElement.setAttribute("aria-sort", order);
  }
  if (!rooms.includes(selectedRoom)) resetNearby();
  const inBudget = rooms.filter(room => monthly(room) <= budget).length;
  $("#room-result-status").textContent = rooms.length
    ? `${rooms.some(room => room.mine) ? "방" : "예시 매물"} ${rooms.length}곳 중 ${inBudget}곳이 예산 안이에요 · 금액 단위 만 원`
    : "검색 결과가 없어요. 예시 매물은 대학로, 신촌, 사당에 있어요.";
  roomResults.replaceChildren(...rooms.map(room => {
    const row = el("tr");
    const over = monthly(room) - budget;
    row.classList.toggle("is-over", over > 0);
    const cell = el("th");
    cell.scope = "row";
    const button = el("button", "room-name", room.name);
    button.type = "button";
    button.dataset.room = room.name;
    button.setAttribute("aria-pressed", String(room === selectedRoom));
    button.addEventListener("click", () => selectRoom(room, button));
    const answers = roomChecks[room.name];
    const kind = room.mine ? "내가 본 방" : "예시 매물";
    const checkNote = answers ? " · 체크 " + answers.filter(a => a === "예").length + "/" + answers.length : "";
    cell.append(button, el("small", "comparison-note", kind + checkNote));
    row.append(cell);
    for (const amount of [room.deposit, room.rent, room.fees, monthly(room)]) {
      row.append(el("td", "", amount.toLocaleString("ko-KR")));
    }
    if (over > 0) row.lastElementChild.append(el("small", "comparison-note comparison-over", "+" + over.toLocaleString("ko-KR") + " 초과"));
    return row;
  }));
  updateRoomVisibility();
}

function selectRoom(room, selectedButton) {
  selectedRoom = room;
  for (const button of roomResults.querySelectorAll("[data-room]")) button.setAttribute("aria-pressed", String(button === selectedButton));
  updateRoomVisibility();
  roomSelected.replaceChildren(
    el("span", "room-demo-tag", room.mine ? "내가 본 방" : "예시 매물"),
    el("b", "", room.name),
    el("span", "", `한 달 ${monthly(room)}만 원 · 보증금 ${room.deposit.toLocaleString("ko-KR")}만 원`),
  );
  roomSelected.hidden = false;
  startRoomCheck.hidden = false;
  startRoomCheck.textContent = roomChecks[room.name] ? "이 방 다시 체크하기" : "이 방 체크 시작";
  showRoomPlaces(room);
  fillCostFromRoom(room);
  document.dispatchEvent(new CustomEvent("cheotsalim:room-selected", { detail: room }));
  if (matchMedia("(max-width: 720px)").matches) {
    $(".room-nearby").scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
}

function addRoomPlace({ category, name, distance, url, sample = false }) {
  const item = el("li", sample ? "is-sample" : "");
  const place = el(url ? "a" : "div", "place-row");
  if (url) {
    place.href = url;
    place.target = "_blank";
    place.rel = "noopener noreferrer";
  }
  const label = el("span", "place-name");
  label.append(el("b", "", category), el("span", "", name));
  // 경로 데이터가 없으므로 도보 시간은 만들지 않고 직선거리만 보여 준다.
  const walk = el("span", "place-walk", `직선 ${distance.toLocaleString("ko-KR")}m`);
  place.append(label, walk);
  item.append(place);
  placesList.append(item);
}

// 주변 시설을 못 불러오면(404·502·503·타임아웃·잘못된 응답 모두) 빈 회색 막대 대신
// 지도 앱에서 직접 보도록 안내한다. 예시(가짜) 시설은 실제 지도와 섞지 않는다.
function showNearbyFallback(room, message) {
  placesList.replaceChildren();
  placesStatus.textContent = message + " 지도 앱에서 직접 확인해 보세요.";
  const link = el("a", "place-row", `카카오맵에서 ${room.area.name} 주변 보기 ↗`);
  link.href = `https://map.kakao.com/link/map/${encodeURIComponent(room.area.name)},${room.area.y},${room.area.x}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  const item = el("li");
  item.append(link);
  placesList.append(item);
}

async function showRoomPlaces(room) {
  nearbyRequest?.abort();
  const request = new AbortController();
  nearbyRequest = request;
  placesList.replaceChildren();
  placesList.setAttribute("aria-busy", "true");
  placesStatus.textContent = `${room.area.name} 반경 700m 시설을 확인 중이에요.`;
  const query = new URLSearchParams({ x: room.area.x, y: room.area.y });
  try {
    const timeout = setTimeout(() => request.abort(), 5000);
    const response = await fetchServerFeature(`api/nearby?${query}`, { signal: request.signal })
      .finally(() => clearTimeout(timeout));
    if (nearbyRequest !== request) return;
    if (!response.ok) throw new Error(`nearby HTTP ${response.status}`);
    const { places } = await response.json();
    if (!Array.isArray(places)) throw new Error("nearby: places is not an array");
    if (nearbyRequest !== request) return;
    placesStatus.textContent = places.length
      ? `${room.area.name} 기준 직선거리 · 카카오맵`
      : "이 기준점 반경 700m 안에 표시할 시설이 없어요.";
    for (const place of places) addRoomPlace(place);
  } catch (error) {
    if (nearbyRequest !== request) return; // 다른 방을 골라서 취소된 요청은 무시
    showNearbyFallback(room, error instanceof ServerVersionRequired
      ? "주변 시설 조회는 서버 버전에서만 할 수 있어요."
      : "지금은 주변 시설을 불러올 수 없어요.");
  } finally {
    if (nearbyRequest === request) placesList.removeAttribute("aria-busy");
  }
}

$("#room-search-form").addEventListener("submit", event => {
  event.preventDefault();
  submittedArea = $("#room-area").value;
  syncAreaChips();
  renderRooms({ resetPreview: true });
});
$$(".area-chips button").forEach(chip => chip.addEventListener("click", () => {
  submittedArea = chip.dataset.area;
  $("#room-area").value = chip.dataset.area;
  syncAreaChips();
  renderRooms({ resetPreview: true });
}));
budgetInput.addEventListener("input", () => {
  $("#room-budget-out").textContent = `${budgetInput.value}만 원까지`;
  renderRooms({ resetPreview: true });
});
roomSort.addEventListener("change", () => {
  const option = roomSort.selectedOptions[0];
  sortKey = option.dataset.sort ?? option.value;
  sortDirection = option.dataset.sort ? -1 : 1;
  renderRooms({ resetPreview: true });
});
for (const button of sortButtons) {
  button.addEventListener("click", () => {
    sortDirection = sortKey === button.dataset.sort ? -sortDirection : 1;
    sortKey = button.dataset.sort;
    roomSort.value = sortDirection === 1 ? sortKey : sortKey + "-desc";
    renderRooms({ resetPreview: true });
  });
}
renderRooms();
window.cheotsalimRooms = { refresh: renderRooms };

// ---- 비용 계산기: 초기 준비금 · 월 주거비 · 월 전체 생활비 ----
// 중개보수 금액은 broker-fee.js(단위 테스트 있음)로만 계산한다. 화면 입력은 만 원, 계산은 원.
const MAN_WON = 10000;
const costFields = {
  deposit: { input: $("#cost-deposit"), label: "보증금", required: true },
  rent: { input: $("#cost-rent"), label: "월세", required: true },
  fees: { input: $("#cost-fees"), label: "관리비", required: true },
  moving: { input: $("#cost-moving"), label: "이사비" },
  utility: { input: $("#cost-utility"), label: "공과금·통신비" },
  living: { input: $("#cost-living"), label: "식비·생활비" },
};
const costError = $("#cost-error");
const formatMan = wonValue => `${(wonValue / MAN_WON).toLocaleString("ko-KR", { maximumFractionDigits: 2 })}만 원`;

// 빈칸은 null(미입력), 잘못된 값은 RangeError. 조용히 0으로 바꾸지 않는다.
function readCostField({ input, label }) {
  const raw = input.value.trim();
  if (raw === "" && input.validity.valid) return null;
  const man = Number(raw);
  if (raw === "" || !Number.isFinite(man) || man < 0) throw new RangeError(`${label} 칸에는 0 이상의 숫자를 넣어 주세요.`);
  return Math.round(man * MAN_WON);
}

const monthlyDetailDefault = "월 주거비 + 공과금·통신비 + 식비·생활비";
function setCostResult(initial, initialDetail, housing, monthlyTotal, monthlyDetail = monthlyDetailDefault) {
  $("#cost-initial").textContent = initial;
  $("#cost-initial-detail").textContent = initialDetail;
  $("#cost-housing").textContent = housing;
  $("#cost-monthly").textContent = monthlyTotal;
  $("#cost-monthly-detail").textContent = monthlyDetail;
}

function updateCost() {
  let values;
  try {
    values = Object.fromEntries(Object.entries(costFields).map(([key, field]) => [key, readCostField(field)]));
  } catch (error) {
    costError.textContent = error.message;
    costError.hidden = false;
    setCostResult("—", "보증금 + 중개보수 상한 + 이사비", "—", "—");
    return;
  }
  costError.hidden = true;
  const missing = Object.entries(costFields).filter(([key, field]) => field.required && values[key] === null);
  if (missing.length) {
    setCostResult("—", `${missing.map(([, field]) => field.label).join("·")} 칸을 채우면 계산돼요.`, "—", "—");
    return;
  }
  const { deposit, rent, fees, moving, utility, living } = values;
  const brokerFee = seoulLeaseBrokerFeeCap(deposit, rent).cap;
  const housing = rent + fees;
  const extras = [utility, living].filter(value => value !== null);
  setCostResult(
    formatMan(deposit + brokerFee + (moving ?? 0)),
    `보증금 ${formatMan(deposit)} + 중개보수 상한 ${formatMan(brokerFee)}(부가세 별도) + ${moving === null ? "이사비 미입력" : `이사비 ${formatMan(moving)}`}`,
    formatMan(housing),
    formatMan(housing + extras.reduce((sum, value) => sum + value, 0)),
    extras.length < 2 ? `${monthlyDetailDefault} · 입력한 항목만 더했어요` : monthlyDetailDefault,
  );
}

function fillCostFromRoom(room) {
  costFields.deposit.input.value = room.deposit;
  costFields.rent.input.value = room.rent;
  costFields.fees.input.value = room.fees;
  updateCost();
}

$("#cost-form").addEventListener("input", updateCost);
$("#cost-form").addEventListener("submit", event => event.preventDefault());
updateCost();

// ---- 방별 현장 체크: 한 질문씩, 답은 방 이름별로 저장 ----
const roomCheckDialog = $("#room-check-dialog");
const roomCheckStep = $("#room-check-step");
const roomCheckActions = $("#room-check-actions");
const roomCheckTicks = $("#room-check-ticks");
const roomCheckQuestions = stages.view.questions;
const answerClass = { "예": "yes", "아니요": "no", "모름": "unsure" };
let roomCheckIndex = 0;
let roomCheckAnswers = [];

function roomCheckButton(label, action, variant = "secondary") {
  const button = el("button", `button button-${variant}`, label);
  button.type = "button";
  button.addEventListener("click", action);
  return button;
}

function renderRoomCheck() {
  roomCheckStep.replaceChildren();
  roomCheckActions.replaceChildren();
  roomCheckTicks.replaceChildren(...roomCheckQuestions.map((_, index) => {
    const tick = el("i", answerClass[roomCheckAnswers[index]] || "");
    if (index === roomCheckIndex) tick.classList.add("now");
    return tick;
  }));
  const question = roomCheckQuestions[roomCheckIndex];
  const heading = el("h3");
  if (question) {
    roomCheckStep.append(
      el("p", "room-check-count", `질문 ${roomCheckIndex + 1} / ${roomCheckQuestions.length}`),
      Object.assign(heading, { textContent: question.text }),
      el("p", "room-check-why", question.why),
    );
    roomCheckActions.className = "room-check-actions is-answer";
    for (const answer of ["예", "아니요", "모름"]) {
      roomCheckActions.append(roomCheckButton(answer, () => {
        roomCheckAnswers[roomCheckIndex] = answer;
        roomCheckIndex++;
        if (roomCheckIndex === roomCheckQuestions.length) {
          roomChecks[selectedRoom.name] = roomCheckAnswers.slice();
          saveRoomChecks();
          renderRooms();
        }
        renderRoomCheck();
      }, answer === "예" ? "primary" : answer === "아니요" ? "no" : "secondary"));
    }
  } else {
    roomCheckActions.className = "room-check-actions";
    heading.textContent = "다시 확인할 질문";
    roomCheckStep.append(heading);
    const review = roomCheckQuestions.filter((_, index) => roomCheckAnswers[index] !== "예");
    if (review.length) {
      const list = el("ul", "room-check-review");
      for (const item of review) {
        const answer = roomCheckAnswers[roomCheckQuestions.indexOf(item)];
        const row = el("li");
        row.append(el("span", `answer-tag ${answerClass[answer]}`, answer), el("span", "", item.text));
        list.append(row);
      }
      roomCheckStep.append(list, el("p", "room-check-why", "답은 이 브라우저에만 저장돼요. 방 카드에 확인 결과가 함께 표시돼요."));
    } else {
      roomCheckStep.append(el("p", "room-check-why", "모든 질문에 ‘예’라고 답했어요. 계약 조건과 서류도 이어서 확인해 보세요."));
    }
    const guideLink = el("a", "button button-primary", "조건 확인 질문 이어 보기");
    guideLink.href = "#guide";
    guideLink.addEventListener("click", () => {
      selectStage("terms");
      roomCheckDialog.close();
    });
    roomCheckActions.append(guideLink);
  }
  if (roomCheckIndex > 0) {
    roomCheckActions.append(roomCheckButton("이전 질문", () => {
      roomCheckIndex--;
      renderRoomCheck();
    }, "text"));
  }
  if (roomCheckDialog.open) roomCheckStep.focus();
}

startRoomCheck.addEventListener("click", () => {
  if (!selectedRoom) return;
  roomCheckIndex = 0;
  roomCheckAnswers = [];
  $("#room-check-context").textContent = `${selectedRoom.mine ? "내가 본 방" : "예시 매물"} · ${selectedRoom.name} · 한 달 ${monthly(selectedRoom)}만 원`;
  renderRoomCheck();
  roomCheckDialog.showModal();
  roomCheckStep.focus();
});
