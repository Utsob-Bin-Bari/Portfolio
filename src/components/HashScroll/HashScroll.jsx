import { useEffect } from "react";
import { idFromHash, scrollToId } from "../ScrollLink/ScrollLink";

const WAIT_FOR_TARGET_MS = 10000;
const SETTLE_MS = 2500;
const USER_INPUT = ["wheel", "touchstart", "keydown", "mousedown"];

const keepAligned = (id) => {
  const align = () => scrollToId(id, { instant: true });
  const observer = new ResizeObserver(align);
  const stop = () => {
    clearTimeout(timer);
    observer.disconnect();
    USER_INPUT.forEach((type) => window.removeEventListener(type, stop));
  };
  const timer = setTimeout(stop, SETTLE_MS);

  align();
  observer.observe(document.body);
  USER_INPUT.forEach((type) =>
    window.addEventListener(type, stop, { passive: true })
  );
  return stop;
};

const jumpToHash = () => {
  const id = idFromHash(window.location.hash);
  if (!id) return () => {};
  if (document.getElementById(id)) return keepAligned(id);

  let stopAligning = () => {};
  const watcher = new MutationObserver(() => {
    if (!document.getElementById(id)) return;
    stopWaiting();
    stopAligning = keepAligned(id);
  });
  const stopWaiting = () => {
    clearTimeout(timer);
    watcher.disconnect();
  };
  const timer = setTimeout(stopWaiting, WAIT_FOR_TARGET_MS);
  watcher.observe(document.body, { childList: true, subtree: true });

  return () => {
    stopWaiting();
    stopAligning();
  };
};

const HashScroll = () => {
  useEffect(() => {
    let stop = jumpToHash();
    const onHashChange = () => {
      stop();
      stop = jumpToHash();
    };
    window.addEventListener("hashchange", onHashChange);
    return () => {
      stop();
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  return null;
};

export default HashScroll;
