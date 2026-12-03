class CustomNavbar extends HTMLElement {
  connectedCallback() {
    // On the home page links are plain anchors (#about); detail pages pass
    // home-href="index.html" so links become index.html#about.
    const home = this.getAttribute("home-href") || ""
    const links = [
      { id: "about", label: "About", n: "01" },
      { id: "projects", label: "Work", n: "02" },
      { id: "contact", label: "Contact", n: "03" },
    ]

    this.attachShadow({ mode: "open" })
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          --nav-h: 72px;
          font-family: "Inter", system-ui, sans-serif;
        }

        nav {
          position: fixed;
          inset: 0 0 auto 0;
          z-index: 1000;
          height: var(--nav-h);
          display: flex;
          align-items: center;
          transition: background-color 250ms ease, border-color 250ms ease;
          border-bottom: 1px solid transparent;
        }

        nav.scrolled,
        nav.open {
          background: rgba(9, 9, 13, 0.78);
          backdrop-filter: saturate(140%) blur(14px);
          -webkit-backdrop-filter: saturate(140%) blur(14px);
          border-bottom-color: rgba(255, 255, 255, 0.08);
        }

        .inner {
          width: 100%;
          max-width: 1160px;
          margin: 0 auto;
          padding: 0 1.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        @media (min-width: 640px) {
          .inner { padding: 0 2rem; }
        }

        a { color: inherit; text-decoration: none; }

        .logo {
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
          color: #ececf1;
          font-family: "Bricolage Grotesque", "Inter", sans-serif;
          font-weight: 700;
          font-size: 1.1rem;
          letter-spacing: -0.01em;
        }

        .mark {
          display: grid;
          place-items: center;
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          color: #fff;
          font-size: 0.85rem;
          font-weight: 800;
        }

        ul {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .link {
          display: inline-flex;
          align-items: baseline;
          gap: 0.4rem;
          padding: 0.5rem 0.9rem;
          border-radius: 999px;
          color: #9a9aaa;
          font-size: 0.92rem;
          font-weight: 500;
          transition: color 200ms ease, background-color 200ms ease;
        }

        .link span {
          font-family: "JetBrains Mono", monospace;
          font-size: 0.72rem;
          color: #a78bfa;
        }

        .link:hover,
        .link[aria-current="true"] {
          color: #ececf1;
          background: rgba(255, 255, 255, 0.06);
        }

        .cta {
          margin-left: 0.5rem;
          padding: 0.5rem 1rem;
          border-radius: 999px;
          background: #ececf1;
          color: #0b0b10;
          font-size: 0.9rem;
          font-weight: 600;
          transition: background-color 200ms ease;
        }

        .cta:hover { background: #fff; }

        a:focus-visible,
        button:focus-visible {
          outline: 2px solid #a78bfa;
          outline-offset: 3px;
        }

        .menu-btn {
          display: none;
          background: none;
          border: 0;
          padding: 0.5rem;
          color: #ececf1;
          cursor: pointer;
          border-radius: 8px;
        }

        svg {
          display: block;
          width: 24px;
          height: 24px;
          stroke: currentColor;
          stroke-width: 2;
          stroke-linecap: round;
          fill: none;
        }

        svg line { transition: transform 250ms ease, opacity 200ms ease; transform-origin: center; }
        nav.open .l1 { transform: translateY(6px) rotate(45deg); }
        nav.open .l2 { opacity: 0; }
        nav.open .l3 { transform: translateY(-6px) rotate(-45deg); }

        @media (max-width: 768px) {
          .menu-btn { display: block; }

          ul {
            position: absolute;
            top: var(--nav-h);
            left: 0;
            right: 0;
            flex-direction: column;
            align-items: stretch;
            gap: 0.25rem;
            padding: 1rem 1.25rem 1.5rem;
            background: rgba(9, 9, 13, 0.96);
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            opacity: 0;
            visibility: hidden;
            transform: translateY(-8px);
            transition: opacity 200ms ease, transform 200ms ease, visibility 0s 200ms;
          }

          nav.open ul {
            opacity: 1;
            visibility: visible;
            transform: none;
            transition: opacity 200ms ease, transform 200ms ease;
          }

          .link { padding: 0.85rem 1rem; font-size: 1rem; }
          .cta { margin: 0.5rem 0 0; text-align: center; padding: 0.85rem 1rem; }
        }

        @media (prefers-reduced-motion: reduce) {
          * { transition: none !important; }
        }
      </style>

      <nav>
        <div class="inner">
          <a href="${home || "#top"}" class="logo" aria-label="Favour Akande, home">
            <span class="mark" aria-hidden="true">FA</span>
            <span>Favour Akande</span>
          </a>

          <button class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <line class="l1" x1="4" y1="6" x2="20" y2="6"></line>
              <line class="l2" x1="4" y1="12" x2="20" y2="12"></line>
              <line class="l3" x1="4" y1="18" x2="20" y2="18"></line>
            </svg>
          </button>

          <ul id="nav-links">
            ${links
              .map(
                (l) =>
                  `<li><a class="link" data-section="${l.id}" href="${home}#${l.id}"><span>${l.n}</span>${l.label}</a></li>`
              )
              .join("")}
            <li><a class="cta" href="mailto:favourakande1@gmail.com?subject=Portfolio%20Inquiry">Email me</a></li>
          </ul>
        </div>
      </nav>
    `

    this.nav = this.shadowRoot.querySelector("nav")
    this.initMenu()
    this.initScrollState()
    if (!home) this.initActiveLink()
  }

  initMenu() {
    const btn = this.shadowRoot.querySelector(".menu-btn")
    const setOpen = (open) => {
      this.nav.classList.toggle("open", open)
      btn.setAttribute("aria-expanded", String(open))
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu")
    }

    btn.addEventListener("click", () => setOpen(!this.nav.classList.contains("open")))
    this.shadowRoot.querySelectorAll("ul a").forEach((a) => a.addEventListener("click", () => setOpen(false)))
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false)
    })
  }

  initScrollState() {
    const update = () => this.nav.classList.toggle("scrolled", window.scrollY > 8)
    window.addEventListener("scroll", update, { passive: true })
    update()
  }

  initActiveLink() {
    const links = [...this.shadowRoot.querySelectorAll(".link")]
    const sections = links
      .map((a) => document.getElementById(a.dataset.section))
      .filter(Boolean)

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          links.forEach((a) => {
            if (a.dataset.section === entry.target.id) a.setAttribute("aria-current", "true")
            else a.removeAttribute("aria-current")
          })
        })
      },
      // A section counts as active when it crosses the middle band of the viewport
      { rootMargin: "-45% 0px -50% 0px" }
    )

    sections.forEach((s) => io.observe(s))
  }
}

customElements.define("custom-navbar", CustomNavbar)
