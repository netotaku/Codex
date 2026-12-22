(() => {
  const link = document.getElementById("wake-toggle");
  let wanted = false,
    lock = null,
    pending = false;
  function sync() {
    const active = !!lock && !lock.released;
    link.setAttribute(
      "aria-label",
      active ? "Allow screen to sleep" : "Keep screen awake",
    );
    if (!link.title.includes("unavailable"))
      link.title = link.getAttribute("aria-label");
    link.setAttribute("aria-pressed", String(active));
  }
  async function acquire() {
    if (
      !wanted ||
      pending ||
      (lock && !lock.released) ||
      document.visibilityState !== "visible"
    )
      return;
    pending = true;
    try {
      const next = await navigator.wakeLock.request("screen");
      if (!wanted) {
        await next.release();
        return;
      }
      lock = next;
      next.addEventListener("release", () => {
        if (lock === next) lock = null;
        sync();
      });
      link.title = "";
    } catch {
      wanted = false;
      link.title = "Screen wake lock unavailable in this browser or context";
    } finally {
      pending = false;
      sync();
    }
  }
  link.onclick = (e) => {
    e.preventDefault();
    wanted = !wanted;
    if (wanted) acquire();
    else if (lock) {
      const old = lock;
      lock = null;
      old.release().catch(() => {});
      sync();
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (wanted) acquire();
  });
  sync();
})();
