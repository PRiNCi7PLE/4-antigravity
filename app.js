const STORAGE_KEY = "excuse_detector_daily_v1";
const MISSION_SECONDS = 60;
const BONUS_SECONDS = 300;

const EXCUSES = [
  {
    id: "on-the-hour",
    text: "정각 되면 시작할래",
    tag: "시계 눈치 보는 중",
    roasts: [
      "정각 되면 뭐 우주의 기운이 너한테 쏠리냐? 2시 넘기면 또 3시 기다릴 거 다 알아.",
      "아까도 정각 기다린다더니 시계만 째려보고 있었네. 시계 배터리 닳겠다.",
      "오늘만 시계 핑계 몇 번째야. 정각은 이미 지났고 지금 이 순간이 제일 빠른 정각이야.",
    ],
    mission: "시계 보지 말고 파일이나 노트 펴서 제목 한 줄만 적고 나와. 진짜 60초만.",
  },
  {
    id: "no-inspiration",
    text: "아직 영감이 안 떠올라",
    tag: "갑자기 대문호 빙의",
    roasts: [
      "너 지금 노벨상 작품 쓰는 거 아니잖아. 영감은 멍 때릴 때가 아니라 손 움직일 때 와.",
      "영감 기다리다가 하루 다 가겠다. 초안은 원래 쓰레기처럼 쓰는 게 국룰이야.",
      "아직도 영감 대기 중이야? 그냥 손가락부터 움직여. 머리는 뒤따라오게 돼 있어.",
    ],
    mission: "1분 동안 퀄리티 신경 끄고 아무 말이나 엉망으로 3줄만 갈겨 써 봐.",
  },
  {
    id: "awkward-time",
    text: "지금 시작하기엔 시간이 애매해",
    tag: "애매함 전문가",
    roasts: [
      "애매한 시간에 시작하면 안 된다는 법이라도 있어? 10분 뒤에는 밥 시간이라 애매할 텐데.",
      "또 시간 재는 중이네. 완벽하게 딱 떨어지는 1시간 같은 건 오늘 안 찾아와.",
      "애매하다고 넘긴 시간 모았으면 벌써 절반은 끝냈겠다. 지금 1분도 시간 맞거든?",
    ],
    mission: "60초만 타이머 켜고 첫 문장이나 첫 단계만 건드려 놔. 끝나면 바로 멈춰도 됨.",
  },
  {
    id: "need-rest",
    text: "조금만 쉬고 컨디션 올리고 할래",
    tag: "무한 예열 중",
    roasts: [
      "방금 전까지 쉰 건 예열이었고? 누워서 릴스 보고 있으면 컨디션이 아니라 수면 욕구만 올라.",
      "컨디션 100% 찍고 시작할 거면 올해 안에 못 해. 40%짜리 컨디션으로도 1분은 해.",
      "충전만 하루 종일 하네. 폰 배터리는 100%인데 왜 너만 아직 3%야. 일단 앉아 봐.",
    ],
    mission: "물 한 모금만 마시고 자리 앉아서 60초 동안 준비물 세팅만 끝내놔.",
  },
  {
    id: "perfect-research",
    text: "자료부터 완벽하게 모으고 시작할래",
    tag: "자료수집가 호소인",
    roasts: [
      "탭 20개 열어두고 읽지도 않을 거면서. 자료 찾는 척하면서 마음의 안심 얻는 중이지?",
      "완벽한 자료는 막상 쓰기 시작해야 뭐가 필요한지 보여. 지금은 그냥 검색 중독이야.",
      "또 자료 바다에 빠졌네. 있는 걸로도 충분하니까 브라우저 탭부터 좀 닫고 와.",
    ],
    mission: "지금 열려 있는 탭 3개만 닫고, 머리에 남아있는 핵심 1줄만 먼저 적어.",
  },
  {
    id: "tomorrow-me",
    text: "내일의 나한테 맡길래",
    tag: "미래의 나 착취범",
    roasts: [
      "내일의 너도 어차피 똑같이 오늘의 너 욕하면서 미룰 걸? 불쌍한 미래의 너 좀 살려줘라.",
      "자꾸 내일의 너한테 외주 주지 마. 내일의 너도 지금 너랑 체력 똑같아.",
      "또 내일로 떠넘기네. 이쯤 되면 내일의 네가 파업 선언할 만하다 진짜.",
    ],
    mission: "내일의 너가 덜 욕하게 오늘 딱 1분만 미리 떼어놔 줘. 파일 이름 정하기라도 해.",
  },
];

const COMPLETE_REACTIONS = [
  "오 의외네? 진짜 1분 버텼네. 이 기세로 5분만 더 가보던가.",
  "뭐야, 막상 시작하니까 별거 아니지? 여기서 안 끄고 계속 가도 인정.",
  "1분 컷 성공. 시작 버튼 누르는 게 제일 어려웠던 거 알지?",
  "오 좀 치는데? 오늘 할 일의 고비는 방금 넘긴 거야. 계속 굴려봐.",
];

const BONUS_COMPLETE_REACTIONS = [
  "와, 5분까지 완주했네. 솔직히 아까 변명하던 애 맞냐? 오늘 폼 좋다.",
  "5분 넘겼으면 이미 궤도 탄 거야. 이대로 끝까지 밀고 가자.",
];

const taskInput = document.getElementById("task-input");
const excuseGrid = document.getElementById("excuse-grid");
const rouletteBtn = document.getElementById("roulette-btn");
const resultCard = document.getElementById("result-card");
const diagnosisTag = document.getElementById("diagnosis-tag");
const repeatBadge = document.getElementById("repeat-badge");
const taskCallout = document.getElementById("task-callout");
const roastText = document.getElementById("roast-text");
const missionText = document.getElementById("mission-text");
const actionArea = document.getElementById("action-area");
const startTimerBtn = document.getElementById("start-timer-btn");
const timerArea = document.getElementById("timer-area");
const timerStatus = document.querySelector(".timer-status");
const timerDisplay = document.getElementById("timer-display");
const timerProgress = document.getElementById("timer-progress");
const cancelTimerBtn = document.getElementById("cancel-timer-btn");
const completeArea = document.getElementById("complete-area");
const completeMessage = document.getElementById("complete-message");
const bonusTimerBtn = document.getElementById("bonus-timer-btn");
const nextExcuseBtn = document.getElementById("next-excuse-btn");
const statExcuses = document.getElementById("stat-excuses");
const statCompleted = document.getElementById("stat-completed");
const resetBtn = document.getElementById("reset-btn");

let state = loadTodayState();
let selectedExcuseId = null;
let timerIntervalId = null;
let isBonusRound = false;
let isSpinning = false;
let resetConfirmTimer = null;

function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function createEmptyState() {
  return {
    date: getTodayKey(),
    excuseCounts: {},
    totalExcuses: 0,
    completedMissions: 0,
  };
}

function loadTodayState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.date !== getTodayKey()) {
      return createEmptyState();
    }
    return {
      date: parsed.date,
      excuseCounts: parsed.excuseCounts && typeof parsed.excuseCounts === "object" ? parsed.excuseCounts : {},
      totalExcuses: Number(parsed.totalExcuses) || 0,
      completedMissions: Number(parsed.completedMissions) || 0,
    };
  } catch {
    return createEmptyState();
  }
}

function saveState() {
  state.date = getTodayKey();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function refreshDayIfNeeded() {
  if (state.date !== getTodayKey()) {
    state = createEmptyState();
    saveState();
  }
}

function renderStats() {
  statExcuses.textContent = `${state.totalExcuses}회`;
  statCompleted.textContent = `${state.completedMissions}회`;
}

function renderExcuseButtons(highlightId = null) {
  excuseGrid.innerHTML = "";

  EXCUSES.forEach((excuse) => {
    const count = state.excuseCounts[excuse.id] || 0;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "excuse-btn";
    btn.dataset.id = excuse.id;
    if (excuse.id === selectedExcuseId) btn.classList.add("selected");
    if (excuse.id === highlightId) btn.classList.add("roulette-hit");

    const quote = document.createElement("span");
    quote.className = "excuse-quote";
    quote.textContent = `"${excuse.text}"`;

    const meta = document.createElement("span");
    meta.className = "excuse-count";
    meta.textContent = count > 0 ? `오늘 ${count}회 선택` : excuse.tag;

    btn.appendChild(quote);
    btn.appendChild(meta);
    btn.addEventListener("click", () => {
      if (isSpinning) return;
      selectExcuse(excuse.id);
    });

    excuseGrid.appendChild(btn);
  });
}

function getRoastForCount(excuse, count) {
  const index = Math.min(Math.max(count - 1, 0), excuse.roasts.length - 1);
  return excuse.roasts[index];
}

function updateRepeatBadge(count) {
  repeatBadge.className = "repeat-badge";
  if (count === 1) {
    repeatBadge.textContent = "오늘 1회차 · 첫 변명";
  } else if (count === 2) {
    repeatBadge.textContent = "오늘 2회차 · 또 이 변명?";
    repeatBadge.classList.add("warn");
  } else {
    repeatBadge.textContent = `오늘 ${count}회차 · 상습범 감지`;
    repeatBadge.classList.add("danger");
  }
}

function formatClock(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function stopTimer() {
  if (timerIntervalId !== null) {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
}

function showIdleActionState() {
  stopTimer();
  actionArea.hidden = false;
  timerArea.hidden = true;
  completeArea.hidden = true;
}

function selectExcuse(excuseId) {
  refreshDayIfNeeded();
  const excuse = EXCUSES.find((item) => item.id === excuseId);
  if (!excuse) return;

  selectedExcuseId = excuseId;
  state.totalExcuses += 1;
  state.excuseCounts[excuseId] = (state.excuseCounts[excuseId] || 0) + 1;
  saveState();

  const count = state.excuseCounts[excuseId];
  const taskName = taskInput.value.trim();

  diagnosisTag.textContent = `# ${excuse.tag}`;
  updateRepeatBadge(count);

  if (taskName) {
    taskCallout.textContent = `미루고 있는 할 일: 「${taskName}」`;
    taskCallout.hidden = false;
    missionText.textContent = `「${taskName}」 대상으로 → ${excuse.mission}`;
  } else {
    taskCallout.hidden = true;
    missionText.textContent = excuse.mission;
  }

  roastText.textContent = getRoastForCount(excuse, count);
  showIdleActionState();

  resultCard.hidden = false;
  renderStats();
  renderExcuseButtons();

  resultCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function spinRoulette() {
  if (isSpinning) return;
  isSpinning = true;
  rouletteBtn.disabled = true;

  const target = EXCUSES[Math.floor(Math.random() * EXCUSES.length)];
  const totalSteps = 10;
  let step = 0;

  const spinInterval = setInterval(() => {
    const preview = EXCUSES[step % EXCUSES.length];
    renderExcuseButtons(preview.id);
    step += 1;

    if (step >= totalSteps) {
      clearInterval(spinInterval);
      isSpinning = false;
      rouletteBtn.disabled = false;
      selectExcuse(target.id);
    }
  }, 65);
}

function playFinishChime() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [523.25, 659.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      gain.gain.setValueAtTime(0.08, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.26);
    });
  } catch {
    // Ignore audio context restrictions if blocked by browser policy
  }
}

function startCountdown(durationSeconds, bonusMode = false) {
  stopTimer();
  isBonusRound = bonusMode;

  actionArea.hidden = true;
  completeArea.hidden = true;
  timerArea.hidden = false;
  timerStatus.textContent = bonusMode ? "5분 추가 가속 중! 이 기세 유지해!" : "딱 60초만 버텨보는 중...";

  const endAt = Date.now() + durationSeconds * 1000;

  const updateTick = () => {
    const remainingMs = Math.max(0, endAt - Date.now());
    const remainingSecs = Math.ceil(remainingMs / 1000);
    const ratio = (remainingMs / (durationSeconds * 1000)) * 100;

    timerDisplay.textContent = formatClock(remainingSecs);
    timerProgress.style.width = `${Math.max(0, Math.min(100, ratio))}%`;

    if (remainingMs <= 0) {
      stopTimer();
      handleTimerComplete();
    }
  };

  updateTick();
  timerIntervalId = setInterval(updateTick, 200);
}

function handleTimerComplete() {
  refreshDayIfNeeded();
  if (!isBonusRound) {
    state.completedMissions += 1;
    saveState();
    renderStats();
  }
  playFinishChime();

  timerArea.hidden = true;
  completeArea.hidden = false;

  const pool = isBonusRound ? BONUS_COMPLETE_REACTIONS : COMPLETE_REACTIONS;
  const line = pool[Math.floor(Math.random() * pool.length)];
  completeMessage.textContent = line;
  bonusTimerBtn.hidden = isBonusRound;
}

function handleResetClick() {
  if (!resetBtn.classList.contains("confirming")) {
    resetBtn.classList.add("confirming");
    resetBtn.textContent = "진짜 초기화?";
    resetConfirmTimer = setTimeout(() => {
      resetBtn.classList.remove("confirming");
      resetBtn.textContent = "초기화";
    }, 3000);
    return;
  }

  clearTimeout(resetConfirmTimer);
  resetBtn.classList.remove("confirming");
  resetBtn.textContent = "초기화";

  stopTimer();
  state = createEmptyState();
  selectedExcuseId = null;
  saveState();
  renderStats();
  renderExcuseButtons();
  resultCard.hidden = true;
}

rouletteBtn.addEventListener("click", spinRoulette);
startTimerBtn.addEventListener("click", () => startCountdown(MISSION_SECONDS, false));
bonusTimerBtn.addEventListener("click", () => startCountdown(BONUS_SECONDS, true));
cancelTimerBtn.addEventListener("click", showIdleActionState);
nextExcuseBtn.addEventListener("click", () => {
  showIdleActionState();
  resultCard.hidden = true;
  selectedExcuseId = null;
  renderExcuseButtons();
  taskInput.focus();
});
resetBtn.addEventListener("click", handleResetClick);

renderStats();
renderExcuseButtons();
