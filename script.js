document.addEventListener("DOMContentLoaded", () => {
  initProjectFilter()
  initContactForm()
})

// ---------------------------------------------------------------------------
// Project filter: toggles cards by data-category and hides empty groups
// ---------------------------------------------------------------------------
function initProjectFilter() {
  const buttons = document.querySelectorAll(".filter-btn")
  if (!buttons.length) return

  const cards = document.querySelectorAll(".project-card[data-category]")
  const groups = document.querySelectorAll(".project-group")

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter

      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)))

      cards.forEach((card) => {
        const categories = card.dataset.category.split(" ")
        card.hidden = filter !== "all" && !categories.includes(filter)
      })

      groups.forEach((group) => {
        const visible = group.querySelector(".project-card:not([hidden])")
        group.hidden = !visible
      })
    })
  })
}

// ---------------------------------------------------------------------------
// Contact form: validate, then submit to Netlify Forms
// ---------------------------------------------------------------------------
function initContactForm() {
  const form = document.querySelector("#contact-form")
  if (!form) return

  const submitBtn = form.querySelector("#submit-btn")
  const status = form.querySelector("#form-status")
  const fields = {
    name: form.querySelector("#name"),
    email: form.querySelector("#email"),
    reason: form.querySelector("#reason"),
    message: form.querySelector("#message"),
  }

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const checks = {
    name: (v) => v.trim().length > 0,
    email: (v) => emailRe.test(v.trim()),
    reason: (v) => v !== "",
    message: (v) => v.trim().length >= 10,
  }

  function setFieldError(key, hasError) {
    const input = fields[key]
    const error = document.getElementById(input.getAttribute("aria-describedby"))
    input.setAttribute("aria-invalid", String(hasError))
    if (error) error.hidden = !hasError
  }

  function showStatus(message, type) {
    status.textContent = message
    status.style.color =
      type === "success" ? "var(--success)" : type === "error" ? "var(--danger)" : ""
    if (type === "success") {
      setTimeout(() => {
        status.textContent = ""
      }, 6000)
    }
  }

  // Clear a field's error as soon as the user edits it
  Object.entries(fields).forEach(([key, input]) => {
    input.addEventListener("input", () => setFieldError(key, false))
  })

  form.addEventListener("submit", async (e) => {
    e.preventDefault()

    let firstInvalid = null
    for (const [key, input] of Object.entries(fields)) {
      const ok = checks[key](input.value)
      setFieldError(key, !ok)
      if (!ok && !firstInvalid) firstInvalid = input
    }
    if (firstInvalid) {
      showStatus("Please fix the highlighted fields.", "error")
      firstInvalid.focus()
      return
    }

    const values = Object.fromEntries(new FormData(form).entries())

    submitBtn.disabled = true
    submitBtn.setAttribute("aria-busy", "true")
    submitBtn.textContent = "Sending…"
    showStatus("", "info")

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": form.getAttribute("name"),
          ...values,
        }).toString(),
      })

      if (!response.ok) {
        throw new Error(response.status >= 500 ? "server" : "client")
      }

      showStatus("✓ Thanks! Your message has been sent. I'll get back to you soon.", "success")
      form.reset()
      window.dispatchEvent(new CustomEvent("formSubmitted", { detail: values }))
    } catch (err) {
      let msg = "✗ Couldn't send your message. "
      if (err instanceof TypeError) {
        msg += "Check your connection and try again."
      } else if (err.message === "server") {
        msg += "The server is temporarily unavailable. Please try again later."
      } else {
        msg += "Please try again, or email me directly at favourakande1@gmail.com."
      }
      showStatus(msg, "error")
    } finally {
      submitBtn.disabled = false
      submitBtn.setAttribute("aria-busy", "false")
      submitBtn.textContent = "Send message"
    }
  })
}
