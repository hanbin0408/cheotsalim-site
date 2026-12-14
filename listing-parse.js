// ---- 매물 글 붙여넣기 → 보증금·월세·관리비·면적·층·주소 뽑기 ----
// 사용자가 직접 복사한 글을 브라우저 안에서만 읽는다(서버로 보내지 않음).
// 못 찾은 값은 null로 둔다. 0으로 바꾸지 않는다.
(root => {
  const PYEONG_M2 = 3.3058;
  const MONEY = "(\\d[\\d,]*(?:\\.\\d+)?\\s*억(?:\\s*\\d[\\d,]*\\s*천?(?:\\s*\\d[\\d,]*)?)?|\\d[\\d,]*\\s*천(?:\\s*\\d[\\d,]*)?|\\d[\\d,]*(?:\\.\\d+)?)[ \\t]*(만[ \\t]*원|만원|만|원(?![가-힣]))?"; // 단위는 같은 줄에서만, "원룸"의 원은 단위가 아니다
  const MONEY_NC = MONEY.replace(/\((?!\?)/g, "(?:"); // 앞보기(lookahead) 안에서 쓰는 캡처 없는 버전

  // 매물 화면(네이버부동산 등)에는 이 방이 아닌 금액·주소도 같이 나온다. 그런 줄은 읽기 전에 뺀다.
  // - 한 줄짜리: 대출·이자, 방수/욕실수(3/2개), 세대수, 중개보수, 전화, 실거래 날짜 행 등
  // - 구역: "실거래가"(다른 계약 금액 표), "중개사"(중개사무소 주소·전화) 제목부터 다음 구역 제목까지
  const NOISE_LINE = /방\s*수|욕실|세대|주차|용적률|건폐율|대출|금리|이자|보증료|중개\s*보수|매물\s*번호|등록\s*번호|전화|사용\s*승인|학생|도보|평균|계산기/;
  const DATE_ROW = /^\s*(?:\d{4}\.\s*\d{1,2}\.?|\d{1,2}\.\s*\d{1,2}\.)(?:\s|$)/;
  const SKIP_START = /^\s*(?:실거래가|중개사)(?:\s|$)/;
  const SKIP_END = /^\s*(?:단지\s*정보|기본\s*정보|관리비|중개\s*보수|전월세\s*대출|배정|개발\s*예정|보증금\s*반환|국토교통부)/;

  function dropNoise(text) {
    let skipping = false;
    return text.split("\n").filter(line => {
      if (SKIP_START.test(line)) { skipping = true; return false; }
      if (skipping && SKIP_END.test(line)) skipping = false;
      if (skipping) return false;
      return !NOISE_LINE.test(line) && !DATE_ROW.test(line) && !/^\s*국토교통부/.test(line);
    }).join("\n");
  }

  // "1억 2000", "1억2천", "2천", "500만", "550,000원" → 만 원 단위 숫자
  function toMan(raw) {
    if (raw == null) return null;
    const text = String(raw).replace(/[\s,]/g, "");
    const won = /원$/.test(text) && !/만원$/.test(text);
    const core = text.replace(/만?원$/, "").replace(/만$/, "");
    const match = /^(?:(\d+(?:\.\d+)?)억)?(?:(\d+(?:\.\d+)?)천)?(\d+(?:\.\d+)?)?$/.exec(core);
    if (!match || (!match[1] && !match[2] && !match[3])) return null;
    const [, eok = 0, cheon = 0, rest = 0] = match;
    let value = Number(eok) * 10000 + Number(cheon) * 1000 + Number(rest);
    if (won && !match[1] && !match[2]) value /= 10000; // 550,000원 → 55
    return Number.isFinite(value) ? Math.round(value * 10) / 10 : null;
  }

  const labelled = (text, labels) => {
    const re = new RegExp(`(?:${labels})\\s*[:：]?\\s*${MONEY}`);
    const m = re.exec(text);
    return m ? toMan(m[1] + (m[2] ?? "")) : null;
  };

  function parseMoney(text) {
    let deposit = labelled(text, "보증금");
    // "월세 1000/55", "월세 4억 5,000/35"처럼 슬래시 쌍이면 아래 pair에서 읽는다. "월 50"도 월세로 본다(날짜 "12월 5일"은 제외).
    let rent = labelled(text, `월\\s*세(?!\\s*${MONEY_NC}\\s*\\/\\s*\\d)|월\\s*임대료|차임|(?<![\\d가-힣])월(?=\\s*\\d)(?![\\s\\d]*일)`);
    // "월세 1000/55", "1000/55", "보증금/월세 500/50" 형식
    const pair = new RegExp(`${MONEY}\\s*\\/\\s*${MONEY}(?!\\s*(?:층|일|월|호|\\d))`).exec(text);
    if (pair) {
      const a = toMan(pair[1] + (pair[2] ?? ""));
      const b = toMan(pair[3] + (pair[4] ?? ""));
      if (a != null && b != null && b <= 1000 && a >= b) {
        deposit ??= a;
        rent ??= b;
      }
    }
    let fees = null;
    if (/관리비\s*[:：]?\s*(없음|없어요|무료|0원|포함)/.test(text)) fees = 0;
    else fees = labelled(text, "관리비");
    return { deposit, rent, fees };
  }

  function parseArea(text) {
    // 캡처 글자 인식은 ㎡를 m’·m'·m`로 읽는다. 지도 위 "126m)" 같은 거리는 면적이 아니다.
    const m2 = [...text.matchAll(/(전용|실|공급|계약)?\s*(?:면적)?\s*[:：]?\s*(\d+(?:\.\d+)?)\s*(?:㎡|m²|m2|m['’`]|제곱미터)/g)];
    const labelledM2 = m2.find(m => m[1] === "전용" || m[1] === "실");
    if (labelledM2) return Number(labelledM2[2]);
    // 네이버부동산 요약 줄: "110㎡ (전용84)" → 전용 84㎡
    const shortExclusive = /\(\s*전용\s*(\d+(?:\.\d+)?)\s*\)/.exec(text);
    if (shortExclusive) return Number(shortExclusive[1]);
    const pick = m2.find(m => !m[1]) ?? m2[0];
    if (pick) return Number(pick[2]);
    const py = /(?:전용|실)?[ \t]*(\d+(?:\.\d+)?)[ \t]*평/.exec(text); // 줄바꿈 너머의 "평"(평 단위 바꾸기 버튼)은 보지 않는다
    return py ? Math.round(Number(py[1]) * PYEONG_M2 * 10) / 10 : null;
  }

  function parseFloor(text) {
    if (/반\s*지하/.test(text)) return { label: "반지하", level: -0.5 };
    const basement = /지하\s*(\d+)?\s*층/.exec(text);
    if (basement) return { label: `지하${basement[1] ?? ""}층`, level: -Number(basement[1] ?? 1) };
    if (/옥탑/.test(text)) return { label: "옥탑", level: null };
    // 네이버부동산: "저/20층", "저(1~6층) / 20층" — 정확한 층 대신 저·중·고로만 알려 준다. 범위가 있는 쪽을 먼저 쓴다.
    const roughOfTotal = [...text.matchAll(/(저|중|고)\s*(?:\(\s*(\d+)\s*[~∼-]\s*(\d+)\s*층?\s*\))?\s*\/\s*(\d+)\s*층/g)];
    const band = roughOfTotal.find(m => m[2]) ?? roughOfTotal[0];
    if (band) return { label: `${band[1]}층 (${band[2] ? `${band[2]}~${band[3]}층, ` : ""}전체 ${band[4]}층)`, level: null };
    const ofTotal = /(\d+)\s*\/\s*(\d+)\s*층/.exec(text);
    if (ofTotal) return { label: `${ofTotal[1]}층 (전체 ${ofTotal[2]}층)`, level: Number(ofTotal[1]) };
    const single = /(?:^|[^\d/])(\d+)\s*층/.exec(text);
    if (single) return { label: `${single[1]}층`, level: Number(single[1]) };
    const rough = /(저층|중층|고층)/.exec(text);
    return rough ? { label: rough[1], level: null } : null;
  }

  function parseAddress(text) {
    // "서울 마포구", "경기도 광명시", "경기 수원시 영통구", "인천 부평구"처럼 시·도 + 시·군·구(1~2개)
    const province = "(?:서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|충북|충남|전북|전남|경북|경남|제주|충청북|충청남|전라북|전라남|경상북|경상남)(?:특별시|광역시|특별자치시|특별자치도|도|시)?";
    const region = `(?:${province}\\s+)?(?:[가-힣]+(?:시|군|구)\\s+){1,2}`;
    const road = new RegExp(`${region}[가-힣0-9]+(?:로|길)\\s*\\d+(?:-\\d+)?`).exec(text);
    const jibun = new RegExp(`${region}[가-힣0-9]+(?:동|가)\\s*(?:산\\s*)?\\d+(?:-\\d+)?`).exec(text);
    const found = [road, jibun].filter(Boolean).sort((a, b) => a.index - b.index)[0];
    if (found) return found[0].replace(/\s+/g, " ").trim();
    const dongOnly = new RegExp(`${region}[가-힣0-9]+(?:동|가)`).exec(text);
    return dongOnly ? dongOnly[0].replace(/\s+/g, " ").trim() : null;
  }

  function parseListing(input) {
    const text = dropNoise(String(input ?? "").replace(/\r/g, "").replace(/[／]/g, "/").slice(0, 5000));
    const result = { ...parseMoney(text), areaM2: parseArea(text), floor: parseFloor(text), address: parseAddress(text) };
    const names = { deposit: "보증금", rent: "월세", fees: "관리비", areaM2: "면적", floor: "층", address: "주소" };
    result.found = Object.keys(names).filter(key => result[key] != null).map(key => names[key]);
    result.missing = Object.keys(names).filter(key => result[key] == null).map(key => names[key]);
    return result;
  }

  root.CheotsalimListing = { parseListing, toMan };
})(globalThis);
