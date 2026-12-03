class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: "open" })
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: "Inter", system-ui, sans-serif; }

        footer {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          color: #6b6b7b;
          font-size: 0.875rem;
        }

        .inner {
          max-width: 1160px;
          margin: 0 auto;
          padding: 2rem 1.25rem;
          display: flex;
          flex-wrap: wrap;
          gap: 1rem 2rem;
          align-items: center;
          justify-content: space-between;
        }

        @media (min-width: 640px) {
          .inner { padding: 2rem; }
        }

        p { margin: 0; }

        .links {
          display: flex;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        a {
          color: #9a9aaa;
          text-decoration: none;
          transition: color 200ms ease;
        }

        a:hover { color: #ececf1; }

        a:focus-visible {
          outline: 2px solid #a78bfa;
          outline-offset: 3px;
          border-radius: 4px;
        }
      </style>

      <footer>
        <div class="inner">
          <p>&copy; ${new Date().getFullYear()} Favour Akande. All rights reserved.</p>
          <div class="links">
            <a href="https://github.com/KingSlayer-double07" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/favourakande/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://x.com/favourdslayer" target="_blank" rel="noopener noreferrer">X</a>
            <a href="mailto:favourakande1@gmail.com?subject=Portfolio%20Inquiry">Email</a>
          </div>
        </div>
      </footer>
    `
  }
}

customElements.define("custom-footer", CustomFooter)
