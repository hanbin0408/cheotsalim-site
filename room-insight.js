// ---- 내가 본 방 분석: 동네 시세 비교와 확인 질문 고르기 (순수 함수, DOM 없음) ----
// 판정하지 않는다. "확인해 보세요" 형태의 질문만 고른다.
(root => {
  const PRICEY_PERCENT = 80; // 이 동네 계약 중 이 비율보다 비싸면 이유를 확인하자고 안내
  const CHEAP_PERCENT = 10;  // 이보다 싸면 싼 이유를 확인하자고 안내

  // 법정동 이름(예: "명륜2가", "노고산동")으로 시세 지역을 찾는다.
  function findStatsArea(stats, dong) {
    if (!stats || !Array.isArray(stats.areas) || !dong) return null;
    return stats.areas.find(area => Array.isArray(area.dongs) && area.dongs.includes(dong)) ?? null;
  }

  // 이 월세 이하로 계약된 비율(%). 계약이 없으면 null.
  function rentPercentile(rents, rent) {
    if (!Array.isArray(rents) || !rents.length || !Number.isFinite(rent)) return null;
    return Math.round(rents.filter(value => value <= rent).length / rents.length * 100);
  }

  function cautions({ percentile = null, building = null, floor = null } = {}) {
    const list = [];
    const purposes = building ? [building.mainPurpose, building.otherPurpose].filter(Boolean).join(" ") : "";
    if (building?.violation === true) {
      list.push({ level: "high", text: "건축물대장에 위반건축물로 표시돼 있어요. 위반 내용과, 그 때문에 전세보증보험·대출이 막히지 않는지 중개사에게 확인해 보세요." });
    }
    if (/근린생활/.test(purposes)) {
      list.push({ level: "high", text: "용도가 근린생활시설(상가·사무실 용도)이에요. 주거용으로 써도 되는지, 전입신고·확정일자·보증보험이 가능한지 계약 전에 확인해 보세요." });
    }
    if (/오피스텔/.test(purposes)) {
      list.push({ level: "info", text: "오피스텔이 있는 건물이에요. 주거용으로 전입신고가 되는지, 관리비에 무엇이 포함되는지 확인해 보세요." });
    } else if (/업무시설/.test(purposes)) {
      list.push({ level: "info", text: "용도가 업무시설(사무실 등)이에요. 이 방이 오피스텔이라면 주거용으로 전입신고가 되는지, 관리비에 무엇이 포함되는지 확인해 보세요." });
    }
    if (floor && (floor.level != null && floor.level < 1)) {
      list.push({ level: "info", text: `${floor.label} 방이에요. 습기·곰팡이, 침수 이력, 환기와 방범을 현장에서 꼭 확인해 보세요.` });
    }
    if (floor?.label === "옥탑") {
      list.push({ level: "info", text: "옥탑방이에요. 여름 더위·겨울 난방비와, 건축물대장에 방으로 올라 있는지(불법 증축 여부) 확인해 보세요." });
    }
    if (percentile != null && percentile >= PRICEY_PERCENT) {
      list.push({ level: "info", text: `이 동네 계약 중 ${percentile}%가 이 월세 이하예요. 비싼 편이라면 그만한 이유(넓이·신축·옵션)가 있는지 비교해 보세요.` });
    }
    if (percentile != null && percentile <= CHEAP_PERCENT) {
      list.push({ level: "info", text: `이 동네 계약 중 ${percentile}%만 이 월세 이하예요. 시세보다 많이 싸다면 등기부등본(근저당·압류)과 건물 상태를 더 꼼꼼히 확인해 보세요.` });
    }
    return list;
  }

  root.CheotsalimInsight = { findStatsArea, rentPercentile, cautions };
})(globalThis);
