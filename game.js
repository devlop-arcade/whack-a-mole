import "./style.css";
import { target } from "./art.js";
export { hero, cover } from "./art.js";
export const best = () => Number(localStorage.getItem("whack.best")) || 0;
export function mount(root, arcade) {
  const highScore = () => arcade?.scores.best() ?? best();
  root.innerHTML = `<section class="whack"><div class="stats"><span>Score <b>0</b></span><span>Best <b>${highScore()}</b></span><span>Time <b>30</b>s</span></div>
 <div class="meadow"><div class="holes">${Array.from({ length: 9 }, (_, i) => '<button aria-label="Hole ' + (i + 1) + '">' + target + "</button>").join("")}</div>
 <div class="curtain"><div class="arc-panel">${target}<h2>Whack-a-Mole</h2><p>Tap the moles or use keys 1–9.<br>Hit five in a row for 5 bonus points!</p><button class="arc-cta">Start game</button></div></div></div>
 <div class="controls"><span>Streak ×0</span><button>Sound on</button><button disabled>Pause</button></div></section>`;
  const $ = (s) => root.querySelector(s);
  const holes = [...root.querySelectorAll(".holes button")];
  const [points, record, clock] = root.querySelectorAll(".stats b");
  const overlay = $(".curtain"),
    start = $(".curtain button"),
    pause = $(".controls button:last-child"),
    sound = $(".controls button");
  let score,
    streak,
    remaining,
    end,
    active = -1,
    next,
    frame,
    running = false,
    paused = false,
    audio;
  if (arcade?.session().match.watching) {
    sound.remove();
    pause.remove();
    start.remove();
    holes.forEach((h) => (h.disabled = true));
    return arcade.subscribe(({ match }) => {
      const host = match.members.find((m) => m.host);
      const [phase = 0, pts = 0, seconds = 30, up = 0, combo = 0, high = 0] =
        host?.values ?? [];
      points.textContent = pts;
      record.textContent = high;
      clock.textContent = seconds;
      $(".controls span").textContent = host
        ? "Watching " + host.name
        : "Spectator";
      holes.forEach((h, i) => (h.className = up === i + 1 ? "up" : ""));
      overlay.hidden = phase === 1 && !match.ended;
      $(".curtain h2").textContent = match.ended
        ? "Game closed"
        : phase === 2
          ? "Paused"
          : phase === 3
            ? "Time’s up!"
            : "Waiting for play";
      $(".curtain p").textContent = match.ended
        ? "Return to Friends to watch another game."
        : host
          ? host.name + " · " + pts + " points"
          : "Connecting…";
    });
  }
  const unsubscribe = arcade?.subscribe(() => {
    record.textContent = highScore();
  });
  let lastFrame = "";
  function broadcast() {
    if (!arcade) return;
    const state = [
      running ? 1 : paused ? 2 : 3,
      score,
      Math.ceil(remaining / 1000),
      active + 1,
      streak,
      highScore(),
    ];
    if (lastFrame !== state.join(",")) {
      arcade.sendFrame(state);
      lastFrame = state.join(",");
    }
  }
  let sounds = localStorage.getItem("whack.sound") !== "off";
  const label = () => (sound.textContent = sounds ? "Sound on" : "Sound off");
  label();
  sound.onclick = () => {
    sounds = !sounds;
    label();
    localStorage.setItem("whack.sound", sounds ? "on" : "off");
    if (sounds) setupAudio();
  };
  function setupAudio() {
    if (sounds && window.AudioContext) {
      audio ??= new AudioContext();
      audio.resume();
    }
  }
  function tone(hz) {
    if (!sounds || !audio) return;
    const osc = audio.createOscillator(),
      gain = audio.createGain();
    osc.type = "triangle";
    osc.frequency.value = hz;
    gain.gain.value = 0.12;
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.14);
    osc.connect(gain).connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + 0.15);
  }
  function clear() {
    holes.forEach((h) => (h.className = ""));
    active = -1;
  }
  function status() {
    points.textContent = score;
    $(".controls span").textContent = "Streak ×" + streak;
  }
  function show(title, detail, action) {
    overlay.hidden = false;
    $(".curtain h2").textContent = title;
    $(".curtain p").textContent = detail;
    start.textContent = action;
    start.focus({ preventScroll: true });
  }
  function tick() {
    const now = performance.now();
    remaining = Math.max(0, end - now);
    clock.textContent = Math.ceil(remaining / 1000);
    if (!remaining) {
      running = false;
      clear();
      pause.disabled = true;
      const high = score > highScore();
      if (arcade) arcade.scores.submit(score);
      else if (high) localStorage.setItem("whack.best", score);
      record.textContent = highScore();
      tone(660);
      broadcast();
      show(
        high ? "New best!" : "Time’s up!",
        score + " points · Best " + highScore(),
        "Play again",
      );
      return;
    }
    if (now >= next) {
      const last = active;
      if (last >= 0) {
        streak = 0;
        status();
      }
      clear();
      do active = Math.floor(Math.random() * 9);
      while (active === last);
      holes[active].className = "up";
      next = now + 420 + remaining / 55;
    }
    broadcast();
    frame = requestAnimationFrame(tick);
  }
  start.onclick = () => {
    setupAudio();
    if (!paused) {
      score = streak = 0;
      remaining = 30000;
      status();
    }
    running = true;
    paused = false;
    pause.disabled = false;
    overlay.hidden = true;
    end = performance.now() + remaining;
    next = 0;
    tick();
  };
  pause.onclick = () => {
    if (!running) return;
    cancelAnimationFrame(frame);
    running = false;
    paused = true;
    clear();
    pause.disabled = true;
    broadcast();
    show("Paused", "Ready to jump back in?", "Resume");
  };
  function hit(i) {
    if (!running || performance.now() >= end) return;
    if (i === active) {
      streak++;
      if (streak === 5) arcade?.achievements.unlock("five-in-a-row");
      score += streak % 5 ? 1 : 6;
      tone(streak % 5 ? 330 + streak * 18 : 980);
      holes[i].className = streak % 5 ? "hit" : "hit bonus";
      active = -1;
      next = performance.now() + 190;
    } else if (!holes[i].classList.contains("hit")) {
      streak = 0;
      tone(110);
    }
    status();
  }
  holes.forEach((h, i) => (h.onclick = () => hit(i)));
  function key(e) {
    if (e.repeat || document.querySelector("dialog[open]")) return;
    if (/^[1-9]$/.test(e.key)) hit(+e.key - 1);
    if (e.key === "Escape") pause.click();
  }
  function hide() {
    if (document.hidden) pause.click();
  }
  document.addEventListener("keydown", key);
  document.addEventListener("visibilitychange", hide);
  return () => {
    cancelAnimationFrame(frame);
    unsubscribe?.();
    audio?.close();
    document.removeEventListener("keydown", key);
    document.removeEventListener("visibilitychange", hide);
  };
}
