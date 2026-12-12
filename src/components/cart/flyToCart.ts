/**
 * Launches a 40x40px circular product thumbnail along an upward-arcing
 * cubic Bezier path toward `[data-cart-icon]`, matching the Dankies
 * Skateboards fly-to-cart motion (600ms flight, 1 -> 0.5 scale, 300ms fade).
 */
export function animateFlyToCart(
  sourceEl: HTMLElement | null,
  onArrive?: () => void,
): void {
  if (typeof window === "undefined") {
    onArrive?.();
    return;
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const destEl = document.querySelector<HTMLElement>("[data-cart-icon]");

  if (reducedMotion || !sourceEl || !destEl) {
    onArrive?.();
    return;
  }

  const srcRect = sourceEl.getBoundingClientRect();
  const dstRect = destEl.getBoundingClientRect();

  const start = {
    x: srcRect.left + srcRect.width / 2 - 20,
    y: srcRect.top + srcRect.height / 2 - 20,
  };
  const end = {
    x: dstRect.left + dstRect.width / 2 - 20,
    y: dstRect.top + dstRect.height / 2 - 20,
  };
  const p1 = {
    x: start.x,
    y: start.y - 200,
  };
  const p2 = {
    x: Math.max(16, end.x - Math.min(300, window.innerWidth * 0.25)),
    y: Math.max(8, end.y - 100),
  };

  const orb = document.createElement("div");
  orb.setAttribute("aria-hidden", "true");
  orb.style.position = "fixed";
  orb.style.left = "0";
  orb.style.top = "0";
  orb.style.width = "40px";
  orb.style.height = "40px";
  orb.style.borderRadius = "50%";
  orb.style.backgroundColor = "#f4f4f1";
  orb.style.border = "1px solid rgba(10, 10, 10, 0.14)";
  orb.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.24)";
  orb.style.zIndex = "9999";
  orb.style.pointerEvents = "none";
  orb.style.display = "flex";
  orb.style.alignItems = "center";
  orb.style.justifyContent = "center";
  orb.style.opacity = "1";
  orb.style.transition = "opacity 0.3s ease";
  orb.style.transform = `translate(${start.x}px, ${start.y}px) scale(1)`;
  orb.innerHTML = `<svg viewBox="0 0 180 110" width="26" height="16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 76c0-20 8-38 22-46l16 14c12 10 26 14 44 14h24c16 0 28 8 30 22l1 6H22v-10Z" fill="#0a0a0a"/><path d="M22 86h137v7c0 3-3 5-6 5H28c-3 0-6-2-6-5v-7Z" fill="#737373"/></svg>`;

  document.body.appendChild(orb);

  const duration = 600;
  let startTime: number | null = null;
  let arrived = false;

  function step(ts: number) {
    if (startTime === null) startTime = ts;
    const elapsed = ts - startTime;
    const t = Math.min(elapsed / duration, 1);
    const inv = 1 - t;

    const x =
      inv * inv * inv * start.x +
      3 * inv * inv * t * p1.x +
      3 * inv * t * t * p2.x +
      t * t * t * end.x;
    const y =
      inv * inv * inv * start.y +
      3 * inv * inv * t * p1.y +
      3 * inv * t * t * p2.y +
      t * t * t * end.y;
    const scale = 1 - t * 0.5;

    orb.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;

    if (t < 1) {
      requestAnimationFrame(step);
    } else if (!arrived) {
      arrived = true;
      orb.style.opacity = "0";
      onArrive?.();
      window.setTimeout(() => {
        orb.remove();
      }, 320);
    }
  }

  requestAnimationFrame(step);
}
