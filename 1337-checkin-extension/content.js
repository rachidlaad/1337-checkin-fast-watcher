(function () {
  if (window.__CHECKIN_FAST_WATCHER__) return;
  window.__CHECKIN_FAST_WATCHER__ = true;

  const MIN_RELOAD_MS = 3000;
  const MAX_RELOAD_MS = 10000;
  const PLACEHOLDER = /Any available Check-ins will appear here/i;
  const CHECKIN_AREA_TEXT = /You need to choose one of the available Check-ins/i;
  const CITY = /\bBenguerir\b/i;
  const MONTH = /\b(Jul\.?|July|Juillet|Aug\.?|August|Ao[uû]t)\b/i;
  const ANY_CITY = /\b(Benguerir|Khouribga|Tetouan|T[eé]touan|Rabat|Casablanca|Marrakech|Safi|Oujda|F[eè]s|Fes)\b/i;
  const ANY_MONTH = /\b(Jan\.?|January|Feb\.?|February|Mar\.?|March|Apr\.?|April|May|Jun\.?|June|Jul\.?|July|Aug\.?|August|Sep\.?|Sept\.?|September|Oct\.?|October|Nov\.?|November|Dec\.?|December|Janvier|F[eé]vrier|Mars|Avril|Mai|Juin|Juillet|Ao[uû]t|Septembre|Octobre|Novembre|D[eé]cembre)\b/i;
  const ACTION = /\b(check-?in|available|reserve|register|book|choose|select|confirm|validate|take|join|participate)\b/i;
  const REJECT = /\b(report a problem|give up the process|twitter|instagram|facebook|youtube|logout|sign out|cancel|close|back)\b/i;
  const UNAVAILABLE = /\b(full|complete|complet|closed|ferm[eé]|unavailable|not available|no places|aucune place|sold out|expired|disabled)\b/i;
  const RATE_LIMIT = /\b(too many requests|rate limit|429)\b/i;
  const DATE_OR_TIME = /\b(\d{1,2}[:h]\d{2}|\d{1,2}\s*(am|pm)|\d{1,2}[\/.-]\d{1,2}|\d{4})\b/i;
  const STOP_KEY = "__1337_checkin_stopped__";
  const FOUND_KEY = "__1337_checkin_found__";
  const ROOT_CLASS = "space-y-6";
  const PLACEHOLDER_CARD_CLASS = "flex flex-col justify-center items-center bg-gray-50 p-8 rounded-lg border border-gray-200";
  let audioCtx = null;
  let candidateSeq = 0;
  let inspectRunning = false;
  let inspectTimer = null;
  let reloadTimer = null;
  let observer = null;
  let stopped = sessionStorage.getItem(STOP_KEY) === "true";

  function now() {
    return new Date().toLocaleTimeString();
  }

  function makePanel() {
    const old = document.getElementById("checkin-fast-watcher-panel");
    if (old) return old;

    const panel = document.createElement("div");
    panel.id = "checkin-fast-watcher-panel";
    panel.style.cssText = [
      "position:fixed",
      "top:12px",
      "right:12px",
      "z-index:2147483647",
      "background:#0b1720",
      "color:#fff",
      "font:13px/1.35 Arial,sans-serif",
      "padding:10px 12px",
      "border:1px solid #32d583",
      "border-radius:8px",
      "box-shadow:0 8px 24px rgba(0,0,0,.25)",
      "max-width:360px"
    ].join(";");
    panel.innerHTML = [
      "<strong>1337 watcher</strong>",
      "<div id='checkin-fast-watcher-status'>Starting...</div>",
      "<button id='checkin-fast-watcher-sound' style='margin-top:8px;margin-right:6px;padding:4px 8px;cursor:pointer'>Enable sound</button>",
      "<button id='checkin-fast-watcher-stop' style='margin-top:8px;padding:4px 8px;cursor:pointer'>Stop</button>",
      "<button id='checkin-fast-watcher-start' style='margin-top:8px;margin-left:6px;padding:4px 8px;cursor:pointer;display:none'>Start</button>"
    ].join("");
    document.documentElement.appendChild(panel);
    panel.querySelector("#checkin-fast-watcher-sound").addEventListener("click", () => {
      enableSound();
      setStatus("Sound enabled. Watching.");
    });
    panel.querySelector("#checkin-fast-watcher-stop").addEventListener("click", () => {
      stopWatcher("Stopped by user.");
    });
    panel.querySelector("#checkin-fast-watcher-start").addEventListener("click", () => {
      startWatcher();
    });
    updatePanelButtons();
    return panel;
  }

  function setStatus(text) {
    makePanel();
    const status = document.getElementById("checkin-fast-watcher-status");
    if (status) status.textContent = `[${now()}] ${text}`;
    console.log(`[1337 watcher] ${text}`);
  }

  function updatePanelButtons() {
    const stopButton = document.getElementById("checkin-fast-watcher-stop");
    const startButton = document.getElementById("checkin-fast-watcher-start");
    if (!stopButton || !startButton) return;
    stopButton.style.display = stopped ? "none" : "inline-block";
    startButton.style.display = stopped ? "inline-block" : "none";
  }

  function clearTimers() {
    clearTimeout(inspectTimer);
    clearTimeout(reloadTimer);
    inspectTimer = null;
    reloadTimer = null;
  }

  function stopWatcher(reason) {
    stopped = true;
    sessionStorage.setItem(STOP_KEY, "true");
    clearTimers();
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    updatePanelButtons();
    setStatus(reason);
  }

  function startWatcher() {
    stopped = false;
    sessionStorage.removeItem(STOP_KEY);
    sessionStorage.removeItem(FOUND_KEY);
    updatePanelButtons();
    setStatus("Watching.");
    startSectionObserver();
    scheduleInspect("manual restart", 0);
  }

  function nextReloadMs() {
    return Math.floor(MIN_RELOAD_MS + Math.random() * (MAX_RELOAD_MS - MIN_RELOAD_MS + 1));
  }

  function scheduleInspect(reason, delayMs = 150) {
    if (stopped) return;
    clearTimeout(inspectTimer);
    inspectTimer = setTimeout(() => {
      console.log(`[1337 watcher] inspect scheduled by ${reason}`);
      inspectAndAct(reason);
    }, delayMs);
  }

  function scheduleReload(waitMs, reason) {
    if (stopped) return;
    clearTimeout(reloadTimer);
    setStatus(`${reason}. Reloading in ${Math.round(waitMs / 1000)}s.`);
    reloadTimer = setTimeout(() => {
      if (stopped) return;
      reloadBeep();
      setTimeout(() => window.location.reload(), 180);
    }, waitMs);
  }

  function beep() {
    try {
      const ctx = enableSound();
      for (let i = 0; i < 24; i += 1) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.value = i % 2 === 0 ? 1450 : 980;
        gain.gain.value = 0.28;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.13);
        osc.stop(ctx.currentTime + i * 0.13 + 0.1);
      }
    } catch (e) {
      console.warn("[1337 watcher] audio alert failed", e);
    }
  }

  function reloadBeep() {
    try {
      const ctx = enableSound();
      const tones = [520, 660];
      tones.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = freq;
        gain.gain.value = 0.08;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.12);
        osc.stop(ctx.currentTime + i * 0.12 + 0.07);
      });
    } catch (e) {
      console.warn("[1337 watcher] reload audio failed", e);
    }
  }

  function enableSound() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    audioCtx = audioCtx || new AudioCtx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function visible(el) {
    const style = window.getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    return style.visibility !== "hidden" && style.display !== "none" && rect.width > 0 && rect.height > 0;
  }

  function pageText() {
    return (document.body && document.body.innerText) || "";
  }

  function scrollToBottom() {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
  }

  function keepBottomDuringLoad() {
    scrollToBottom();
    setTimeout(scrollToBottom, 300);
    setTimeout(scrollToBottom, 900);
    setTimeout(scrollToBottom, 1600);
  }

  function analyzeText(text) {
    const normalized = text.replace(/\s+/g, " ").trim();
    const features = {
      preferredCity: CITY.test(normalized),
      preferredMonth: MONTH.test(normalized),
      anyCity: ANY_CITY.test(normalized),
      anyMonth: ANY_MONTH.test(normalized),
      action: ACTION.test(normalized),
      unavailable: UNAVAILABLE.test(normalized),
      dateOrTime: DATE_OR_TIME.test(normalized),
      shortText: normalized.length < 12
    };

    const reasons = [];
    let total = 0;
    if (features.preferredCity) {
      total += 1000;
      reasons.push("preferred city Benguerir");
    } else if (features.anyCity) {
      total += 150;
      reasons.push("known campus/city");
    }
    if (features.preferredMonth) {
      total += 600;
      reasons.push("preferred month July/August");
    } else if (features.anyMonth) {
      total += 80;
      reasons.push("has month");
    }
    if (/available|disponible/i.test(normalized)) {
      total += 120;
      reasons.push("available text");
    }
    if (features.action) {
      total += 70;
      reasons.push("action text");
    }
    if (features.dateOrTime) {
      total += 40;
      reasons.push("date/time text");
    }
    if (features.unavailable) {
      total -= 2000;
      reasons.push("looks unavailable/full");
    }
    if (features.shortText) {
      total -= 120;
      reasons.push("too little context");
    }
    return { score: total, reason: reasons.join(", ") || "fallback visible candidate", features };
  }

  function candidateText(el) {
    const card =
      el.closest("article, li, tr, section, .card, [class*='card'], [class*='slot'], [class*='check'], [class*='event']") ||
      el.parentElement ||
      el;
    return `${card.innerText || card.textContent || ""} ${el.innerText || el.value || el.textContent || ""}`.replace(/\s+/g, " ").trim();
  }

  function ensureCandidateId(el) {
    if (!el.dataset.checkinWatcherId) {
      candidateSeq += 1;
      el.dataset.checkinWatcherId = `cw-${Date.now()}-${candidateSeq}`;
    }
    return el.dataset.checkinWatcherId;
  }

  function decorateCandidate(candidate, index) {
    const id = ensureCandidateId(candidate.el);
    return {
      ...candidate,
      id,
      index,
      tag: candidate.el.tagName,
      className: String(candidate.el.className || ""),
      actionText: (candidate.el.innerText || candidate.el.value || candidate.el.textContent || "").replace(/\s+/g, " ").trim()
    };
  }

  function findCheckinRoot() {
    const exactRoot = Array.from(document.querySelectorAll("div"))
      .find((el) => visible(el) && String(el.className).trim() === ROOT_CLASS);
    if (exactRoot) return exactRoot;

    const placeholderCard = Array.from(document.querySelectorAll("div"))
      .find((el) => visible(el) && String(el.className).trim() === PLACEHOLDER_CARD_CLASS);
    if (placeholderCard?.parentElement) return placeholderCard.parentElement;

    const containers = Array.from(document.querySelectorAll("main, section, div"));
    const matches = containers
      .filter(visible)
      .map((el) => ({ el, text: (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim() }))
      .filter((item) => CHECKIN_AREA_TEXT.test(item.text));
    if (matches.length > 0) return matches[0].el;
    return document.body;
  }

  function hasPlaceholder(root) {
    const directCard = Array.from(root.children || [])
      .find((el) => el.tagName === "DIV" && String(el.className).trim() === PLACEHOLDER_CARD_CLASS);
    return Boolean(directCard) || PLACEHOLDER.test((root.innerText || root.textContent || ""));
  }

  function rootSnapshot(root) {
    return (root.innerText || root.textContent || "").replace(/\s+/g, " ").trim();
  }

  function looksRateLimited() {
    return RATE_LIMIT.test(pageText()) || document.querySelector("[href*='api/auth/me']");
  }

  function findSlotCards(root) {
    const selectors = [
      "article",
      "li",
      "[role='button']",
      "[class*='card']",
      "[class*='slot']",
      "[class*='check']",
      "[class*='event']",
      ".rounded-lg",
      ".border"
    ].join(",");
    const cards = Array.from(root.querySelectorAll(selectors))
      .filter(visible)
      .map((el) => ({ el, text: (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim() }))
      .filter((item) => item.text && !PLACEHOLDER.test(item.text) && !REJECT.test(item.text))
      .filter((item) => ACTION.test(item.text) || ANY_CITY.test(item.text) || ANY_MONTH.test(item.text) || DATE_OR_TIME.test(item.text))
      .map((item) => ({ ...item, ...analyzeText(item.text) }))
      .filter((item) => item.score > -1000)
      .sort((a, b) => b.score - a.score);
    return cards;
  }

  function findCandidates() {
    const root = findCheckinRoot();
    if (hasPlaceholder(root)) return [];

    const els = Array.from(root.querySelectorAll("button, a, input[type='button'], input[type='submit'], [role='button']"));
    const clickableCandidates = els
      .filter((el) => visible(el) && !el.disabled && el.getAttribute("aria-disabled") !== "true")
      .map((el) => ({ el, text: candidateText(el) }))
      .filter((item) => item.text && !REJECT.test(item.text) && (ACTION.test(item.text) || item.text.length > 20))
      .map((item) => ({ ...item, ...analyzeText(item.text) }))
      .filter((item) => item.score > -1000)
      .sort((a, b) => b.score - a.score);

    const candidates = clickableCandidates.length > 0 ? clickableCandidates : findSlotCards(root);
    return candidates.map(decorateCandidate);
  }

  function clickCandidate(candidate) {
    let el = candidate.el;
    if (!el || !document.documentElement.contains(el)) {
      el = Array.from(document.querySelectorAll("[data-checkin-watcher-id]")).find((item) => item.dataset.checkinWatcherId === candidate.id);
    }
    if (!el) return false;

    const directClickable = el.matches("button, a, input[type='button'], input[type='submit'], [role='button']");
    const nestedClickable = el.querySelector("button, a, input[type='button'], input[type='submit'], [role='button']");
    const target = directClickable ? el : nestedClickable || el;
    target.scrollIntoView({ block: "center", inline: "center" });
    target.click();
    return true;
  }

  function clickConfirm() {
    if (stopped) return false;
    const confirm = /\b(confirm|validate|yes|ok|continue|submit|reserve|register|book|choose|select)\b/i;
    const buttons = Array.from(document.querySelectorAll("button, input[type='button'], input[type='submit'], [role='button']"));
    const button = buttons.find((el) => visible(el) && confirm.test((el.innerText || el.value || el.textContent || "").trim()) && !REJECT.test((el.innerText || el.value || el.textContent || "").trim()));
    if (!button) return false;
    setStatus(`Clicking confirmation: ${(button.innerText || button.value || "").trim()}`);
    button.click();
    return true;
  }

  function startSectionObserver() {
    if (stopped) return;
    if (observer) observer.disconnect();
    const root = findCheckinRoot();
    let lastText = rootSnapshot(root);
    observer = new MutationObserver(() => {
      const nextText = rootSnapshot(root);
      if (nextText !== lastText) {
        lastText = nextText;
        scheduleInspect("check-in section changed", 80);
      }
    });
    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true
    });
    setStatus("Watching check-in section for live changes.");
  }

  async function inspectAndAct(reason = "manual") {
    if (inspectRunning) return;
    inspectRunning = true;
    scrollToBottom();
    try {
      if (stopped) return;
      if (/Loading\.\.\./i.test(pageText()) && pageText().trim().length < 80) {
        setStatus("Page is still loading.");
        scheduleInspect("loading retry", 500);
        return;
      }

      const text = pageText();
      if (looksRateLimited()) {
        const waitMs = Math.floor(45000 + Math.random() * 45000);
        scheduleReload(waitMs, "Rate limited / 429 detected. Cooling down");
        return;
      }

      const candidates = findCandidates();
      if (candidates.length > 0) {
        console.table(candidates.slice(0, 5).map((candidate) => ({
          score: candidate.score,
          reason: candidate.reason,
          text: candidate.text.slice(0, 160)
        })));
      }

      const empty = hasPlaceholder(findCheckinRoot()) || candidates.length === 0;
      if (empty) {
        const waitMs = nextReloadMs();
        scheduleReload(waitMs, "No check-ins");
        return;
      }

      clearTimeout(reloadTimer);
      sessionStorage.setItem(FOUND_KEY, "found");
      document.title = "CHECK-IN FOUND - 1337";
      stopWatcher("Check-in found. Auto refresh stopped.");
      beep();
      setTimeout(beep, 2500);
      setTimeout(beep, 6000);

      const best = candidates[0];
      setStatus(`FOUND. Auto pick score=${best.score} (${best.reason}): ${best.text.slice(0, 180)}`);
      const clicked = clickCandidate(best);
      console.log("[1337 watcher] clicked", clicked, best);
      setTimeout(clickConfirm, 600);
      setTimeout(clickConfirm, 1600);
    } finally {
      inspectRunning = false;
    }
  }

  makePanel();
  if (stopped) {
    setStatus("Stopped.");
    updatePanelButtons();
  } else {
    keepBottomDuringLoad();
    setTimeout(startSectionObserver, 500);
    setTimeout(() => scheduleInspect("initial load", 0), 700);
  }
})();
