/**
 * Launches a minimal monochrome 36x36px confirmation token along a smooth
 * upward-arcing Bezier trajectory toward `[data-cart-icon]`.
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
    x: srcRect.left + srcRect.width / 2 - 18,
    y: srcRect.top + srcRect.height / 2 - 18,
  };
  const end = {
    x: dstRect.left + dstRect.width / 2 - 18,
    y: dstRect.top + dstRect.height / 2 - 18,
  };
  const p1 = {
    x: start.x,
    y: start.y - 180,
  };
  const p2 = {
    x: Math.max(16, end.x - Math.min(260, window.innerWidth * 0.22)),
    y: Math.max(8, end.y - 90),
  };

  const orb = document.createElement("div");
  orb.setAttribute("aria-hidden", "true");
  orb.style.position = "fixed";
  orb.style.left = "0";
  orb.style.top = "0";
  orb.style.width = "36px";
  orb.style.height = "36px";
  orb.style.borderRadius = "50%";
  orb.style.backgroundColor = "#0a0a0a";
  orb.style.color = "#ffffff";
  orb.style.border = "1px solid #0a0a0a";
  orb.style.boxShadow = "0 4px 12px rgba(10, 10, 10, 0.2)";
  orb.style.zIndex = "9999";
  orb.style.pointerEvents = "none";
  orb.style.display = "flex";
  orb.style.alignItems = "center";
  orb.style.justifyContent = "center";
  orb.style.fontFamily = "var(--font-geist-mono), ui-monospace, monospace";
  orb.style.fontSize = "11px";
  orb.style.fontWeight = "600";
  orb.style.opacity = "1";
  orb.style.transition = "opacity 0.26s ease";
  orb.style.transform = `translate(${start.x}px, ${start.y}px) scale(1)`;
  orb.textContent = "+1";

  document.body.appendChild(orb);

  const duration = 560;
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
    const scale = 1 - t * 0.45;

    orb.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;

    if (t < 1) {
      requestAnimationFrame(step);
    } else if (!arrived) {
      arrived = true;
      orb.style.opacity = "0";
      onArrive?.();
      window.setTimeout(() => {
        orb.remove();
      }, 280);
    }
  }

  requestAnimationFrame(step);
}
