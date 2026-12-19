export function installHomeMotion() {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("home-enter");
      observer.unobserve(entry.target);
    }
  }, {threshold:.14});
  document.querySelectorAll("#view-home .mission-section, #view-home .featured-section, #view-home .qr-banner")
    .forEach(section => observer.observe(section));
}

// The dialog can close immediately while the asynchronous camera work finishes in order.
export function createCameraLifecycle(start, stop, onError) {
  let generation = 0;
  let queue = Promise.resolve();
  return {
    open() {
      const id = ++generation;
      const isCurrent = () => id === generation;
      queue = queue.then(async () => {
        if (!isCurrent()) return;
        try { await start(isCurrent); }
        catch (error) { if (isCurrent()) onError(error); }
      });
      return queue;
    },
    close() {
      generation++;
      queue = queue.then(stop).catch(() => {});
      return queue;
    }
  };
}
