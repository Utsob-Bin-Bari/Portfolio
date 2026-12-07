import React from "react";

const DURATION_MS = 1000;
const CANCEL_EVENTS = ["wheel", "touchmove", "mousedown", "keydown"];

const easeInOutQuad = (x) =>
  x < 0.5 ? Math.pow(x * 2, 2) / 2 : 1 - Math.pow((1 - x) * 2, 2) / 2;

let stopActiveScroll = () => {};

const HASH_FOR_ID = {
  portfolio: "projects",
  CP: "contest",
  DSA: "dsa",
  otherSkills: "other-skills",
};

const ID_FOR_HASH = Object.fromEntries(
  Object.entries(HASH_FOR_ID).map(([id, hash]) => [hash, id])
);
ID_FOR_HASH.home = "Navbar";

export const idFromHash = (hash) => {
  const name = decodeURIComponent(hash.replace(/^#/, ""));
  return ID_FOR_HASH[name] || name;
};

const showInAddressBar = (id) => {
  const { pathname, search } = window.location;
  const hash = id === "Navbar" ? "" : `#${HASH_FOR_ID[id] || id}`;
  window.history.replaceState(null, "", `${pathname}${search}${hash}`);
};

const pageTop = (element) => {
  let top = 0;
  for (let node = element; node; node = node.offsetParent) top += node.offsetTop;
  return top;
};

export const scrollToId = (id, { instant = false } = {}) => {
  const target = document.getElementById(id);
  if (!target) return;
  stopActiveScroll();

  const startY = window.scrollY;
  const endY = Math.min(
    pageTop(target),
    document.documentElement.scrollHeight - window.innerHeight
  );

  if (instant || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, endY);
    return;
  }

  let frame;
  const start = performance.now();
  const stop = () => {
    cancelAnimationFrame(frame);
    CANCEL_EVENTS.forEach((type) => window.removeEventListener(type, stop));
  };
  const step = (now) => {
    const progress = Math.min((now - start) / DURATION_MS, 1);
    window.scrollTo(0, startY + (endY - startY) * easeInOutQuad(progress));
    if (progress < 1) frame = requestAnimationFrame(step);
    else stop();
  };

  CANCEL_EVENTS.forEach((type) =>
    window.addEventListener(type, stop, { passive: true })
  );
  stopActiveScroll = stop;
  frame = requestAnimationFrame(step);
};

const ScrollLink = ({ to, children }) => (
  <a
    href={`#${HASH_FOR_ID[to] || to}`}
    className="scroll-link"
    onClick={(e) => {
      e.preventDefault();
      showInAddressBar(to);
      scrollToId(to);
    }}
  >
    {children}
  </a>
);

export default ScrollLink;
