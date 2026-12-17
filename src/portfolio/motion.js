import {
  clamp,
  mix,
  fit,
  smooth,
  X,
  Y,
  Z,
  chain,
  quat,
  sample,
  keyGeometry,
  handGeometry,
  stagePose,
  createGL,
  createSoftware,
} from "./graphics.js";
import keyUrl from "../assets/key.bin?url";
import handUrl from "../assets/hand.bin?url";
import animationUrl from "../assets/animation.bin?url";
import atlasUrl from "../assets/atlas.webp";
import { createReel } from "./reel.js";

const { sin, cos, PI } = Math;

// Keep animation, observers and global input handlers scoped to the lifetime of the home route.
export function mountPortfolio(setHash) {
  const controller = new AbortController();
  const { signal } = controller;
  const listen = (target, type, handler, options) =>
    target.addEventListener(type, handler, { ...options, signal });
  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)];
  const head = $("header"),
    menu = $(".menu"),
    hero = $(".hero"),
    key = $(".key");
  const sections = all("nav a").map((a) => [a, $(a.hash)]);
  function onScroll() {
    head.classList.toggle("stuck", scrollY > $(".story").offsetHeight - innerHeight * 0.92);
    let current = sections
      .filter(([, s]) => s.getBoundingClientRect().top < innerHeight * 0.4)
      .at(-1);
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 6)
      current = sections.at(-1);
    sections.forEach(([a]) =>
      a === current?.[0]
        ? a.setAttribute("aria-current", "location")
        : a.removeAttribute("aria-current"),
    );
  }
  listen(window, "scroll", onScroll, { passive: true });
  onScroll();
  function openMenu(show) {
    head.classList.toggle("open", show);
    menu.setAttribute("aria-expanded", String(show));
  }
  menu.onclick = () => openMenu(!head.classList.contains("open"));
  listen(document, "click", (e) => {
    if (!menu.contains(e.target) && !e.target.closest(".lang")) openMenu(false);
  });
  listen(document, "keydown", (e) => {
    if (e.key === "Escape" && head.classList.contains("open")) {
      openMenu(false);
      menu.focus();
    }
  });
  const copies = all("[data-id]").map((n) => [n, n.textContent]);
  const labels = all("[data-label]").map((n) => [n, n.getAttribute("aria-label")]);
  function language(lang) {
    const current = sections.find(([a]) => a.hasAttribute("aria-current"))?.[1],
      align = current && Math.abs(current.getBoundingClientRect().top) < 6;
    document.documentElement.lang = lang;
    copies.forEach(([n, en]) => {
      n.textContent = lang === "id" ? n.dataset.id : en;
      n.removeAttribute("aria-label");
    });
    labels.forEach(([n, en]) => n.setAttribute("aria-label", lang === "id" ? n.dataset.label : en));
    all(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(lang === b.lang)));
    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch {
      /* Storage or clipboard access may be unavailable. */
    }
    if (align) scrollTo({ top: current.offsetTop, behavior: "instant" });
    onScroll();
  }
  all(".lang button").forEach((b) => (b.onclick = () => language(b.lang)));
  try {
    if (localStorage.getItem("portfolio_lang") === "id") language("id");
  } catch {
    /* Storage or clipboard access may be unavailable. */
  }
  const choices = all(".choices button");
  function selectProject(btn) {
    choices.forEach((b) => {
      b.setAttribute("aria-pressed", String(b === btn));
      document.getElementById(b.getAttribute("aria-controls")).hidden = b !== btn;
    });
  }

  key.onclick = () => {
    location.hash = "proyek";
    $(".choices [aria-pressed=true]").focus({ preventScroll: true });
  };
  function drawMat() {
    const c = $("#grid"),
      ctx = c.getContext("2d"),
      w = c.offsetWidth,
      h = c.offsetHeight,
      dpr = Math.min(devicePixelRatio, 2);
    c.width = w * dpr;
    c.height = h * dpr;
    ctx.scale(dpr, dpr);
    const d = Math.max(27, innerWidth / 31),
      x0 = d * 0.68,
      y0 = h - x0;
    ctx.strokeStyle = "#f4d593";
    ctx.fillStyle = ctx.strokeStyle;
    ctx.font = "500 " + Math.max(9, d * 0.235) + "px monospace";
    ctx.textAlign = "center";
    function line(x, y, X, Y, a, l) {
      ctx.globalAlpha = a;
      ctx.lineWidth = l;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(X, Y);
      ctx.stroke();
    }
    for (let i = 0; i * d < w; i++) {
      const x = x0 + i * d;
      line(x, 0, x, y0, i % 5 ? 0.25 : 0.37, i % 5 ? 0.85 : 1.2);
      for (let k = 0; k < 10; k++) {
        let px = x + (k * d) / 10;
        line(px, y0, px, y0 + d * (k === 0 ? 0.2 : k === 5 ? 0.14 : 0.07), 0.56, 0.85);
      }
      ctx.globalAlpha = 0.64;
      ctx.fillText(i * 10, x, y0 + 0.48 * d);
    }
    for (let i = 0; i * d < h; i++) {
      const y = y0 - i * d;
      line(x0, y, w, y, i % 5 ? 0.25 : 0.37, i % 5 ? 0.85 : 1.2);
      for (let k = 0; k < 10; k++) {
        let py = y - (k * d) / 10;
        line(x0, py, x0 - d * (k === 0 ? 0.2 : k === 5 ? 0.14 : 0.07), py, 0.56, 0.85);
      }
      ctx.save();
      ctx.translate(x0 - 0.32 * d, y);
      ctx.rotate(-Math.PI / 2);
      ctx.globalAlpha = 0.65;
      ctx.fillText(i * 10, 0, 0);
      ctx.restore();
    }
  }
  const gridObserver = new ResizeObserver(drawMat);
  gridObserver.observe($(".mat"));
  const copyMail = $(".copy-email");
  let copyTimer;
  copyMail.onclick = async () => {
    const mail = $(".reach a").textContent;
    let copied = false;
    try {
      await navigator.clipboard.writeText(mail);
      copied = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents($(".reach a"));
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      try {
        copied = document.execCommand("copy");
      } catch {
        /* Storage or clipboard access may be unavailable. */
      }
    }
    if (signal.aborted) return;
    clearTimeout(copyTimer);
    const id = document.documentElement.lang === "id";
    copyMail.textContent = copied
      ? id
        ? "Tersalin!"
        : "Copied!"
      : id
        ? "Tekan Ctrl+C"
        : "Press Ctrl+C";
    copyTimer = setTimeout(
      () =>
        (copyMail.textContent =
          document.documentElement.lang === "id" ? "Salin email" : "Copy email"),
      2000,
    );
  };

  const root = document.documentElement,
    story = $(".story"),
    project = $(".project-track");
  const reduced = matchMedia("(prefers-reduced-motion:reduce)");
  const scene = $(".scene"),
    photo = $(".polaroid"),
    pen = $(".pencil"),
    clip = $(".spare"),
    title = $(".hero-title"),
    intro = $(".intro"),
    first = $(".first-act");
  const pair = $(".pair"),
    ai = $(".ai-head"),
    note = $(".ai-note"),
    hint = $(".hint"),
    glow = $(".stage-glow"),
    skip = $(".skip");
  const slide = $(".slides"),
    stage = $(".key-stage"),
    scrollHint = $(".scroll"),
    bar = $(".reading i");
  const prefersSequence = matchMedia("(min-height: 530px)");
  let active = false,
    sequence = false,
    layout,
    second,
    mainRender,
    stageRender;
  let y = scrollY,
    mouseX = 0,
    mouseY = 0,
    mx = 0,
    my = 0,
    hover = 0,
    press = 0,
    isHover = 0,
    isDown = 0,
    touch = 0;
  let request = 0,
    prev = 0,
    start = 0,
    dirty = true,
    projectTop = 0,
    projectLength = 0,
    total = 1,
    oldU = -1,
    loading = false;
  let finger = [0, 0, 0, 0],
    asset,
    km,
    hm,
    tracks,
    oldProject = 0;
  const canvases = [$(".world"), $(".key-stage canvas"), $(".prop"), $(".repo-heading canvas")];
  const show = (e, a) => {
    e.style.visibility = a > 0 ? "visible" : "hidden";
    e.style.opacity = clamp(a);
  };
  let wheelTarget = null;
  const stopWheel = () => {
    wheelTarget = null;
    inertia = 0;
  };
  for (const evt of ["pointerdown", "keydown", "touchstart", "hashchange", "blur"])
    listen(window, evt, stopWheel, { passive: true });
  listen(
    window,
    "wheel",
    (e) => {
      if (
        viewer.open ||
        head.classList.contains("open") ||
        !active ||
        !e.cancelable ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
        e.deltaY === 0
      )
        return;
      const step = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      const dest = clamp((wheelTarget ?? scrollY) + step, 0, total);
      if ((dest === 0 && scrollY === 0) || (dest === total && scrollY >= total - 0.5)) return;
      e.preventDefault();
      inertia = 0;
      wheelTarget = dest;
      wake();
    },
    { passive: false },
  );
  const wake = () => {
    if (!signal.aborted && !request) request = requestAnimationFrame(loop);
  };
  function renderer(index, software = false) {
    let c = canvases[index],
      render = null;
    if (!software) {
      try {
        render = createGL(c, km, hm, asset);
      } catch (e) {
        console.warn("WebGL", e);
      }
    }
    if (render) {
      listen(
        c,
        "webglcontextlost",
        (e) => {
          e.preventDefault();
          if (index === 0) mainRender = renderer(0, true);
          else if (index === 1) stageRender = renderer(1, true);
          else if (index === 2) props = renderer(2, true);
          else repoRenderer = renderer(3, true);
          resize();
        },
        { once: true },
      );
      c.dataset.renderer = "webgl";
    } else {
      const next = c.cloneNode(false);
      c.replaceWith(next);
      canvases[index] = c = next;
      render = createSoftware(c, km, hm, asset);
      c.dataset.renderer = "software";
    }
    function resizeCanvas(w, h) {
      const isGL = c.dataset.renderer === "webgl";
      const dpr = isGL
        ? Math.min(devicePixelRatio, 2, 2600 / w, 2400 / h)
        : Math.min(2, 1440 / w, 1240 / h);
      if (c.width !== Math.round(w * dpr)) c.width = Math.round(w * dpr);
      if (c.height !== Math.round(h * dpr)) c.height = Math.round(h * dpr);
    }
    return { render, resizeCanvas };
  }
  // Local range progression is measured from the bottom of the viewport.
  const chapters = all(".chapter, .reel, .repo-index"),
    album = $(".album"),
    prints = all(".print"),
    profile = $(".profile"),
    photos = $(".photos");
  const studio = $(".studio"),
    stack = $(".stack"),
    privacy = $(".privacy"),
    inspect = $(".inspect"),
    details = all(".stack details");
  const competition = $(".competition"),
    strip = $(".strip"),
    docs = all(".strip article"),
    photoButtons = all(".strip-nav button"),
    photoProgress = $(".strip-nav i"),
    lod = $(".loupe");
  const viewer = $("#viewer"),
    legend = $("#legend"),
    label = $(".privacy output"),
    dust = $(".dust"),
    ink = dust.getContext("2d");
  const bridge = $(".bridge"),
    bridgeCtx = bridge.getContext("2d");
  const nextPhoto = [0, 0, 1, 1, 2, 2, 0, 2],
    ring = $(".lathe"),
    curve = $(".chart path");
  const cameraStart = 116 * 5 + 64 * 2,
    stackStart = cameraStart + 320 * 8,
    objectStart = stackStart + 24 * 8;
  const expo = (t) =>
    t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 2 ** (20 * t - 10) / 2 : (2 - 2 ** (-20 * t + 10)) / 2;
  let ranges = [],
    props,
    portrait = 0,
    easedX = 0,
    clipT = 0,
    flip = 0,
    manual = null,
    feature = -1,
    autoFlip = false;
  let flipAxis = 0,
    glass = false,
    lensX = 0.5,
    lensY = 0.5,
    drag = false,
    inertia = 0,
    lastFinger = 0,
    lastTime = 0,
    history = [],
    precise = 0;
  const dustList = Array.from({ length: 290 }, (_, i) => [
    sin(i * 23.72) * 0.48 + 0.51,
    cos(i * 9.73) * 0.48 + 0.5,
    1 + 4 * (0.5 + 0.5 * sin(i * 3.78)),
    i * 23.2,
  ]);
  const set = (e, name, value) => e.style.setProperty(name, value);
  const pose = (e, alpha, transform = "") => {
    e.style.opacity = clamp(alpha);
    e.style.transform = transform;
    e.style.visibility = alpha <= 0.001 ? "hidden" : "visible";
  };
  function letters(e, p) {
    if (!e.firstElementChild) {
      let t = e.textContent;
      e.setAttribute("aria-label", t);
      e.replaceChildren();
      for (const word of t.split(" ")) {
        let span = document.createElement("span");
        span.style.whiteSpace = "nowrap";
        span.setAttribute("aria-hidden", "true");
        for (const c of word) {
          let b = document.createElement("span");
          b.textContent = c;
          b.style.display = "inline-block";
          span.append(b);
        }
        e.append(span, " ");
      }
    }
    let chars = e.querySelectorAll("span span");
    chars.forEach((b, i) => {
      let f =
        1 -
        smooth(
          p,
          (i / Math.max(chars.length, 1)) * 0.5,
          0.5 + (i / Math.max(chars.length, 1)) * 0.5,
        );
      b.style.transform = "translateY(" + f * 72 + "%) rotate(" + f * 8 + "deg)";
      b.style.opacity = 1 - f;
    });
  }
  function jump(section, r) {
    stopWheel();
    scrollTo({ top: section.offsetTop + (r - 1) * layout.height, behavior: "smooth" });
  }
  function staticPrint(i) {
    portrait = i;
    prints.forEach((b, k) => {
      b.setAttribute("aria-current", String(k === i));
      b.inert = k !== i;
    });
  }
  staticPrint(0);

  all("[data-full]").forEach(
    (b) =>
      (b.onclick = () => {
        let img = document.getElementById(b.dataset.full),
          target = viewer.querySelector("img");
        target.src = img.src;
        target.alt = img.alt;
        stopWheel();
        viewer.showModal();
      }),
  );
  viewer.onclick = (e) => {
    if (e.target === viewer) viewer.close();
  };
  all(".photo-nav button").forEach(
    (b, i) =>
      (b.onclick = () => {
        let n = (portrait + (i ? 1 : 2)) % 3;
        if (active) jump(album, [5.5, 7, 8.5][n]);
        else staticPrint(n);
      }),
  );
  photoButtons.forEach((button, i) => {
    listen(button, "click", () => {
      const index = Math.round(easedX / layout.width) + (i ? 1 : -1);
      if (index < 0 || index >= docs.length) return;
      jump(competition, 1 + (index * layout.width) / layout.height);
    });
  });
  details.forEach(
    (d, i) =>
      (d.querySelector("summary").onclick = (e) => {
        if (active) {
          e.preventDefault();
          jump(studio, [1, 3.4, 5.4, 8][i]);
        }
      }),
  );
  function caption() {
    label.textContent = legend.value.trim().slice(0, 10) || "</>";
    wake();
  }
  listen(legend, "input", caption);
  caption();
  $("#flip").onclick = () => {
    manual = !(manual ?? autoFlip);
    flipAxis = Math.random() * PI * 2;
    wake();
  };
  legend.onfocus = () => {
    manual = true;
    wake();
  };
  lod.onpointermove = (e) => {
    if (e.pointerType === "touch" && !e.isPrimary) return;
    const b = lod.getBoundingClientRect();
    glass = true;
    lensX = clamp((e.clientX - b.left) / b.width);
    lensY = clamp((e.clientY - b.top) / b.height);
    wake();
    if (!active) {
      set(lod, "--lx", 100 * lensX + "%");
      set(lod, "--ly", 100 * lensY + "%");
    }
  };
  lod.onpointerleave = () => {
    glass = false;
    wake();
  };
  listen(
    window,
    "touchstart",
    (e) => {
      drag = false;
      history = [];
      inertia = 0;
      if (
        !active ||
        viewer.open ||
        e.touches.length !== 1 ||
        head.classList.contains("open") ||
        e.target.closest("input,dialog")
      )
        return;
      drag = true;
      lastTime = e.timeStamp;
      lastFinger = e.touches[0].clientY;
      precise = scrollY;
    },
    { passive: true },
  );
  listen(
    window,
    "touchmove",
    (e) => {
      if (!drag || e.touches.length !== 1 || !e.cancelable) {
        drag = false;
        return;
      }
      const finger = e.touches[0].clientY,
        delta = lastFinger - finger,
        dt = Math.max(0.004, (e.timeStamp - lastTime) / 1000);
      e.preventDefault();
      lastFinger = finger;
      lastTime = e.timeStamp;
      history.push([lastTime, dt, delta]);
      history = history.filter((x) => lastTime - x[0] <= 100);
      precise = clamp(precise + delta, 0, total);
      scrollTo({ top: precise, behavior: "instant" });
      wake();
    },
    { passive: false },
  );
  listen(window, "touchcancel", () => {
    drag = false;
    inertia = 0;
  });
  listen(
    window,
    "touchend",
    (e) => {
      if (!drag) return;
      drag = false;
      let sum = 0,
        weight = 0;
      for (const [t, d, px] of history) {
        const m = history.length === 1 ? 1 : (t - history[0][0]) / 100;
        sum += px * m;
        weight += d * m;
      }
      inertia = weight > 0 && e.timeStamp - lastTime < 100 ? sum / weight : 0;
      wake();
    },
    { passive: true },
  );
  const reel = $(".reel"),
    reelStage = $(".reel-stage"),
    reelCanvas = $(".reel-stage canvas"),
    reelLink = $(".reel-stage a"),
    reelTitle = $("#gallery-title"),
    reelCount = $(".reel-controls b"),
    reelButtons = all(".reel-controls button"),
    demos = all(".demo-grid article"),
    previews = all(".demo-grid img"),
    repoIndex = $(".repo-index"),
    repoTitle = $(".repo-heading h3"),
    repoRows = all(".repo-list > a");
  let deck,
    reelSize,
    repoSize,
    repoRenderer,
    swipeStart,
    selected = -1,
    deckLength = 1,
    repoTops = [];
  function selectDemo(index) {
    selected = index;
    demos.forEach((item, i) => {
      item.inert = index !== i;
      if (item.inert) item.removeAttribute("style");
    });
    reelCount.textContent = String(index + 1).padStart(2, "0");
    reelButtons[0].setAttribute("aria-disabled", String(index === 0));
    reelButtons[1].setAttribute("aria-disabled", String(index === demos.length - 1));
    reelLink.href = demos[index].querySelector("a").href;
    reelLink.style.backgroundImage = `url("${previews[index].src}")`;
  }
  function stepDemo(delta) {
    const index = selected + delta;
    if (!active || index < 0 || index >= demos.length) return;
    stopWheel();
    scrollTo({
      top: reel.offsetTop + (deckLength * index) / (demos.length - 1),
      behavior: "smooth",
    });
  }
  reelButtons.forEach((button, i) => listen(button, "click", () => stepDemo(i ? 1 : -1)));
  listen(reel, "keydown", (e) => {
    if (!active || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    stepDemo(e.key === "ArrowRight" ? 1 : -1);
  });
  listen(
    reelStage,
    "touchstart",
    (e) => {
      swipeStart = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true },
  );
  listen(
    reelStage,
    "touchend",
    (e) => {
      if (!swipeStart) return;
      const dx = e.changedTouches[0].clientX - swipeStart.clientX;
      const dy = e.changedTouches[0].clientY - swipeStart.clientY;
      swipeStart = null;
      if (Math.abs(dx) < Math.max(38, Math.abs(dy) * 1.5)) return;
      if (e.cancelable) e.preventDefault();
      drag = false;
      stepDemo(dx < 0 ? 1 : -1);
    },
    { passive: false },
  );
  listen(reelCanvas, "webglcontextlost", (e) => {
    e.preventDefault();
    deck = null;
    reelStage.classList.remove("rendered");
  });
  listen(reelCanvas, "webglcontextrestored", () => {
    deck = undefined;
    wake();
  });

  let titleProgress = -1,
    repoProgress = -1;
  function reelPose(r, now, top) {
    if (deck === undefined) {
      previews.forEach((img) => (img.loading = "eager"));
      try {
        deck = createReel(reelCanvas, previews);
        deck?.resize(...reelSize);
      } catch (error) {
        console.warn("Gallery WebGL", error);
        deck = null;
      }
    }
    const progress = clamp((y - top) / deckLength),
      raw = progress * (demos.length - 1),
      base = Math.floor(raw),
      position = base + smooth(raw - base, 0.14, 0.86),
      index = Math.round(position),
      entering = smooth(r, 0.18, 1),
      leaving = smooth(y - top - deckLength, 0, layout.height * 0.9),
      reveal = entering * (1 - leaving);
    if (selected !== index) selectDemo(index);
    if (deck) {
      const drawn = deck.render(position, reveal, now / 1000, mx, my);
      reelStage.classList.toggle("rendered", drawn);
      if (!document.hidden && reveal > 0) wake();
    } else {
      reelLink.style.transform = `perspective(900px) rotateY(${mx * 8}deg) rotateX(${-my * 6}deg) rotate(${(position - index) * 18}deg) scale(${reveal})`;
    }
    if (entering !== titleProgress || dirty || !reelTitle.firstElementChild) {
      letters(reelTitle, entering);
      titleProgress = entering;
    }
    const slide = position - index;
    pose(
      demos[index],
      reveal * (1 - 0.68 * smooth(Math.abs(slide), 0.06, 0.5)),
      `translate3d(${-slide * 19}%,${(1 - reveal) * 45}%,0)`,
    );
  }

  function repoPose(r, now) {
    if (!repoRenderer) {
      repoRenderer = renderer(3);
      repoRenderer.resizeCanvas(repoSize.width, repoSize.height);
    }
    const { width, height } = repoSize,
      t = now / 1000;
    const entry = smooth(r, 0.05, 0.76);
    if (entry !== repoProgress || dirty || !repoTitle.firstElementChild) {
      letters(repoTitle, entry);
      repoProgress = entry;
    }
    if (dirty || y !== oldU * layout.height) {
      repoRows.forEach((row, i) => {
        const p = smooth(y + layout.height - repoTops[i], 0, layout.height * 0.26);
        // Offscreen links must remain in the tab order as the index unfolds.
        row.style.opacity = p;
        row.style.transform = `perspective(900px) translateY(${(1 - p) * 46}px) rotateX(${(1 - p) * -55}deg)`;
      });
    }
    repoRenderer.render(
      {
        key: {
          rot: chain(
            X(-0.78 + my * 0.22),
            Y(mx * 0.3 + (1 - entry) * PI + sin(t) * 0.23),
            Z(-0.3 + r * 0.56),
          ),
          scale: 0.04,
          offset: [0, 0, -0.54],
        },
        ox: width * 0.5,
        oy: height * (0.5 + 0.04 * sin(t * 1.7)),
        focus: Math.min(width, height) * 3.5 * entry,
        light: 0.25,
        time: t,
        handFrame: 0,
      },
      repoSize,
      mx,
      my,
    );
    if (!document.hidden && canvases[3].dataset.renderer === "webgl" && r > 0 && r < 1.5) wake();
  }
  function measure() {
    if (!active) {
      selected = -1;
      chapters.forEach((s) =>
        s.querySelectorAll("[style]").forEach((e) => e.removeAttribute("style")),
      );
      chapters.forEach((s) => s.querySelectorAll("[inert]").forEach((e) => (e.inert = false)));
      stack.inert = privacy.inert = inspect.inert = false;
      feature = -1;
      staticPrint(portrait);
      return;
    }
    let { width: w, height: h } = layout;
    set(competition, "--pages", 1.3 + ((docs.length - 1) * w) / h);
    if (selected < 0) selectDemo(0);
    deckLength = Math.max(1, reel.offsetHeight - h);
    const rw = reelStage.clientWidth,
      rh = reelStage.clientHeight;
    const size = Math.min(rw * (w <= 900 ? 0.81 : 0.56), rh * 1.28);
    reelSize = [rw, rh, size];
    reelLink.style.width = `${size}px`;
    deck?.resize(...reelSize);
    repoSize = { width: canvases[3].clientWidth, height: canvases[3].clientHeight };
    repoRenderer?.resizeCanvas(repoSize.width, repoSize.height);
    repoTops = repoRows.map((row) => repoIndex.offsetTop + row.offsetTop);
    ranges = chapters.map((s) => ({ s, top: s.offsetTop, height: s.offsetHeight, was: false }));
    if (!props) props = renderer(2);
    props.resizeCanvas(w, h);
    bridge.width = canvases[2].width;
    bridge.height = canvases[2].height;
    dust.width = w;
    dust.height = h;
  }
  function albumPose(r, small) {
    const appear = smooth(r, 0.45, 1),
      fold = smooth(r, 1.35, 2.4),
      spread = smooth(r, 2.2, 3.5),
      out = smooth(r, 10, 10.75);
    const zoom = smooth(r, 10.75, 11.75),
      close = smooth(r, 11.75, 13.25);
    const f = clamp((r - 5.5) / 0.75, 0, 7),
      n = Math.floor(f),
      phase = 0.5 - 0.5 * cos(PI * fit(f - n, 0.1, 0.9));
    const index = n + phase,
      now = Math.round(index);
    portrait = nextPhoto[now];
    letters(profile.querySelector("h2"), appear);
    pose(profile, (1 - smooth(r, 4, 5.25)) * appear, "translate3d(" + -spread * 4 + "%,0,0)");
    profile.querySelectorAll("p,a").forEach((e, k) => {
      let v = 0.82 * appear + 0.18 * smooth(r, 1.25 + 0.21 * k, 1.95 + 0.21 * k);
      pose(e, v, "translateY(" + (1 - v) * 120 + "%)");
    });
    const center = smooth(r, 4, 5.24),
      w = layout.width,
      h = layout.height;
    const dx = (w / 2 - photos.offsetLeft - photos.offsetWidth / 2) * center;
    const dy = (h * 0.51 - photos.offsetTop - photos.offsetHeight / 2) * center;
    const scale = 1 + center * (small ? 0.19 : 0.085) + zoom * 0.18 + close * 2.25;
    pose(
      photos,
      appear * (1 - smooth(r, 10, 11.45)),
      "translate3d(" + dx + "px," + dy + "px,0) scale(" + scale + ")",
    );
    pose($(".photo-nav"), 1 - out);
    prints.forEach((b, i) => {
      let activeCard = portrait === i,
        prev = nextPhoto[n],
        next = nextPhoto[Math.min(n + 1, 7)];
      let start = fold * (1 - center),
        alpha = i === 0 ? 1 : start;
      let x = 0,
        z = 0,
        tilt = 2.4;
      if (i > 0) {
        x = (i === 2 ? 1 : -1) * start * 14;
        tilt = x * 0.8;
        z = -i * 16;
      }
      if (center > 0.98) {
        alpha = i === next ? 1 : 0;
        if (i === prev && prev !== next) {
          alpha = 1 - smooth(phase, 0.42, 1);
          x = -phase * 85;
          tilt = -phase * 17;
          z = phase * 100;
        }
        if (i === next && prev !== next) {
          x = 22 * (1 - phase);
          z = -170 * (1 - phase);
          tilt = 7 * (1 - phase);
        }
      }
      b.style.zIndex = i === prev ? 3 : 1;
      b.inert = !activeCard;
      b.setAttribute("aria-current", String(activeCard));
      let focus = (0.5 - 0.5 * cos(index * PI)) * center;
      let scale = 1 + 0.14 * (1 - appear) + 0.21 * focus + 0.07 * spread + zoom * 0.18;
      b.firstElementChild.style.transform = "scale(" + scale + ") translateY(" + -focus * 3 + "%)";
      pose(
        b,
        alpha,
        "translate3d(" +
          x +
          "%,0," +
          z +
          "px) rotate(" +
          (tilt + mx * 1.4 + close * 23) +
          "deg) rotateY(" +
          -x * 0.45 +
          "deg)",
      );
    });
    set(
      album,
      "background",
      "rgb(" + mix(244, 53, out) + " " + mix(227, 39, out) + " " + mix(206, 32, out) + ")",
    );
    show(album.querySelector(".line"), 1 - smooth(r, 4.25, 5.25));
    // The film ends on the opening frames of the desk camera.
    show(bridge, out);
    if (out > 0) {
      const t = fit(r, 10, 10.75) + fit(r, 10.75, 11.75) + fit(r, 11.75, 13.25);
      const frame = 44 * fit(t, 1.5, 3);
      const [a, b, c, d, lens, cx, cy, cz] = sample(tracks, frame, 8, cameraStart);
      const [qx, qy, qz, qw, x, y, z] = sample(tracks, frame, 7, objectStart);
      const k = fit(t, 1.5, 3),
        lift = smooth(t, 0, 1.6);
      const rot = chain(
        quat(-a, -b, -c, d),
        quat(qx, qy, qz, qw),
        X(-0.61 + my * 0.18),
        Y(mx * 0.22),
        Z(-0.29 + PI * 2 * (1 - lift)),
      );
      const key = { rot, scale: 0.04, offset: [x, y, z - 0.54] };
      const size =
        Math.min(w * (small ? 0.51 : 0.31), h * (small ? 0.31 : 0.52)) *
        clamp(((lens / 44) * 0.95) / Math.hypot(cx, cy, cz), 0.8, 1.23);
      const P = {
        key,
        ox: w * mix(0.5, small ? 0.5 : 0.73, k),
        oy: h * mix(0.52, small ? 0.33 : 0.52, k),
        focus: size * 5.45 * (0.15 + 0.85 * lift),
        light: 1 - k,
        time: 0,
        handFrame: 0,
      };
      props.render(P, layout, mx, my);
      bridgeCtx.clearRect(0, 0, bridge.width, bridge.height);
      bridgeCtx.drawImage(canvases[2], 0, 0);
      bridge.style.clipPath = "circle(" + out * 78 + "% at 50% 50%)";
    }
  }
  function deskPose(r, small, dt, now) {
    let { width: w, height: h } = layout;
    // Feature, encryption and grip share the same table animation timeline.
    let t = 3 + fit(r, 0, 1.45) + fit(r, 1.55, 3.45) + fit(r, 3.55, 5);
    t += fit(r, 9.5, 10.5) + fit(r, 10.5, 11.5) + fit(r, 13.5, 15) + fit(r, 16.5, 17.5);
    let frame = t < 5 ? 44 + 45 * fit(t, 3, 4) : 89 + 120 * fit(t, 5, 5.5);
    if (t >= 6.5) frame = 239 + 30 * fit(t, 7.5, 8) + 50 * fit(t, 8, 8.5);
    const [a, b, c, d, lens, cx, cy, cz] = sample(tracks, frame, 8, cameraStart);
    const [ax, ay, az, aw, px, py, pz] = sample(tracks, frame, 7, objectStart);
    let stackIn = smooth(r, 0.15, 0.95) * (1 - smooth(r, 9.6, 10.45)),
      field = smooth(r, 10.06, 11.13) * (1 - smooth(r, 12.5, 13.5));
    const inspectIn = smooth(r, 13.6, 14.9),
      end = smooth(r, 16.5, 17.5);
    let which = r < 2.45 ? 0 : r < 4.45 ? 1 : r < 6.5 ? 2 : 3;
    if (which !== feature) {
      feature = which;
      details.forEach((item, i) => (item.open = i === which));
      $(".stack .line span").textContent = "0" + (which + 1) + " / 04";
    }
    stack.inert = stackIn < 0.1;
    privacy.inert = field < 0.1;
    inspect.inert = inspectIn < 0.1;
    pose(stack, stackIn);
    pose(privacy, field);
    pose(inspect, inspectIn * (1 - end * 0.6));
    if (stackIn > 0) {
      details.forEach((e, i) => {
        const v = smooth(r, 0.15 + i * 0.12, 0.8 + i * 0.12);
        const delta = r - [0, 2.45, 4.45, 6.5][i];
        const power = smooth(delta, 0, 0.66);
        pose(e, v, "translateX(" + (v - 1) * 32 + "%)");
        e.querySelector("summary").style.color = i === which ? "#ffb783" : "";
        if (i === which) {
          letters(e.querySelector("summary"), i === 0 ? stackIn : power);
          pose(e.querySelector("p"), power, "translateY(" + (1 - power) * 24 + "px)");
        } else if (e.querySelector("summary span")) letters(e.querySelector("summary"), 1);
      });
    }
    let therm = fit(t, 4.5, 4.6) * (1 - fit(t, 5.4, 5.5)),
      graph = fit(r, 4.5, 5.125) + fit(r, 5.875, 7) + fit(r, 7, 8.5) + fit(r, 8.5, 10.5);
    pose($(".chart"), smooth(graph, 0.7, 1.75), "translateY(" + (1 - fit(graph, 1, 2)) * 20 + "%)");
    curve.style.strokeDasharray = "1";
    curve.style.strokeDashoffset = 1 - fit(graph, 1, 3.8);
    const grip = smooth(r, 13.2, 14.9),
      over = smooth(r, 9.5, 10.4),
      compact = smooth(r, 4.4, 6.9) * (1 - over);
    const turn = r * 0.31 + graph * 0.55;
    pose(
      ring,
      stackIn * (0.38 + 0.62 * therm),
      "translateY(" +
        -compact * (small ? 31 : 20) +
        "%) rotate(" +
        turn +
        "rad) scale(" +
        (1 - 0.33 * compact) +
        ")",
    );
    pose($(".meter"), 1 - grip);
    pose($(".prop-shadow"), 0.88 * (1 - grip) * (1 - compact));
    if (field > 0) {
      letters(privacy.querySelector("h2"), smooth(r, 10.4, 11.22));
      const left = 100 * (1 - smooth(r, 10.68, 11.45));
      legend.style.clipPath = "inset(0 " + left + "% 0 0)";
    }
    if (r < 10.25 || r > 13.75) manual = null;
    autoFlip = r > 11.77 && r < 13.25;
    let target = (manual ?? autoFlip) ? 1 : 0;
    if (flip !== target) {
      flip +=
        Math.sign(target - flip) *
        Math.min(Math.abs(target - flip), dt * 1.25 * (1 + 3 * fit(t, 8.1, 8.5)));
      wake();
    }
    const [spin, up] = sample(tracks, 31 + 32 * flip, 2, 116 * 5);
    show(label, smooth(flip, 0.82, 1) * field);
    let dist = Math.hypot(cx, cy, cz),
      cam = quat(-a, -b, -c, d);
    const roll = chain(Z(flipAxis), X(spin - PI * 3), Z(-flipAxis));
    const rot = chain(
      cam,
      quat(ax, ay, az, aw),
      X(-0.61 + my * 0.18 - 0.38 * fit(t, 5, 5.6) + 0.75 * fit(t, 7, 8)),
      Y(mx * 0.22),
      Z(-0.29 + sin(turn) * 0.25),
      roll,
    );
    const size =
      Math.min(w * (small ? 0.51 : 0.31), h * (small ? 0.31 : 0.52)) *
      (1 - 0.4 * compact) *
      clamp(((lens / 44) * 0.95) / dist, 0.8, 1.23);
    const ox = w * (small ? 0.5 : 0.73),
      oy = h * ((small ? 0.33 : 0.52) - compact * (small ? 0.105 : 0.14) - up * 0.93);
    const key = { rot, scale: 0.04, offset: [px, py, -0.54 + pz] };
    const P = {
      key,
      ox,
      oy,
      focus: size * 5.45 * (1 + grip * 3.6),
      light: therm * 0.8 + 0.14 * compact,
      time: now / 1000,
      handFrame: 0,
    };
    show(canvases[2], (1 - grip) * smooth(r, 0, 0.85));
    if (grip < 1) props.render(P, layout, mx, my);
    if (inspectIn > 0) {
      set(lod, "--lx", 100 * (glass ? lensX : 0.22 + 0.6 * smooth(r, 14.4, 16.75)) + "%");
      set(lod, "--ly", 100 * (glass ? lensY : 0.55 + 0.13 * sin(r * 2.2)) + "%");
      lod.style.transform = "scale(" + (1 + end * 2.35) + ")";
      lod.style.clipPath =
        "inset(" + (1 - inspectIn) * 46 + "% round " + (1 - inspectIn) * 40 + "%)";
    }
  }
  function records(s, r) {
    const career = s.id === "pengalaman",
      title = s.querySelector("h2"),
      rows = s.querySelectorAll("article");
    let v = career ? smooth(r, 1.8, 2.5) : fit(r, 0.25, 0.75);
    if (career) {
      const bloom = smooth(r, 0.25, 2.5),
        dark = smooth(r, 3, 3.5);
      let loom = $(".loom");
      loom.firstElementChild.style.transform =
        "scale(" + (1 + 17 * bloom) + ") rotate(" + bloom * 100 + "deg)";
      loom.style.color =
        "rgb(" + mix(255, 222, dark) + " " + mix(237, 230, dark) + " " + mix(215, 189, dark) + ")";
      loom.style.background =
        "rgb(" + mix(43, 255, v) + " " + mix(28, 237, v) + " " + mix(21, 215, v) + ")";
      loom.firstElementChild.style.opacity = 0.15 + 0.85 * v;
      pose($(".record"), v, "translateY(" + (1 - v) * 20 + "%)");
    }
    if (career) {
      const line = s.querySelector(".path-title"),
        intro = smooth(r, 0.1, 0.98) * (1 - v);
      const shift = smooth(r, 0.25, 2.5);
      pose(line, intro, "translate(-50%,-50%) scale(" + (0.72 + shift * 0.44) + ")");
      line.style.letterSpacing = 0.15 - shift * 0.18 + "em";
      letters(line, intro);
      title.style.translate =
        layout.width <= 900 ? "0 " + -50 * (1 - v) + "%" : -20 * (1 - v) + "% 0";
    }
    letters(title, v);
    rows.forEach((el, i) => {
      let start = career ? 2.1 + 0.42 * i : 0.46 + i * 0.23;
      let a = smooth(r, start, start + 0.64);
      if (career) letters(el.querySelector("h3"), a);
      el.style.clipPath = "inset(0 " + 100 * (1 - a) + "% 0 0)";
      pose(el, a, "translateY(" + (1 - a) * 50 + "%)");
      const selected = career ? Math.max(0, 1 - Math.abs(r - 2.55 - i * 0.82)) : 0;
      el.querySelector("h3").style.color =
        selected > 0.15 ? "rgb(" + mix(24, 183, selected) + " 49 16)" : "";
    });
  }
  function socialPose(r, small, dt, initial) {
    let { width: w, height: h } = layout;
    const offset = clamp((r - 1) * h, 0, w * (docs.length - 1));
    if (initial) clipT = r >= 1 ? 1 : 0;
    if (r < 0.01) clipT = 0;
    if (r > 0.4 && clipT < 1) {
      clipT = clamp(clipT + dt * 1.5);
      wake();
    }
    easedX = initial ? offset : mix(easedX, offset, 1 - Math.exp(-10 * dt));
    if (Math.abs(easedX - offset) > 0.2) wake();
    const f = easedX / w;
    const current = Math.round(f);
    photoButtons[0].setAttribute("aria-disabled", String(current === 0));
    photoButtons[1].setAttribute("aria-disabled", String(current === docs.length - 1));
    set(photoProgress, "--progress", (100 * (1 + f)) / docs.length + "%");
    strip.style.transform = "translate3d(" + -offset * Number(!small) + "px,0,0)";
    docs.forEach((el, i) => {
      el.inert = i !== current;
      const distance = i - f;
      const alpha = small ? 1 - smooth(-distance, 0.25, 1) : 1;
      const shift = small ? distance * (distance < 0 ? 40 : 100) : 0;
      pose(el, alpha, `translate3d(${shift}%,0,0)`);
      const b = el.querySelector("button");
      b.style.clipPath = "inset(0 " + (small ? 0 : (1 - expo(clipT)) * 100) + "% 0 0)";
      el.firstElementChild.style.transform = "translateX(" + (i - f) * 18 + "%)";
      b.style.translate = (i - f) * -12 + "% 0";
    });
  }
  function ending(s, r, now) {
    if (s.id === "resume") {
      let a = smooth(r, 0.2, 1.1),
        b = smooth(r, 1.6, 2.5);
      let paper = s.querySelector(".sheet");
      pose(
        paper,
        a,
        "perspective(1250px) translateY(" +
          ((1 - a) * 45 - b * 12) +
          "%) rotateX(" +
          ((1 - a) * -52 + b * 15) +
          "deg) rotate(" +
          ((1 - a) * 17 - 3 - b * 5) +
          "deg)",
      );
      paper.style.filter = "blur(" + ((1 - a) * 14 + b * 6) + "px)";
      return;
    }
    const t = now * 0.001,
      v = smooth(r, 0.03, 1),
      W = dust.width,
      H = dust.height;
    ink.clearRect(0, 0, W, H);
    for (const [x, y, z, k] of dustList) {
      let X = (x + sin(t * 0.14 + k) * 0.045 - mx * z * 0.025) * W,
        Y = (((y + 1 - ((t * 0.012 * z) % 1)) % 1) + 0.55 * (1 - v) - my * z * 0.02) * H;
      let dx = X - W * (0.5 + 0.5 * mx),
        dy = Y - H * (0.5 + 0.5 * my),
        pull = Math.exp(-(dx * dx + dy * dy) / 25000);
      X += dx * pull;
      Y += dy * pull;
      ink.fillStyle =
        "rgba(255," + (126 + z * 13) + ",80," + (0.04 + z * 0.045 + pull * 0.36) + ")";
      ink.beginPath();
      ink.ellipse(X, Y, z * 1.17, z * 0.55, k + t * 0.37, 0, PI * 2);
      ink.fill();
    }
    letters(s.querySelector("h2"), smooth(r, 0.38, 1.18));
    [".reach", ".social", ".line:last-child"].forEach((sel, i) => {
      let b = smooth(r, 0.65 + i * 0.22, 1.16 + i * 0.22);
      pose(s.querySelector(sel), b, "translateY(" + (1 - b) * 85 + "%)");
    });
    if (r > 0 && r < 2.1 && !document.hidden) wake();
  }
  function journey(now, dt) {
    const small = layout.width <= 900;
    for (const range of ranges) {
      let { s, top, height } = range,
        r = 1 + (y - top) / layout.height;
      if (r < -0.05 || y > top + height + 0.05 * layout.height) {
        range.was = false;
        continue;
      }
      if (s === album) albumPose(r, small);
      else if (s === studio) deskPose(r, small, dt, now);
      else if (s === competition) socialPose(r, small, dt, !range.was || dirty);
      else if (s === reel) reelPose(r, now, top);
      else if (s === repoIndex) repoPose(r, now);
      else if (s.id === "pengalaman" || s.id === "prestasi") records(s, r);
      else ending(s, r, now);
      range.was = true;
    }
  }
  function resize() {
    sequence = active && prefersSequence.matches;
    root.classList.toggle("sequence", sequence);
    const w = hero.clientWidth,
      h = hero.clientHeight;
    layout = { width: w, height: h, kx: key.offsetLeft, ky: key.offsetTop, kw: key.offsetWidth };
    if (active) mainRender.resizeCanvas(w, h);
    if (sequence) {
      if (!stageRender) stageRender = renderer(1);
      second = { width: stage.clientWidth, height: stage.clientHeight };
      stageRender.resizeCanvas(second.width, second.height);
    }
    measure();
    projectTop = project.offsetTop;
    projectLength = Math.max(1, project.offsetHeight - h);
    total = Math.max(1, root.scrollHeight - innerHeight);
    y = scrollY;
    dirty = true;
    wake();
  }
  function introAnimation(u, P, enter) {
    const fade = smooth(u, 0, 0.56),
      exit = smooth(u, 0.12, 0.95);
    first.inert = u > 0.52;
    scene.style.opacity = 1 - exit;
    scene.style.transform =
      "rotate(" +
      (P.roll * 38 + my * 0.3) +
      "deg) scale(" +
      (1.026 + exit * 0.41 + (1 - enter) * 0.08) +
      ") translate(" +
      -mx * 0.38 +
      "%," +
      -my * 0.38 +
      "%)";
    first.style.setProperty("--shadow", 1 - fade);
    first.style.setProperty("--stretch", 1 + 0.45 * fade);
    const props = 1 - enter + fade;
    pen.style.translate = props * 190 + mx * 4 + "px " + (props * 250 + my * 6) + "px";
    pen.style.rotate = props * 28 + "deg";
    clip.style.translate = -props * 210 - mx * 7 + "px " + (props * 100 + my * 8) + "px";
    clip.style.rotate = -props * 110 + "deg";
    photo.style.translate = -props * 120 - mx * 3 + "% " + (props * 66 + my * 1.8) + "%";
    photo.style.rotate = -props * 19 + "deg";
    photo.style.opacity = enter * (1 - fade);
    title.style.translate = "0 " + (-1 + enter - fade) * 58 + "%";
    title.style.opacity = enter * (1 - fade);
    title.style.filter = "blur(" + fade * 8 + "px)";
    intro.style.translate = (1 - enter + fade) * 24 + "% 0";
    intro.style.opacity = enter * (1 - fade);
    intro.style.filter = "blur(" + fade * 9 + "px)";
    scrollHint.style.opacity = enter * (1 - smooth(u, 0, 0.22));
    const a = smooth(u, 0.5, 1.25),
      b = smooth(u, 2.75, 3.5);
    const d = Math.pow(1 - fit(u, 0.5, 2), 3) - Math.pow(fit(u, 2, 3.5), 3);
    show(pair, a * (1 - b));
    pair.firstElementChild.style.translate = "0 " + -d * 55 + "%";
    pair.lastElementChild.style.translate = "0 " + d * 55 + "%";
    const showAI = smooth(u, 3.5, 4.95) * (1 - smooth(u, 7.45, 8.05));
    show(ai, showAI);
    ai.style.translate = "0 " + (showAI - 1) * 52 + "%";
    ai.style.filter = "blur(" + (1 - showAI) * 10 + "px)";
    ai.lastElementChild.style.transform =
      "rotate(" + (showAI * 135 + P.light * 90) + "deg) scale(" + showAI + ")";
    const noteAlpha = smooth(u, 4.5, 5.5) * (1 - smooth(u, 7.45, 8.05));
    show(note, noteAlpha);
    note.style.translate = "0 " + (1 - noteAlpha) * 45 + "%";
    show(hint, P.light);
    show(glow, P.light);
    show(skip, smooth(u, 0.42, 0.82) * (1 - smooth(u, 7.55, 8)));
    head.classList.toggle("in-story", u > 0.45 && u < 8.1);
  }
  function gallery(q) {
    const t = clamp(q * 2.66 - 0.33, 0, 2),
      which = Math.round(clamp(t, 0, 2));
    if (which !== oldProject || dirty) {
      selectProject(choices[which]);
      oldProject = which;
    }
    const phase = clamp((t - which) * 2, -1, 1),
      swap = Math.sign(phase) * smooth(Math.abs(phase), 0.35, 1);
    slide.style.transform =
      "translate3d(0," +
      -3 * swap +
      "%, " +
      -138 * Math.abs(swap) +
      "px) rotateX(" +
      swap * 13 +
      "deg) rotateY(" +
      -swap * 7 +
      "deg)";
    slide.style.opacity = 1 - 0.26 * Math.abs(swap);
    const ratio = fit(q, 0, 0.34);
    let frame = ratio * 23;
    const [a, b, c, d, lens, cx, cy, cz] = sample(tracks, frame, 8, stackStart);
    if (second.width < 1 || second.height < 1) return;
    const camera = quat(-a, -b, -c, d);
    const angle = -3 * PI * fit(q, -0.235, 0.03),
      axis = sin(angle) / Math.sqrt(3);
    const rotation = quat(axis, axis, axis, cos(angle));
    const tilt = (PI / 2) * (1 - ratio);
    const rot = chain(
      camera,
      rotation,
      X(tilt - 0.85 + my * 0.17),
      Y(mx * 0.25),
      Z(-0.21 + swap * 0.44),
    );
    const size = (0.042 * (lens / 50) * 0.45) / Math.hypot(cx, cy, cz);
    const instances = [];
    for (let i = 0; i < 3; i++) {
      const amount = i === 0 ? 1 : smooth(t, i - 0.48, i);
      if (amount <= 0.001) continue;
      instances.push({
        rot,
        scale: size * amount,
        offset: [i * 0.035, -0.03 * i + 0.015 * t, -0.56 + 0.04 * i],
      });
    }
    const P = {
      instances,
      ox: second.width * 0.47 - 0.035 * second.width * t,
      oy: second.height * 0.52,
      focus: second.height * 2.55,
      light: 0.17,
      handFrame: 0,
    };
    stage.style.setProperty("--stretch", 1 + 0.2 * t);
    stageRender.render(P, second, mx, my);
  }
  function loop(now) {
    request = 0;
    const dt = prev && now - prev < 180 ? clamp((now - prev) / 1000, 0.001, 0.077) : 0.017;
    prev = now;
    const inertial = Math.abs(inertia) > 0.8;
    if (inertial && active) {
      inertia -= mix(2.1, 1.9, clamp(Math.abs(inertia / layout.height / 5))) * inertia * dt;
      precise = clamp(precise + inertia * dt, 0, total);
      if (precise === 0 || precise === total) inertia = 0;
      scrollTo({ top: precise, behavior: "instant" });
      wake();
    }
    const wheeling = wheelTarget !== null;
    if (wheeling) {
      const remain = wheelTarget - scrollY;
      const amount = 1 - Math.exp(-12 * dt);
      const dest = Math.abs(remain) < 1 / amount ? wheelTarget : scrollY + amount * remain;
      scrollTo({ top: dest, behavior: "instant" });
      if (Math.abs(scrollY - wheelTarget) < 0.95) wheelTarget = null;
      else wake();
    }
    const aim = scrollY;
    bar.style.transform = "scaleY(" + clamp(aim / total) + ")";
    if (!active) return;
    const chase = 1 - Math.exp(-12 * dt),
      delta = aim - y;
    y =
      wheeling ||
      inertial ||
      drag ||
      Math.abs(delta) > layout.height * 1.4 ||
      Math.abs(delta) < 0.18 ||
      dirty
        ? aim
        : mix(y, aim, chase);
    mx = mix(mx, mouseX, chase);
    my = mix(my, mouseY, chase);
    hover = mix(hover, isHover, chase);
    press = mix(press, isDown, chase);
    const u = Math.max(0, y / layout.height),
      q = (y - projectTop) / projectLength;
    const enter = smooth((now - start) / 1000, 0, 0.99);
    const played = dirty || Math.abs(oldU - u) > 1e-6;
    if (u < 9.08) {
      const P = stagePose(
        tracks,
        u,
        layout,
        mx,
        my,
        hover * (1 - smooth(u, 0, 0.48)),
        press,
        enter,
      );
      if (layout.width <= 900) P.oy += smooth(P.frame, 70, 98) * layout.height * 0.103;
      if (P.light > 0) {
        P.time = now / 1000;
        glow.style.setProperty("--light", 50 + Math.sin(now * 0.0013) * 7 + mx * 9 + "%");
      }
      if (P.handFrame > 0) {
        for (let i = 0; i < 4; i++) {
          const influence =
            clamp(1 - Math.abs(mx * 1.9 + 0.34 - i * 0.21) * 2.75) * smooth(my, 0.01, 0.45);
          finger[i] = mix(finger[i], P.light * influence, chase);
        }
        hm.pose(P.handFrame, finger);
      }
      if (
        played ||
        enter < 1 ||
        now - start < 1200 ||
        Math.abs(mx - mouseX) + Math.abs(my - mouseY) > 0.0001
      )
        introAnimation(u, P, enter);
      mainRender.render(P, layout, mx, my);
    } else if (oldU < 9.08 || dirty) {
      first.inert = true;
      head.classList.remove("in-story");
      skip.style.visibility = "hidden";
    }
    if (sequence && q > -0.45 && q < 1.45) gallery(q);
    journey(now, dt);
    oldU = u;
    dirty = false;
    const moving =
      Math.abs(y - aim) > 0.15 ||
      Math.abs(mx - mouseX) +
        Math.abs(my - mouseY) +
        Math.abs(press - isDown) +
        Math.abs(hover - isHover) >
        0.0006;
    if (u > 5.5 && u < 8.5 && !document.hidden) {
      if (canvases[0].dataset.renderer === "webgl") wake();
    }
    if (moving || now - start < 1200 || now - touch < 570) wake();
  }
  function activate() {
    if (!mainRender && !loading && !reduced.matches && prefersSequence.matches) {
      loading = true;
      loadScene().catch((error) => {
        if (!signal.aborted) {
          console.error("3D scene", error);
          mainRender = null;
          activate();
        }
      });
    }
    active = !!mainRender && !reduced.matches && prefersSequence.matches;
    root.classList.toggle("playing", active);
    if (!active) {
      stopWheel();
      first.inert = false;
      [
        first,
        scene,
        pen,
        clip,
        photo,
        title,
        intro,
        scrollHint,
        slide,
        skip,
        note,
        ai,
        pair,
        glow,
        hint,
      ].forEach((e) => e.removeAttribute("style"));
      head.classList.remove("in-story");
    }
    resize();
  }
  function pointer(e) {
    if (e.pointerType === "touch" && e.type === "pointermove" && !e.isPrimary) return;
    mouseX = clamp((e.clientX / innerWidth) * 2 - 1, -1, 1);
    mouseY = clamp((e.clientY / innerHeight) * 2 - 1, -1, 1);
    if (active) {
      touch = performance.now();
      wake();
    }
  }
  listen(window, "pointermove", pointer, { passive: true });
  listen(document.documentElement, "pointerleave", () => {
    mouseX = mouseY = 0;
    wake();
  });
  key.onpointerenter = () => {
    isHover = 1;
    wake();
  };
  key.onpointerleave = () => {
    isHover = isDown = 0;
    wake();
  };
  key.onpointerdown = () => {
    isDown = 1;
    wake();
  };
  listen(window, "pointerup", () => {
    isDown = 0;
    wake();
  });
  listen(window, "scroll", wake, { passive: true });
  choices.forEach(
    (b, i) =>
      (b.onclick = () => {
        if (!sequence) {
          selectProject(b);
          return;
        }
        scrollTo({ top: projectTop + projectLength * ((i + 0.33) / 2.66), behavior: "smooth" });
      }),
  );
  const layoutObserver = new ResizeObserver(resize);
  layoutObserver.observe(document.body);
  listen(window, "resize", activate);
  listen(reduced, "change", activate);
  all(".lang button").forEach((b) =>
    listen(b, "click", () => {
      dirty = true;
      wake();
    }),
  );
  const stops = { pengalaman: 3.8, prestasi: 2.1, kontak: 2 };
  listen(document, "click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!active || !a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const id = a.hash.slice(1);
    if (!Object.hasOwn(stops, id)) return;
    e.preventDefault();
    if (location.hash !== a.hash) setHash(id);
    jump(document.getElementById(id), stops[id]);
  });
  activate();
  return () => {
    controller.abort();
    cancelAnimationFrame(request);
    clearTimeout(copyTimer);
    layoutObserver.disconnect();
    gridObserver.disconnect();
    deck?.dispose();
    root.classList.remove("playing", "sequence");
    root.lang = "en";
  };
  async function loadScene() {
    asset = new Image();
    asset.src = atlasUrl;
    async function bytes(url) {
      const response = await fetch(url, { signal });
      if (!response.ok) throw Error("Could not load " + url + ": " + response.status);
      return response.arrayBuffer();
    }
    const [keyBuffer, handBuffer, animationBuffer] = await Promise.all([
      bytes(keyUrl),
      bytes(handUrl),
      bytes(animationUrl),
      asset.decode(),
    ]);
    if (signal.aborted) return;
    km = keyGeometry(keyBuffer);
    hm = handGeometry(handBuffer);
    tracks = new Float32Array(animationBuffer);
    mainRender = renderer(0);
    start = performance.now();
    activate();

    onScroll();
    // The browser may have followed an anchor before the sticky chapters gained their height.
    const id = location.hash.slice(1);
    const target = document.getElementById(id);
    if (active && target) {
      const offset = Object.hasOwn(stops, id) ? stops[id] - 1 : 0;
      scrollTo({ top: target.offsetTop + offset * layout.height, behavior: "instant" });
    }
  }
}
