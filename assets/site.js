// Phone menu
const btn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
if (btn && nav) {
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Close" : "Menu";
  });
}

// Enquiry form (contact page). This is a static demo site: nothing is sent to a server.
const form = document.getElementById("enquiry");
if (form) {
  const done = document.getElementById("done");
  const summary = document.getElementById("summary");
  const rules = {
    name: (v) => (v.trim().length >= 2 ? "" : "Enter your name."),
    org: (v) => (v.trim().length >= 2 ? "" : "Enter your organisation or company."),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter an email like name@company.com."),
    phone: (v) => (v.trim() === "" || /^[+]?[\d\s-]{10,15}$/.test(v.trim()) ? "" : "Enter a 10-digit phone number, or leave it empty."),
    site: (v) => (v ? "" : "Choose where the pods would go."),
    pods: (v) => (Number(v) >= 1 && Number(v) <= 500 ? "" : "Enter a number from 1 to 500."),
  };
  const check = (el) => {
    const rule = rules[el.name];
    if (!rule) return true;
    const msg = rule(el.value);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    document.getElementById(el.name + "-err").textContent = msg;
    return !msg;
  };
  form.querySelectorAll("input, select").forEach((el) => el.addEventListener("blur", () => check(el)));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = [...form.querySelectorAll("input, select")];
    const ok = fields.map(check).every(Boolean);
    if (!ok) {
      fields.find((el) => el.getAttribute("aria-invalid") === "true")?.focus();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    summary.textContent =
      `Name: ${d.name}\nOrganisation: ${d.org}\nEmail: ${d.email}\nPhone: ${d.phone || "not given"}\n` +
      `Where: ${d.site}\nPods needed: ${d.pods}\nMessage: ${d.message.trim() || "none"}`;
    form.hidden = true;
    done.hidden = false;
    done.focus();
  });
  document.getElementById("again").addEventListener("click", () => {
    form.reset();
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.setAttribute("aria-invalid", "false"));
    done.hidden = true;
    form.hidden = false;
    form.querySelector("input").focus();
  });
}
