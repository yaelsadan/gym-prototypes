(function () {
  "use strict";
  const logic = window.HomeCarouselPriority;
  const home = document.querySelector("#home");
  const label = home?.querySelector(".live-label");
  if (!logic || !home || !label) return;

  // The page is a review prototype. These schedules remain relative to local time
  // so the priority examples still work when the shared link is opened later.
  function demoSchedule(scenario, now) {
    const at = minutes => new Date(now.getTime() + minutes * 60000);
    const session = (minutes, duration) => ({ start: at(minutes), end: at(minutes + duration) });
    const tomorrow = 24 * 60;
    switch (scenario) {
      case "cafe-idle": return { gym: [session(tomorrow, 51)], cafe: [session(45, 60)], circles: [session(9 * tomorrow, 60)] };
      case "gym-idle": return { gym: [session(45, 51)], cafe: [session(tomorrow, 60)], circles: [session(9 * tomorrow, 60)] };
      case "gym-soon": return { gym: [session(8, 51)], cafe: [session(tomorrow, 60)], circles: [session(tomorrow + 120, 60)] };
      case "gym-live": return { gym: [session(-25, 51)], cafe: [session(tomorrow, 60)], circles: [session(tomorrow + 120, 60)] };
      case "gym-watch": return { gym: [session(-38, 51)], cafe: [session(tomorrow, 60)], circles: [session(tomorrow + 120, 60)] };
      case "circle-imminent": return { gym: [session(-25, 51)], cafe: [session(tomorrow, 60)], circles: [session(5, 60)] };
      case "circle-live": return { gym: [session(tomorrow, 51)], cafe: [session(tomorrow + 60, 60)], circles: [session(-5, 45)] };
      case "circle-today-gym": return { gym: [session(-25, 51)], cafe: [session(tomorrow, 60)], circles: [session(120, 60)] };
      case "circle-today-cafe": return { gym: [session(tomorrow, 51)], cafe: [session(-5, 60)], circles: [session(120, 60)] };
      case "gym-cafe-live": return { gym: [session(-25, 51)], cafe: [session(-5, 60)], circles: [session(tomorrow, 60)] };
      case "circle-upcoming": return { gym: [session(tomorrow + 120, 51)], cafe: [session(tomorrow + 180, 60)], circles: [session(tomorrow, 60)] };
      default: return { gym: [session(tomorrow, 51)], cafe: [session(-5, 60)], circles: [session(tomorrow + 120, 60)] };
    }
  }

  const params = new URLSearchParams(location.search);
  let schedule = window.HUB_MOBILE_CAROUSEL_SCHEDULE || demoSchedule(params.get("scenario"), new Date());
  const carousel = document.createElement("section");
  carousel.className = "community-carousel";
  carousel.setAttribute("aria-label", "Live and community carousel");
  carousel.innerHTML = '<div class="community-carousel__stage"><div class="community-carousel__track"></div></div><div class="community-carousel__dots" aria-hidden="true"></div>';
  label.textContent = "Live & community";
  label.insertAdjacentHTML("beforeend", '<span class="community-chevron" aria-hidden="true">›</span>');
  label.insertAdjacentElement("afterend", carousel);
  home.classList.add("carousel-ready");
  const stage = carousel.querySelector(".community-carousel__stage");
  const track = carousel.querySelector(".community-carousel__track");
  const dots = carousel.querySelector(".community-carousel__dots");
  const virtual = ["circles", "gym", "cafe", "circles", "gym"];
  let current = 2, offset = 0, touched = false, nudged = false, animation = null;
  let drag = null, suppressClickUntil = 0, transitionTimer = 0;
  let wheelDistance = 0, lastWheelMove = 0;

  function first(events) { return [...events].sort((a, b) => new Date(a.start) - new Date(b.start))[0]; }
  function live(event, now) { return event && new Date(event.start) <= now && now < new Date(event.end); }
  function timeText(date) { return new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" }).format(new Date(date)); }

  const asset = name => `assets/carousel/${name}`;
  const photo = (name, className = "community-slide__photo") => `<img class="${className}" src="${asset(name)}" alt="">`;
  function card(type, now, decision) {
    let body = "", state = "", status = "", image = "", peekIcon = "";
    if (type === "cafe") {
      const session = first((schedule.cafe || []).filter(event => new Date(event.end) > now));
      const open = (schedule.cafe || []).some(event => live(event, now));
      state = open ? "is-live" : "is-idle";
      image = photo("cafe-photo.jpg");
      peekIcon = photo("cafe-photo.jpg", "community-slide__peek-photo") + photo("cafe-side-icon.svg", "community-slide__peek-icon");
      status = `<span class="community-slide__status ${open ? "live" : ""}">${open ? "◉ Live now" : "Closed"}</span>`;
      body = `<span class="community-slide__name">Café</span><span class="community-slide__description"><span class="community-slide__clock">◷</span> 6 min${open ? "" : "<br>1-on-1 Hebrew practice"}</span>` +
        (open ? `<span class="community-slide__people">${[1,2,3].map(i => photo(`cafe-person-${i}.png`, "community-slide__person")).join("")}<span>+24</span></span>` : "") +
        `<span class="community-slide__cta ${open ? "" : "text-only"}">${open ? "Start a conversation" : session ? "Opens again at " + timeText(session.start) : "See opening hours"}</span>`;
    } else if (type === "gym") {
      const session = first((schedule.gym || []).filter(event => new Date(event.end) > now));
      const active = live(session, now);
      const soon = session && new Date(session.start) > now && new Date(session.start) - now <= 10 * 60000;
      const watch = active && new Date(session.end) - now < 15 * 60000;
      state = active || soon ? "is-live" : "is-idle";
      image = photo(active || soon ? "gym-live-outline.svg" : "gym-outline.svg", "community-slide__gym-art");
      peekIcon = photo("gym-side-outline.svg", "community-slide__peek-art") + photo("gym-side.svg", "community-slide__peek-icon");
      status = `<span class="community-slide__status ${active ? "live" : ""}">${active ? "◉ Live now" : soon ? "Starts in " + Math.max(0, Math.ceil((new Date(session.start) - now) / 60000)) + " min" : "Closed"}</span>`;
      if (active || soon) {
        const start = session ? new Date(session.start) : now;
        const slotTime = n => timeText(new Date(start.getTime() + n * 20 * 60000));
        const activeSlot = soon ? 0 : Math.min(2, Math.floor((now - start) / (20 * 60000)));
        const slots = [0, 1, 2].map(n => `<span class="${n === activeSlot ? "highlight" : ""}"><i></i>${slotTime(n)}<small>${n < activeSlot ? "ended" : n === activeSlot ? soon ? "opens soon" : "open now" : "from " + slotTime(n - 1)}</small></span>`).join("");
        body = `<span class="community-slide__name">Gym</span><span class="community-slide__length">◷ 17~ min</span>` +
          `<span class="community-slide__slots">${slots}</span>` +
          `<span class="community-slide__cta">${watch ? "▶ &nbsp;Watch the Gym intro to join" : "Join now!"}</span>`;
      } else {
        body = '<span class="community-slide__name">Gym</span><span class="community-slide__length">◷ 17~ min</span>' +
          '<span class="community-slide__cta outline">See schedule →</span>';
      }
    } else {
      const circle = decision.circle;
      const imminent = circle && new Date(circle.start) - now <= 15 * 60000;
      const started = imminent && new Date(circle.start) <= now;
      state = started ? "is-live" : "is-idle";
      image = photo("circle-hills.png", "community-slide__circle-banner");
      peekIcon = photo("circle-side.png", "community-slide__peek-photo");
      const when = circle ? new Intl.DateTimeFormat("en", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(new Date(circle.start)) : "Upcoming";
      status = `<span class="community-slide__status ${started ? "live" : ""}">${started ? "◉ Live now" : when}</span>`;
      body = `${photo("circle-host-back.svg", "community-slide__host-back")}${photo("circle-host.png", "community-slide__host")}` +
        `<span class="community-slide__circle-brand">Citizen <b>Circles</b></span><span class="community-slide__host-name">With Yael Sadan</span>` +
        `<span class="community-slide__name">The Imposter Syndrome of the Judean Desert</span>` +
        '<span class="community-slide__duration">◷ 45 min</span>' +
        `<span class="community-slide__cta ${started ? "" : "outline"}">${started ? "Join!" : "RSVP"}</span>`;
    }
    const title = type === "circles" ? "Circles" : type === "cafe" ? "Café" : "Gym";
    return `<button class="community-slide community-slide--${type} ${state}" type="button" data-type="${type}" aria-label="${title}">${image}${status}<span class="community-slide__body">${body}</span><span class="community-slide__peek" aria-hidden="true">${peekIcon}<span>${title}</span></span></button>`;
  }

  function xFor(index) {
    const cardWidth = track.firstElementChild?.getBoundingClientRect().width || 0;
    return (stage.clientWidth - cardWidth) / 2 - index * (cardWidth + 12);
  }
  function position(animate) {
    offset = xFor(current);
    track.style.transition = animate ? "transform 280ms ease" : "none";
    track.style.transform = `translate3d(${offset}px,0,0)`;
  }
  function active() {
    [...track.children].forEach((slide, i) => {
      slide.classList.toggle("is-active", i === current);
      slide.classList.toggle("is-prev", i < current);
      slide.classList.toggle("is-next", i > current);
      slide.tabIndex = i === current || Math.abs(i - current) === 1 ? 0 : -1;
      slide.setAttribute("aria-hidden", Math.abs(i - current) > 1 ? "true" : "false");
    });
    const focus = virtual[current];
    dots.innerHTML = logic.ORDER.map(type => `<span class="${type === focus ? "active" : ""}"></span>`).join("");
    carousel.dataset.focus = focus;
  }
  function nudgeOnce(decision) {
    if (nudged || touched || !decision.nudge || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    nudged = true;
    const toward = decision.direction === "left" ? 17 : -17;
    animation = track.animate([
      { transform: `translate3d(${offset}px,0,0)` },
      { transform: `translate3d(${offset + toward}px,0,0)` },
      { transform: `translate3d(${offset}px,0,0)` }
    ], { duration: 630, easing: "ease-in-out" });
  }
  function render(recenter = true, onLoad = false) {
    if (animation) { animation.cancel(); animation = null; }
    const now = new Date();
    // Refresh only when the page loads or returns to the foreground.
    if (!window.HUB_MOBILE_CAROUSEL_SCHEDULE && params.get("scenario")) schedule = demoSchedule(params.get("scenario"), now);
    const decision = logic.decide({ now, ...schedule });
    if (recenter) current = virtual.indexOf(decision.focus, 1);
    track.innerHTML = virtual.map(type => card(type, now, decision)).join("");
    active();
    position(false);
    if (onLoad) requestAnimationFrame(() => nudgeOnce(decision));
    window.HUB_MOBILE_CAROUSEL_DECISION = decision;
  }
  function move(delta) {
    if (animation) { animation.cancel(); animation = null; }
    clearTimeout(transitionTimer);
    current = Math.max(0, Math.min(4, current + delta));
    active();
    position(true);
    transitionTimer = setTimeout(() => {
      if (current === 0 || current === 4) {
        current = current === 0 ? 3 : 1;
        active();
        position(false);
      }
    }, 300);
  }

  stage.addEventListener("pointerdown", event => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
    touched = true;
    if (animation) { animation.cancel(); animation = null; }
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moving: false };
  });
  stage.addEventListener("pointermove", event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moving && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
      drag.moving = true;
      stage.setPointerCapture(event.pointerId);
    }
    if (drag.moving) {
      track.style.transition = "none";
      track.style.transform = `translate3d(${offset + dx}px,0,0)`;
    }
  });
  stage.addEventListener("pointerup", event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const wasMoving = drag.moving;
    drag = null;
    if (wasMoving) suppressClickUntil = Date.now() + 450;
    if (Math.abs(dx) >= 30) move(dx < 0 ? 1 : -1);
    else position(wasMoving);
  });
  stage.addEventListener("pointercancel", () => { drag = null; position(true); });
  stage.addEventListener("wheel", event => {
    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY) * .6;
    if (!horizontal && !event.shiftKey) return;
    event.preventDefault();
    touched = true;
    if (Date.now() - lastWheelMove < 360) return;
    wheelDistance += event.deltaX || event.deltaY;
    if (Math.abs(wheelDistance) < 35) return;
    move(wheelDistance > 0 ? 1 : -1);
    wheelDistance = 0;
    lastWheelMove = Date.now();
  }, { passive: false });
  carousel.addEventListener("click", event => {
    if (Date.now() < suppressClickUntil) return;
    const slide = event.target.closest(".community-slide");
    if (!slide) return;
    const index = [...track.children].indexOf(slide);
    if (index !== current) { touched = true; move(index < current ? -1 : 1); return; }
    const target = slide.dataset.type === "gym" ? "calendar" : slide.dataset.type === "circles" ? "circles" : "cafe";
    // Route through the navigation already used by this single-page prototype.
    const destination = document.querySelector(`.nav [data-go="${target}"]`) || document.querySelector(`[data-go="${target}"]`);
    destination?.click();
  });
  carousel.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault(); touched = true; move(event.key === "ArrowRight" ? 1 : -1);
      track.children[current]?.focus();
    }
  });
  window.addEventListener("resize", () => position(false));
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") render(true); });
  window.addEventListener("pageshow", event => { if (event.persisted) render(true); });
  window.HUB_MOBILE_CAROUSEL_SET_SCHEDULE = next => { schedule = next; render(true); };
  render(true, true);
})();
