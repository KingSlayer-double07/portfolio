// Reveal-on-scroll with optional stagger via data-delay (ms).
// Once an element has revealed, its reveal styles are removed so they don't
// interfere with hover transitions defined elsewhere.
;(() => {
  const els = document.querySelectorAll(".reveal")
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  const finish = (el) => {
    el.classList.remove("reveal", "revealed")
    el.style.transitionDelay = ""
  }

  if (reduceMotion || !("IntersectionObserver" in window)) {
    els.forEach(finish)
    return
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const el = entry.target
        el.style.transitionDelay = `${parseInt(el.dataset.delay || "0", 10)}ms`
        el.classList.add("revealed")
        el.addEventListener("transitionend", () => finish(el), { once: true })
        io.unobserve(el)
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
  )

  els.forEach((el) => io.observe(el))
})()
