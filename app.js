(function (global) {
  "use strict";

  const STORAGE_KEY = "studyroom_school_entry_2027_v1";
  const DEFER_DEADLINE = "2026-12-31";

  const PHASES = [
    { id: "admin", title: "1단계 · 취학 행정 및 예비소집", period: "2026년 12월 ~ 2027년 1월 초" },
    { id: "vaccine", title: "2단계 · 필수 예방접종 4종 확인", period: "입학 전 완료 (무료)" },
    { id: "supplies", title: "3단계 · 입학 준비물 (선구매 vs 학교안내 후)", period: "2027년 1월 ~ 2월" },
    { id: "care", title: "4단계 · 돌봄 · 방과후 · 등하교 안전", period: "2027년 1월 ~ 2월" },
    { id: "habits", title: "5단계 · 입학 전 생활습관 적응 (만 6~7세)", period: "2027년 1월 ~ 3월 초" }
  ];

  const BASE_ITEMS = [
    // admin
    { id: "adm-notice", phase: "admin", text: "취학통지서 발급·수령 확인 (정부24 또는 우편·인편)", tip: "2027학년도부터 주소지가 같은 부모라면 누구나 정부24 온라인 발급 가능", tag: "must" },
    { id: "adm-defer", phase: "admin", text: "조기입학·입학연기 여부 최종 결정 및 신청 (12월 31일 마감)", tip: "행정복지센터 방문 신청 · 입학연기는 아동과 보호자 동반 방문 원칙", tag: "urgent", showWhen: ["early", "defer"] },
    { id: "adm-prelim-date", phase: "admin", text: "배정학교 홈페이지에서 예비소집 일시·장소·준비서류 확인", tip: "취학통지서 지참 여부, 교내 주차 가능 여부 미리 체크", tag: "must" },
    { id: "adm-prelim-go", phase: "admin", text: "예비소집 참석 (불참 시 사전 학교 연락 필수)", tip: "원칙적으로 아동 동반 참석 · 입학 안내문과 가정통신문 수령", tag: "must" },
    { id: "adm-private-check", phase: "admin", text: "사립·국립초 합격 시 기존 공립 배정학교·행정복지센터 통보", tip: "이중 배정 및 미취학 확인 연락 방지를 위해 합격 통지 확인", tag: "opt", school: "private" },
    { id: "adm-app", phase: "admin", text: "학교 가정통신문 앱(하이클래스·아이엠스쿨 등) 설치 및 등록", tip: "예비소집 안내문에 지정된 소통 앱 확인", tag: "must" },

    // vaccine
    { id: "vac-dtap", phase: "vaccine", text: "DTaP 5차 (디프테리아·파상풍·백일해) 접종 확인", tip: "예방접종도우미(nip.kdca.go.kr)에서 전산 기록 확인", tag: "must" },
    { id: "vac-ipv", phase: "vaccine", text: "IPV 4차 (폴리오 / 소아마비) 접종 확인", tip: "DTaP-IPV 혼합백신으로 완료된 경우에도 4차 인정", tag: "must" },
    { id: "vac-mmr", phase: "vaccine", text: "MMR 2차 (홍역·유행성이하선염·풍진) 접종 확인", tip: "누락 시 입학 전 지정 의료기관·보건소 무료 접종", tag: "must" },
    { id: "vac-je", phase: "vaccine", text: "일본뇌염 (불활성화 4차 또는 약독화 생백신 2차) 확인", tip: "접종 완료했으나 전산 누락 시 접종 병·의원에 등록 요청", tag: "must" },
    { id: "vac-cert", phase: "vaccine", text: "4종 전산 조회 완료 (정상 등록 시 증명서 제출 불필요)", tip: "예외적으로 전산 확인 불가 시에만 증명서 제출", tag: "opt" },

    // supplies
    { id: "sup-bag", phase: "supplies", text: "책가방 준비 (가볍고 등판 쿠션·체스트벨트 있는 제품)", tip: "A4 화일·알림장이 들어가는 크기, 빈 가방 무게 600~800g 내외 추천", tag: "must" },
    { id: "sup-shoes", phase: "supplies", text: "실내화 준비 (학교 규격 확인 후 구매)", tip: "흰색 밑창·찍찍이/밴드형 등 학교 방침과 실내화 주머니 필요 여부 확인", tag: "wait" },
    { id: "sup-pencil", phase: "supplies", text: "필통 및 기본 필기구 (2B·3B 연필, 지우개, 연필깎이)", tip: "장난감형·철제 필통보다 가볍고 조용한 천/EVA 필통 선호", tag: "must" },
    { id: "sup-label", phase: "supplies", text: "네임스티커·유성매직 준비 (모든 소지품 이름 부착)", tip: "연필 한 자루·실내화 양쪽·물통·우산까지 빠짐없이 표시", tag: "must" },
    { id: "sup-bottle", phase: "supplies", text: "개인 물통 (새지 않는 원터치/빨대형) 준비", tip: "가방 옆 포켓에 쏙 들어가고 아이가 혼자 열고 닫기 쉬운 제품", tag: "must" },
    { id: "sup-wait-note", phase: "supplies", text: "알림장·종합장·공책·파일은 입학 후 담임 안내 뒤 구매", tip: "칸 수·규격이 반마다 달라 미리 사면 중복 구매하기 쉬움", tag: "wait" },
    { id: "sup-wait-art", phase: "supplies", text: "색연필·싸인펜·풀·가위는 학교 제공 여부 확인 후 구매", tip: "학교에서 일괄 지급하거나 사물함 보관 규정이 있는 경우가 많음", tag: "wait" },
    { id: "sup-cloth", phase: "supplies", text: "입학식 복장·활동 편한 일상복·여벌 옷(양말) 점검", tip: "화장실 스스로 이용하기 편한 밴딩 바지 권장", tag: "opt" },

    // care
    { id: "care-neulbom", phase: "care", text: "늘봄학교 · 초등돌봄교실 신청 일정 및 구비서류 확인", tip: "예비소집일 또는 1월 중 안내 · 맞벌이 증빙서류 미리 준비", tag: "must", care: true },
    { id: "care-after", phase: "care", text: "방과후 프로그램·학교 밖 학원 시간표 및 동선 정리", tip: "입학 첫 1~2주는 적응 기간이므로 일정을 넉넉히 배정", tag: "opt", care: true },
    { id: "care-route", phase: "care", text: "집 ↔ 학교 통학로 아이와 함께 2회 이상 미리 걸어보기", tip: "횡단보도·어린이보호구역·CCTV·비상벨 위치 함께 확인", tag: "must" },
    { id: "care-alert", phase: "care", text: "등하교 안심알리미 서비스 또는 비상연락망 카드 준비", tip: "보호자 1·2 연락처, 집 주소를 가방 안쪽 포켓에 부착", tag: "must" },

    // habits
    { id: "hab-wake", phase: "habits", text: "아침 기상 시간(7:30~8:00) 및 아침밥·양치 루틴 연습", tip: "입학 2주 전부터 주말 포함 일정한 수면 리듬 맞추기", tag: "must" },
    { id: "hab-toilet", phase: "habits", text: "혼자 화장실 이용·뒷정리·손 씻기 및 옷 정리 연습", tip: "급할 때 선생님께 말하고 쉬는 시간에 다녀오는 습관", tag: "must" },
    { id: "hab-sit", phase: "habits", text: "책상에 30~40분 집중해서 앉기 & 알림장·물건 챙기기", tip: "놀이·그림 그리기·읽기 활동으로 자연스럽게 연습", tag: "must" },
    { id: "hab-info", phase: "habits", text: "자기 이름 읽기/쓰기 · 집 주소 · 보호자 연락처 말하기", tip: "도움이 필요할 때 또박또박 말하는 짧은 문장 연습", tag: "must" },
    { id: "hab-meal", phase: "habits", text: "수저·젓가락 사용 및 급식 식판 정리(편식 부담 줄이기)", tip: "점심 20~30분 안에 천천히 스스로 먹는 연습", tag: "opt" }
  ];

  const DEFAULT_BUDGET = [
    { key: "bag", label: "책가방·보조가방", amount: 150000 },
    { key: "shoes", label: "실내화·주머니", amount: 25000 },
    { key: "stationery", label: "필통·기본 학용품", amount: 35000 },
    { key: "label", label: "네임스티커·물통", amount: 25000 },
    { key: "clothes", label: "입학식·봄 일상복", amount: 120000 },
    { key: "extra", label: "예비(학교 안내 후)", amount: 50000 }
  ];

  const TAG_META = {
    must: { text: "필수", cls: "tag-must" },
    wait: { text: "학교안내 후", cls: "tag-wait" },
    urgent: { text: "12/31 마감", cls: "tag-urgent" },
    opt: { text: "선택/상황별", cls: "tag-opt" },
    custom: { text: "직접추가", cls: "tag-custom" }
  };

  function calcDDay(targetYmd, todayDate) {
    if (!targetYmd || !/^\d{4}-\d{2}-\d{2}$/.test(targetYmd)) return null;
    const base = todayDate ? new Date(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate()) : (() => {
      const now = new Date();
      return new Date(now.getFullYear(), now.getMonth(), now.getDate());
    })();
    const [y, m, d] = targetYmd.split("-").map(Number);
    const target = new Date(y, m - 1, d);
    const diff = Math.round((target.getTime() - base.getTime()) / 86400000);
    if (diff > 0) return { diff, label: "D-" + diff, status: diff <= 7 ? "urgent" : "upcoming" };
    if (diff === 0) return { diff: 0, label: "D-Day", status: "urgent" };
    return { diff, label: "D+" + Math.abs(diff), status: "passed" };
  }

  function getVisibleItems(items, config) {
    return items.filter((item) => {
      if (item.showWhen && !item.showWhen.includes(config.admissionType)) return false;
      if (item.school && item.school !== config.schoolType) return false;
      if (item.care && !config.needCare) return false;
      return true;
    });
  }

  function calcProgress(visibleItems, checkedMap) {
    const total = visibleItems.length;
    const done = visibleItems.filter((it) => Boolean(checkedMap[it.id])).length;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    return { total, done, pct };
  }

  function calcBudgetTotal(budgetAmounts) {
    return Object.values(budgetAmounts).reduce((sum, v) => {
      const n = Number(v);
      return sum + (Number.isFinite(n) && n > 0 ? Math.floor(n) : 0);
    }, 0);
  }

  const SchoolEntryCore = {
    PHASES,
    BASE_ITEMS,
    DEFAULT_BUDGET,
    DEFER_DEADLINE,
    calcDDay,
    getVisibleItems,
    calcProgress,
    calcBudgetTotal
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = SchoolEntryCore;
  }
  global.SchoolEntryCore = SchoolEntryCore;

  if (typeof document === "undefined") return;

  function loadState() {
    const fallback = {
      config: {
        admissionType: "regular",
        schoolType: "public",
        needCare: true,
        prelimDate: "2027-01-05",
        entryDate: "2027-03-02",
        childMemo: ""
      },
      checked: {},
      customItems: [],
      budget: DEFAULT_BUDGET.reduce((acc, row) => {
        acc[row.key] = row.amount;
        return acc;
      }, {}),
      filter: "all"
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return {
        config: Object.assign({}, fallback.config, parsed.config || {}),
        checked: parsed.checked || {},
        customItems: Array.isArray(parsed.customItems) ? parsed.customItems : [],
        budget: Object.assign({}, fallback.budget, parsed.budget || {}),
        filter: parsed.filter || "all"
      };
    } catch (_) {
      return fallback;
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const meta = document.getElementById("savedMeta");
      if (meta) {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        meta.textContent = "자동 저장됨 · " + hh + ":" + mm;
      }
    } catch (_) {}
  }

  function formatWon(n) {
    return n.toLocaleString("ko-KR") + "원";
  }

  function renderDDays() {
    const defer = calcDDay(DEFER_DEADLINE);
    const prelim = calcDDay(state.config.prelimDate);
    const entry = calcDDay(state.config.entryDate);

    applyDDayCard("cardDefer", "ddayDefer", defer);
    applyDDayCard("cardPrelim", "ddayPrelim", prelim);
    applyDDayCard("cardEntry", "ddayEntry", entry);

    const prelimLabel = document.getElementById("prelimDateLabel");
    if (prelimLabel) {
      prelimLabel.textContent = state.config.prelimDate
        ? state.config.prelimDate.replace(/-/g, ".") + " 기준"
        : "예비소집일을 입력해 주세요";
    }
    const entryLabel = document.getElementById("entryDateLabel");
    if (entryLabel) {
      entryLabel.textContent = state.config.entryDate
        ? state.config.entryDate.replace(/-/g, ".") + " 기준"
        : "입학 예정일을 입력해 주세요";
    }

    const pd = document.getElementById("printDate");
    if (pd) {
      const now = new Date();
      pd.textContent = now.getFullYear() + "." + (now.getMonth() + 1) + "." + now.getDate();
    }
  }

  function applyDDayCard(cardId, valId, res) {
    const card = document.getElementById(cardId);
    const val = document.getElementById(valId);
    if (!card || !val) return;
    card.classList.remove("urgent", "done-day");
    if (!res) {
      val.textContent = "-";
      return;
    }
    val.textContent = res.label;
    if (res.status === "urgent") card.classList.add("urgent");
    if (res.status === "passed") card.classList.add("done-day");
  }

  function renderSpecialNotice() {
    const box = document.getElementById("specialNotice");
    if (!box) return;
    if (state.config.admissionType === "early") {
      box.hidden = false;
      box.textContent = "조기입학 안내: 2021년생 대상이며 2026년 12월 31일(목)까지 주소지 행정복지센터 방문 신청이 필요합니다.";
    } else if (state.config.admissionType === "defer") {
      box.hidden = false;
      box.textContent = "입학연기 안내: 2026년 12월 31일(목)까지 아동과 보호자가 함께 주소지 행정복지센터에 방문 신청하는 것이 원칙입니다. (장기입원·해외체류 등 예외)";
    } else {
      box.hidden = true;
    }
  }

  function renderBudget() {
    const list = document.getElementById("budgetList");
    const totalEl = document.getElementById("budgetTotal");
    if (!list || !totalEl) return;
    list.innerHTML = "";
    DEFAULT_BUDGET.forEach((row) => {
      const wrap = document.createElement("div");
      wrap.className = "budget-row";
      const label = document.createElement("label");
      label.setAttribute("for", "budget_" + row.key);
      label.textContent = row.label;
      const input = document.createElement("input");
      input.type = "number";
      input.min = "0";
      input.step = "5000";
      input.id = "budget_" + row.key;
      input.value = String(state.budget[row.key] ?? 0);
      input.addEventListener("input", () => {
        state.budget[row.key] = Math.max(0, Number(input.value) || 0);
        totalEl.textContent = formatWon(calcBudgetTotal(state.budget));
        saveState();
      });
      wrap.appendChild(label);
      wrap.appendChild(input);
      list.appendChild(wrap);
    });
    totalEl.textContent = formatWon(calcBudgetTotal(state.budget));
  }

  function renderChecklist() {
    const container = document.getElementById("phaseContainer");
    if (!container) return;
    const allItems = BASE_ITEMS.concat(state.customItems);
    const visibleItems = getVisibleItems(allItems, state.config);
    const prog = calcProgress(visibleItems, state.checked);

    const pText = document.getElementById("progressText");
    const pFill = document.getElementById("progressFill");
    if (pText) pText.textContent = `${prog.done} / ${prog.total} (${prog.pct}%)`;
    if (pFill) pFill.style.width = `${prog.pct}%`;

    container.innerHTML = "";

    PHASES.forEach((phase) => {
      const phaseAll = visibleItems.filter((it) => it.phase === phase.id);
      if (phaseAll.length === 0) return;

      const phaseFiltered = phaseAll.filter((it) => {
        const done = Boolean(state.checked[it.id]);
        if (state.filter === "todo") return !done;
        if (state.filter === "done") return done;
        return true;
      });
      const phaseDoneCount = phaseAll.filter((it) => Boolean(state.checked[it.id])).length;

      const section = document.createElement("section");
      section.className = "phase-card";

      const head = document.createElement("div");
      head.className = "phase-head";

      const title = document.createElement("span");
      title.className = "phase-title";
      title.textContent = phase.title;

      const period = document.createElement("span");
      period.className = "phase-period";
      period.textContent = phase.period;

      const count = document.createElement("span");
      count.className = "phase-count";
      count.textContent = `${phaseDoneCount}/${phaseAll.length} 완료`;

      head.appendChild(title);
      head.appendChild(period);
      head.appendChild(count);
      section.appendChild(head);

      const ul = document.createElement("ul");
      ul.className = "check-items";

      if (phaseFiltered.length === 0) {
        const empty = document.createElement("li");
        empty.className = "item-tip";
        empty.style.padding = "6px 4px";
        empty.textContent = state.filter === "todo" ? "이 단계는 모두 완료했어요!" : "아직 완료한 항목이 없습니다.";
        ul.appendChild(empty);
      } else {
        phaseFiltered.forEach((item) => {
          const checked = Boolean(state.checked[item.id]);
          const li = document.createElement("li");
          li.className = "check-item" + (checked ? " checked" : "");

          const cb = document.createElement("input");
          cb.type = "checkbox";
          cb.id = "chk_" + item.id;
          cb.checked = checked;
          cb.addEventListener("change", () => {
            state.checked[item.id] = cb.checked;
            saveState();
            renderChecklist();
          });

          const body = document.createElement("label");
          body.className = "item-body";
          body.setAttribute("for", "chk_" + item.id);

          const top = document.createElement("div");
          top.className = "item-top";

          const txt = document.createElement("span");
          txt.className = "item-text";
          txt.textContent = item.text;
          top.appendChild(txt);

          const tagMeta = TAG_META[item.tag || "opt"];
          if (tagMeta) {
            const badge = document.createElement("span");
            badge.className = "tag " + tagMeta.cls;
            badge.textContent = tagMeta.text;
            top.appendChild(badge);
          }

          body.appendChild(top);
          if (item.tip) {
            const tip = document.createElement("div");
            tip.className = "item-tip";
            tip.textContent = item.tip;
            body.appendChild(tip);
          }

          li.appendChild(cb);
          li.appendChild(body);

          if (item.isCustom) {
            const del = document.createElement("button");
            del.type = "button";
            del.className = "btn-del no-print";
            del.title = "삭제";
            del.textContent = "삭제";
            del.addEventListener("click", () => {
              state.customItems = state.customItems.filter((c) => c.id !== item.id);
              delete state.checked[item.id];
              saveState();
              renderChecklist();
            });
            li.appendChild(del);
          }

          ul.appendChild(li);
        });
      }

      section.appendChild(ul);
      container.appendChild(section);
    });
  }

  function bindEvents() {
    const admissionType = document.getElementById("admissionType");
    const schoolType = document.getElementById("schoolType");
    const needCare = document.getElementById("needCare");
    const prelimDate = document.getElementById("prelimDate");
    const entryDate = document.getElementById("entryDate");
    const childMemo = document.getElementById("childMemo");

    admissionType.value = state.config.admissionType;
    schoolType.value = state.config.schoolType;
    needCare.checked = Boolean(state.config.needCare);
    prelimDate.value = state.config.prelimDate;
    entryDate.value = state.config.entryDate;
    childMemo.value = state.config.childMemo || "";

    admissionType.addEventListener("change", () => {
      state.config.admissionType = admissionType.value;
      saveState();
      renderSpecialNotice();
      renderChecklist();
    });
    schoolType.addEventListener("change", () => {
      state.config.schoolType = schoolType.value;
      saveState();
      renderChecklist();
    });
    needCare.addEventListener("change", () => {
      state.config.needCare = needCare.checked;
      saveState();
      renderChecklist();
    });
    prelimDate.addEventListener("input", () => {
      state.config.prelimDate = prelimDate.value;
      saveState();
      renderDDays();
    });
    entryDate.addEventListener("input", () => {
      state.config.entryDate = entryDate.value;
      saveState();
      renderDDays();
    });
    childMemo.addEventListener("input", () => {
      state.config.childMemo = childMemo.value;
      saveState();
    });

    document.querySelectorAll(".chip[data-filter]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === state.filter);
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        document.querySelectorAll(".chip[data-filter]").forEach((b) => {
          b.classList.toggle("active", b.dataset.filter === state.filter);
        });
        saveState();
        renderChecklist();
      });
    });

    const customForm = document.getElementById("customForm");
    customForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const phase = document.getElementById("customPhase").value;
      const textInput = document.getElementById("customText");
      const text = textInput.value.trim();
      if (!text) return;
      state.customItems.push({
        id: "cust-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        phase,
        text,
        tag: "custom",
        isCustom: true
      });
      textInput.value = "";
      saveState();
      renderChecklist();
    });

    const doPrint = () => {
      renderDDays();
      window.print();
    };
    document.getElementById("btnPrintTop").addEventListener("click", doPrint);
    document.getElementById("btnPrintSide").addEventListener("click", doPrint);

    document.getElementById("btnReset").addEventListener("click", () => {
      if (!window.confirm("체크 상태와 직접 추가한 항목을 모두 초기화할까요?")) return;
      state.checked = {};
      state.customItems = [];
      saveState();
      renderChecklist();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    renderDDays();
    renderSpecialNotice();
    renderBudget();
    renderChecklist();
  });
})(typeof window !== "undefined" ? window : globalThis);
