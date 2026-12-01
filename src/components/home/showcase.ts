import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

/** Scroll before the first project starts to leave, and after the last one arrives, in project steps. */
const LEAD = 0.35;
const TAIL = 0.6;
/** How long the page must be still before the nearest project settles into the centre. */
const IDLE = 220;
/** The part of a step that counts as moving on. Small enough that one press of an arrow key does. */
const NUDGE = 0.03;

/**
 * The selected projects. The section holds still while vertical scrolling moves the row sideways.
 * The centred project is sharp and the others are blurred. After the last one, the page moves on.
 * The pinned layout itself is CSS (.showcase in globals.css). Returns a cleanup function.
 */
export function showcase(section: HTMLElement, lenis: Lenis): () => void {
  const track = section.querySelector<HTMLElement>("[data-showcase-track]");
  const cards = [...section.querySelectorAll<HTMLElement>("[data-showcase-card]")];
  if (!track || cards.length < 2) return () => {};

  const last = cards.length - 1;
  const state = { index: 0 };
  let direction = 1;
  let touching = false;
  let settling = false;
  let timer = 0;

  const render = () => {
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    track.style.transform = `translate3d(${(-state.index * step).toFixed(1)}px, 0, 0)`;
    cards.forEach((card, i) => {
      // 0 in the centre, 1 a full project away or more.
      const away = Math.min(1, Math.abs(i - state.index));
      card.style.transform = `scale(${(1 - away * 0.1).toFixed(3)})`;
      card.style.opacity = (1 - away * 0.4).toFixed(3);
      card.style.filter = away < 0.02 ? "" : `blur(${(away * 6).toFixed(2)}px)`;
      const link = card.querySelector<HTMLElement>("a");
      if (link) link.dataset.cursor = away < 0.5 ? "View" : "Show";
    });
  };

  // The unclamped position: below 0 and above `last` are the still moments at each end.
  // Held in an object because ScrollTrigger can call back before create() has returned.
  const held: { trigger?: ScrollTrigger } = {};
  const position = () => (held.trigger ? held.trigger.progress * (last + LEAD + TAIL) - LEAD : 0);
  const clamp = (value: number) => Math.min(last, Math.max(0, value));
  const scrollFor = (index: number) => {
    const { start, end } = held.trigger!;
    return start + ((index + LEAD) / (last + LEAD + TAIL)) * (end - start);
  };

  const settle = () => {
    // Wait while a finger is down or smooth scrolling is still travelling.
    if (touching || Math.abs(lenis.targetScroll - lenis.animatedScroll) > 2) {
      schedule();
      return;
    }
    const raw = position();
    if (!held.trigger?.isActive || raw <= 0 || raw >= last) return;
    const part = raw - Math.floor(raw);
    if (part < 0.003 || part > 0.997) return;
    // Go on in the direction of travel once past a small step, so one wheel notch is enough.
    const forward = direction > 0 ? part > NUDGE : part > 1 - NUDGE;
    settling = true;
    lenis.scrollTo(scrollFor(forward ? Math.ceil(raw) : Math.floor(raw)), {
      duration: 0.9,
      easing: (t) => 1 - (1 - t) ** 3,
      onComplete: () => { settling = false; },
    });
  };
  // A key press or a grab of the scrollbar must win over a settle that is still running.
  const interrupt = () => {
    if (!settling) return;
    settling = false;
    lenis.stop();
    lenis.start();
  };
  const schedule = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(settle, IDLE);
  };

  held.trigger = ScrollTrigger.create({
    trigger: section,
    start: "top top+=72",
    end: "bottom bottom",
    onUpdate: (self) => {
      held.trigger = self;
      direction = self.direction;
      gsap.to(state, { index: clamp(position()), duration: 0.7, ease: "power3.out", overwrite: true, onUpdate: render });
      schedule();
    },
    onRefresh: (self) => {
      held.trigger = self;
      // On load or resize, show the right project at once.
      gsap.killTweensOf(state);
      state.index = clamp(position());
      render();
    },
  });
  render();

  const goTo = (index: number, immediate = false) =>
    lenis.scrollTo(scrollFor(index), immediate ? { immediate: true, force: true } : { duration: 1.1 });

  // A blurred project comes to the centre first. The centred one opens as a normal link.
  const clicks = cards.map((card, i) => (e: MouseEvent) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.detail === 0) return;
    if (Math.abs(i - state.index) > 0.5) {
      e.preventDefault();
      goTo(i);
    }
  });
  const focuses = cards.map((_, i) => (e: Event) => {
    if ((e.target as Element).matches(":focus-visible")) goTo(i, true);
  });
  cards.forEach((card, i) => {
    card.addEventListener("click", clicks[i]);
    card.addEventListener("focusin", focuses[i]);
  });

  window.addEventListener("keydown", interrupt);
  window.addEventListener("pointerdown", interrupt);
  window.addEventListener("wheel", interrupt, { passive: true, capture: true });

  const touchStart = () => {
    interrupt();
    touching = true;
  };
  const touchEnd = () => {
    touching = false;
    schedule();
  };
  window.addEventListener("touchstart", touchStart, { passive: true });
  window.addEventListener("touchend", touchEnd, { passive: true });
  window.addEventListener("touchcancel", touchEnd, { passive: true });

  return () => {
    window.clearTimeout(timer);
    gsap.killTweensOf(state);
    window.removeEventListener("keydown", interrupt);
    window.removeEventListener("pointerdown", interrupt);
    window.removeEventListener("wheel", interrupt, { capture: true });
    window.removeEventListener("touchstart", touchStart);
    window.removeEventListener("touchend", touchEnd);
    window.removeEventListener("touchcancel", touchEnd);
    cards.forEach((card, i) => {
      card.removeEventListener("click", clicks[i]);
      card.removeEventListener("focusin", focuses[i]);
      card.removeAttribute("style");
    });
    track.style.transform = "";
  };
}
