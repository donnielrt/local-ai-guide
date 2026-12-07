(() => {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const slideCounter = document.getElementById("slideCounter");
  const progressFill = document.getElementById("progressFill");
  const prevBtn = document.getElementById("prevSlideBtn");
  const nextBtn = document.getElementById("nextSlideBtn");
  const tvModeBtn = document.getElementById("tvModeBtn");

  let currentSlideIndex = 0;

  function updateUI(index) {
    currentSlideIndex = Math.max(0, Math.min(index, slides.length - 1));
    const currentSlide = slides[currentSlideIndex];
    const id = currentSlide.id;

    if (slideCounter) {
      slideCounter.textContent = `${currentSlideIndex + 1} / ${slides.length}`;
    }

    if (progressFill) {
      const pct = ((currentSlideIndex + 1) / slides.length) * 100;
      progressFill.style.width = `${pct}%`;
    }

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", isMatch);
    });
  }

  function goToSlide(index) {
    const clamped = Math.max(0, Math.min(index, slides.length - 1));
    slides[clamped].scrollIntoView({ behavior: "smooth", block: "start" });
    updateUI(clamped);
  }

  // Track active slide on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length > 0) {
        const idx = slides.indexOf(visible[0].target);
        if (idx !== -1) updateUI(idx);
      }
    },
    { threshold: [0.35, 0.6] }
  );

  slides.forEach((slide) => observer.observe(slide));

  // Dock buttons
  prevBtn?.addEventListener("click", () => goToSlide(currentSlideIndex - 1));
  nextBtn?.addEventListener("click", () => goToSlide(currentSlideIndex + 1));

  // TV Mode toggle
  function toggleTvMode() {
    const active = document.body.classList.toggle("tv-mode");
    tvModeBtn?.setAttribute("aria-pressed", String(active));
  }

  tvModeBtn?.addEventListener("click", toggleTvMode);

  // Keyboard navigation (ignore when typing in inputs/buttons)
  document.addEventListener("keydown", (e) => {
    const tag = e.target?.tagName?.toLowerCase();
    if (tag === "input" || tag === "textarea" || e.metaKey || e.ctrlKey || e.altKey) {
      return;
    }

    if (e.key === "ArrowRight" || e.key === "PageDown") {
      e.preventDefault();
      goToSlide(currentSlideIndex + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      goToSlide(currentSlideIndex - 1);
    } else if (e.key === "t" || e.key === "T") {
      toggleTvMode();
    }
  });

  // Hardware Tier Interactive Picker
  const tiers = {
    light: {
      heading: "8–16 GB Mac or No-GPU / NPU PC — Cloud Agent + Local Utilities",
      summary:
        "Don't settle for a weak sub-25B coding model. Use a frontier cloud agent for real coding and agent work, or connect to a bigger box at home.",
      badge: "Recommended: Cloud Agent",
      badgeClass: "verdict-badge cloud",
      specs: [
        { label: "Coding & Real Agents", value: "Google Antigravity, Claude Code, or Codex (cloud) — fast, reliable, zero local memory squeeze." },
        { label: "Local Sweet Spot", value: "Lightweight utilities like Whisper transcription, TTS, and quick local chat (LM Studio)." },
        { label: "Optional Upgrade Path", value: "Point opencode or pi over SSH to a stronger desktop on your home LAN." }
      ],
      why:
        "Qwen4 35B-A3B needs ~17 GB at IQ3_XXS plus chat context, and macOS only lets the GPU wire ~2/3–3/4 of unified RAM (~11 GB on a 16 GB Mac). Intel integrated graphics and Copilot+ NPUs also don't run these agent models in today's tools.",
      upgrade: "Tip: \"Fits\" = model weights + growing chat context + OS/Chrome. Keeping 8–16 GB laptops on cloud avoids quiet tool-calling failures."
    },
    mid: {
      heading: "24 GB Mac or 8–12 GB VRAM + 32 GB System RAM PC — Local MoE + Cloud Review",
      summary:
        "You cross the threshold into real local Qwen4 35B-A3B agents via 3-bit quants or CPU expert offload, paired with a cloud reviewer for tough bugs.",
      badge: "Recommended: Local MoE + Cloud",
      badgeClass: "verdict-badge hybrid",
      specs: [
        { label: "Easy Track", value: "LM Studio (Mac MLX/GGUF + Windows Vulkan & 1-click \"Force Expert Weights onto CPU\") or Unsloth Studio." },
        { label: "Advanced Track", value: "opencode or pi pointed at LM Studio / llama.cpp (--n-cpu-moe) — or Strata CLI for tight-memory experiments." },
        { label: "Hard 10% Pairing", value: "Use handoff.md so Antigravity, Claude Code, or Codex reviews complex plans and diffs." }
      ],
      why:
        "On a 24 GB Mac (~16–18 GB usable GPU memory), Qwen4 35B-A3B fits at 3-bit with short context (close Chrome first!). On an 8–12 GB VRAM gaming PC, 32 GB+ system RAM lets LM Studio or llama.cpp offload sparse MoE experts to CPU cleanly.",
      upgrade: "Tip: Free ~40 GB of disk space first, and stick to official, Unsloth, or lmstudio-community model uploads."
    },
    pro: {
      heading: "32–48 GB+ Unified Mac or 16–24 GB+ VRAM GPU — Full-Speed Local Agent",
      summary:
        "32 GB Macs run Qwen4 35B-A3B IQ4_XS cleanly; 48 GB+ Macs and 24 GB+ VRAM GPUs are the comfortable everyday local zone (and step up to Qwen3.8 Flash Next on big rigs).",
      badge: "Recommended: Local by Default",
      badgeClass: "verdict-badge",
      specs: [
        { label: "Inference Engine", value: "LM Studio, Unsloth Studio, or llama.cpp running Qwen4 35B-A3B (IQ4_XS) or Qwen3.8 Flash Next." },
        { label: "Agent Harness", value: "opencode or pi in your terminal with full tool calling and snappy 30+ tok/s loops." },
        { label: "Frontier Reserve", value: "Reach for cloud only on huge multi-file refactors or subtle architectural debugging." }
      ],
      why:
        "Weights plus a generous working context fit in high-bandwidth memory without swapping (note: a 16 GB GPU still offloads some MoE experts to RAM; 24 GB VRAM holds IQ4_XS natively). That gives $0 marginal cost and full privacy.",
      upgrade: "Tip: Expose this box over SSH/Tailscale (bound to 127.0.0.1) so any thin laptop in your house shares the same fast local model."
    },
    homebox: {
      heading: "Dedicated Home Box — Shared Local Server for Every Device",
      summary:
        "Run the heavy model once on a desktop or workstation, and drive it from any thin laptop on your couch over LAN or an SSH tunnel.",
      badge: "Recommended: Local Server + Thin Clients",
      badgeClass: "verdict-badge",
      specs: [
        { label: "Server (Home Box)", value: "Always-on Unsloth Studio / llama.cpp serving Qwen3.8 Flash Next or Qwen4 35B-A3B on your LAN." },
        { label: "Clients (Any Laptop)", value: "Even an 8 GB MacBook Air runs opencode, pi, or the web UI at full desktop speed." },
        { label: "Security Boundary", value: "Bind to localhost + SSH port forwarding (or Tailscale) — never expose raw ports to the internet." }
      ],
      why:
        "Every inference engine speaks the same OpenAI-compatible HTTP API. Separating where the model runs from where you type gives every lightweight device workstation-grade local AI.",
      upgrade: "Tip: Changing one base URL in opencode or pi switches seamlessly between your home server and a cloud provider."
    }
  };

  const tierTabs = Array.from(document.querySelectorAll(".tier-tab"));
  const tierHeading = document.getElementById("tierHeading");
  const tierSummary = document.getElementById("tierSummary");
  const tierBadge = document.getElementById("tierBadge");
  const tierSpecs = document.getElementById("tierSpecs");
  const tierWhy = document.getElementById("tierWhy");
  const tierUpgrade = document.getElementById("tierUpgrade");

  function renderTier(key) {
    const data = tiers[key];
    if (!data) return;

    tierTabs.forEach((tab) => {
      const active = tab.dataset.tier === key;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (tierHeading) tierHeading.textContent = data.heading;
    if (tierSummary) tierSummary.textContent = data.summary;
    if (tierBadge) {
      tierBadge.textContent = data.badge;
      tierBadge.className = data.badgeClass;
    }
    if (tierSpecs) {
      tierSpecs.innerHTML = data.specs
        .map((s) => `<li><strong>${s.label}</strong>${s.value}</li>`)
        .join("");
    }
    if (tierWhy) tierWhy.textContent = data.why;
    if (tierUpgrade) tierUpgrade.textContent = data.upgrade;
  }

  tierTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderTier(tab.dataset.tier));
  });

  renderTier("light");

  // Copy buttons
  const copyButtons = Array.from(document.querySelectorAll(".copy-btn"));
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.dataset.copyTarget;
      const el = targetId ? document.getElementById(targetId) : null;
      if (!el) return;

      const text = el.textContent.trim();
      const originalLabel = btn.textContent;

      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Copied!";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = originalLabel;
          btn.classList.remove("copied");
        }, 1800);
      } catch {
        // Fallback for file:// or restricted clipboard contexts
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        btn.textContent = "Selected";
        setTimeout(() => {
          btn.textContent = originalLabel;
        }, 1800);
      }
    });
  });

  // Open Floor 7-minute countdown timer
  const timerDisplay = document.getElementById("timerDisplay");
  const timerToggleBtn = document.getElementById("timerToggleBtn");
  const timerResetBtn = document.getElementById("timerResetBtn");
  const timerMinusBtn = document.getElementById("timerMinusBtn");
  const timerPlusBtn = document.getElementById("timerPlusBtn");

  const DEFAULT_SECONDS = 7 * 60;
  let remainingSeconds = DEFAULT_SECONDS;
  let timerInterval = null;

  function playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.18);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.18 + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.18);
        osc.stop(ctx.currentTime + i * 0.18 + 0.52);
      });
    } catch { /* audio unavailable */ }
  }

  function renderTimer() {
    if (!timerDisplay) return;
    const mins = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
    const secs = String(remainingSeconds % 60).padStart(2, "0");
    timerDisplay.textContent = `${mins}:${secs}`;
    timerDisplay.classList.toggle("warn", remainingSeconds > 0 && remainingSeconds <= 60);
    timerDisplay.classList.toggle("done", remainingSeconds === 0);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (timerToggleBtn) timerToggleBtn.textContent = "Start";
  }

  timerToggleBtn?.addEventListener("click", () => {
    if (timerInterval) {
      stopTimer();
      return;
    }
    if (remainingSeconds === 0) remainingSeconds = DEFAULT_SECONDS;
    renderTimer();
    timerToggleBtn.textContent = "Pause";
    timerInterval = setInterval(() => {
      if (remainingSeconds > 0) {
        remainingSeconds -= 1;
        renderTimer();
        if (remainingSeconds === 0) {
          stopTimer();
          playChime();
        }
      }
    }, 1000);
  });

  timerResetBtn?.addEventListener("click", () => {
    stopTimer();
    remainingSeconds = DEFAULT_SECONDS;
    renderTimer();
  });

  timerMinusBtn?.addEventListener("click", () => {
    remainingSeconds = Math.max(0, remainingSeconds - 60);
    renderTimer();
  });

  timerPlusBtn?.addEventListener("click", () => {
    remainingSeconds = Math.min(60 * 60, remainingSeconds + 60);
    renderTimer();
  });

  renderTimer();

  updateUI(0);
})();
