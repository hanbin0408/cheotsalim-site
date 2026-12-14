// ---- 내가 본 방: 매물 화면 캡처(사진) → 글자 읽기 → 자동 채우기 ----
// 사진은 이 브라우저 안에서만 읽는다(서버로 보내지도, 저장하지도 않는다).
// 글자 인식 엔진(Tesseract)은 버튼을 처음 누를 때만 받는다. 다른 사람의 첫 화면 로딩에는 영향이 없다.
(() => {
  const paste = document.getElementById("my-room-paste");
  const form = paste?.closest("form");
  const parseButton = form && [...form.querySelectorAll("button")].find(button => button.textContent.includes("자동 채우기"));
  if (!paste || !form || !parseButton) {
    console.warn("[photo-fill] 내가 본 방 입력 칸을 찾지 못했어요. my-rooms.js가 먼저 실행돼야 해요.");
    return;
  }

  const MAX_PHOTOS = 4;
  const MAX_BYTES = 15 * 1024 * 1024;
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  const box = el("div", "photo-fill");
  const button = el("button", "button button-secondary", "사진으로 채우기");
  button.type = "button";
  const picker = Object.assign(document.createElement("input"), { type: "file", accept: "image/*", multiple: true, hidden: true });
  picker.setAttribute("aria-hidden", "true");
  picker.tabIndex = -1;
  const hint = el("p", "photo-fill-hint", `매물 화면 캡처를 최대 ${MAX_PHOTOS}장 고르면 글자를 읽어 채워요. 컴퓨터에서는 캡처 후 이 칸에 Ctrl+V로 붙여도 돼요.`);
  const status = el("p", "my-room-status photo-fill-status");
  status.setAttribute("role", "status");
  const thumbs = el("div", "photo-fill-thumbs");
  box.append(button, picker, hint, thumbs, status);
  parseButton.before(box);

  // ---- 엔진 준비 (처음 한 번만) ----
  let workerReady = null;
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = Object.assign(document.createElement("script"), { src, async: true });
      script.onload = resolve;
      script.onerror = () => reject(new Error(`${src}를 불러오지 못했어요`));
      document.head.append(script);
    });
  }
  function getWorker(onProgress) {
    workerReady ??= (async () => {
      if (!window.Tesseract) await loadScript("ocr/tesseract.min.js");
      return window.Tesseract.createWorker(["kor", "eng"], 1, {
        workerPath: "ocr/worker.min.js",
        corePath: "ocr",
        langPath: "ocr",
        gzip: false,
        workerBlobURL: false,
        logger: message => onProgress(message),
      });
    })().catch(error => {
      workerReady = null; // 다음에 다시 시도할 수 있게
      throw error;
    });
    return workerReady;
  }

  // 한글 인식 결과는 글자 사이에 빈칸이 끼는 일이 많다("보 증 금"). 숫자·주소 띄어쓰기는 지키고 한글 낱자 사이 빈칸만 줄인다.
  function tidy(text) {
    return text
      .replace(/\r/g, "")
      .split("\n")
      .map(line => line.replace(/(?<=[가-힣]) (?=[가-힣](?:[ \d]|$))/g, "").replace(/[ \t]+/g, " ").trim())
      .filter(Boolean)
      .join("\n");
  }

  let busy = false;
  async function readPhotos(files) {
    const photos = [...files].filter(file => file.type.startsWith("image/")).slice(0, MAX_PHOTOS);
    if (!photos.length) {
      status.textContent = "사진 파일을 골라 주세요.";
      return;
    }
    if (photos.some(file => file.size > MAX_BYTES)) {
      status.textContent = "사진이 너무 커요(15MB 넘음). 화면 캡처로 다시 골라 주세요.";
      return;
    }
    if (busy) return;
    busy = true;
    button.disabled = true;

    for (const img of thumbs.querySelectorAll("img")) URL.revokeObjectURL(img.src);
    thumbs.replaceChildren(...photos.map(file => {
      const img = el("img");
      img.src = URL.createObjectURL(file);
      img.alt = "고른 매물 화면";
      return img;
    }));

    let current = 0;
    const onProgress = message => {
      if (message.status === "recognizing text") {
        status.textContent = `사진 ${current + 1}/${photos.length} 읽는 중… ${Math.round((message.progress ?? 0) * 100)}%`;
      } else if (!current) {
        status.textContent = "글자 인식 준비 중… 처음 한 번은 10MB쯤 받느라 시간이 걸려요.";
      }
    };
    try {
      onProgress({});
      const worker = await getWorker(message => onProgress(message));
      const texts = [];
      for (current = 0; current < photos.length; current += 1) {
        const { data } = await worker.recognize(photos[current]);
        texts.push(tidy(data.text));
      }
      const text = texts.filter(Boolean).join("\n");
      if (!text) {
        status.textContent = "사진에서 글자를 찾지 못했어요. 가격·면적이 보이게 다시 캡처해 주세요.";
        return;
      }
      paste.value = text.slice(0, 5000);
      parseButton.click();
      status.textContent = "사진에서 읽은 글을 위 칸에 넣었어요. 잘못 읽은 숫자가 없는지 꼭 확인해 주세요.";
    } catch (error) {
      console.error("[photo-fill]", error);
      status.textContent = "사진을 읽지 못했어요. 매물 글을 복사해 붙여넣어 주세요.";
    } finally {
      busy = false;
      button.disabled = false;
    }
  }

  button.addEventListener("click", () => picker.click());
  picker.addEventListener("change", () => {
    readPhotos(picker.files);
    picker.value = "";
  });
  // 컴퓨터: 캡처 후 Ctrl+V. 글자를 붙여넣을 때는 원래대로 동작한다.
  form.addEventListener("paste", event => {
    const files = [...(event.clipboardData?.files ?? [])].filter(file => file.type.startsWith("image/"));
    if (!files.length) return;
    event.preventDefault();
    readPhotos(files);
  });
})();
