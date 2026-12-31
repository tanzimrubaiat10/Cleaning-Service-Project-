document.documentElement.classList.add("js");

const FORM_ENDPOINT = "";
const BUSINESS_EMAIL = "hello@Sydcleansyourhome.com";

const FAQS = [
  ["What types of cleaning services do you offer?", "Syd's offers one-time residential cleaning, recurring weekly, bi-weekly and monthly cleaning, deep cleaning, and move-in and move-out cleaning."],
  ["Do you offer recurring cleaning?", "Yes — weekly, bi-weekly and monthly schedules are available. Mention your preferred frequency when you request a quote."],
  ["How are cleaning estimates calculated?", "Estimates are customized flat rates based on things like the number of rooms and bathrooms, the type of cleaning requested and your overall needs."],
  ["Do you bring your own cleaning supplies?", "Yes, Syd supplies the cleaning products."],
  ["Can I request natural cleaning products?", "Natural or eco-friendly options may be available upon request. Include your preferences in the quote form and Syd will let you know what's possible."],
  ["Do you offer deep cleaning?", "Yes. Deep cleaning is available for homes that need extra time and attention."],
  ["Do you provide move-in and move-out cleaning?", "Yes, both move-in and move-out cleaning are offered."],
  ["How can I request a quote?", "Use the quote form on this page, call or text +1 234-567-8900, or email hello@Sydcleansyourhome.com."],
  ["How do I confirm whether my home is within your service area?", "Syd is based in Portland, Oregon. Include your ZIP code in the quote form or contact Syd directly to confirm."]
];

(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const docTop = el => el.getBoundingClientRect().top + window.scrollY;

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const header = $("#siteHeader").offsetHeight;
    const top = docTop(el) - (id === "home" ? 200 : header - 1);
    window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
  }
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    closeMenu();
    scrollToId(a.getAttribute("href").slice(1));
  });

  const menuBtn = $("#menuBtn"), menu = $("#mobileMenu");
  function closeMenu() {
    menu.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
  }
  menuBtn.addEventListener("click", () => {
    const open = !menu.classList.contains("open");
    menu.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) menu.querySelector("a").focus({ preventScroll: true });
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { closeMenu(); menuBtn.focus(); } });

  matchMedia("(min-width: 960px)").addEventListener("change", e => { if (e.matches) closeMenu(); });

  const header = $("#siteHeader"), actionBar = $("#actionBar");
  const sections = ["home", "about", "services", "approach", "reviews", "faq", "contact"].map(id => document.getElementById(id))
    .sort((a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  const navLinks = $$(".nav-links a");
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 8);
    const contactTop = docTop($("#contact")) - window.innerHeight * 0.6;
    actionBar.classList.toggle("show", y > 520 && y < contactTop);
    let current = "home";
    sections.forEach(s => { if (docTop(s) - 140 <= y) current = s.id; });
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { root: null, threshold: 0.12 });
    $$(".reveal").forEach(el => io.observe(el));
  } else {
    $$(".reveal").forEach(el => el.classList.add("in"));
  }

  if (!reduceMotion && matchMedia("(pointer: fine)").matches) {
    ["#tiltHero", "#tiltMeet"].forEach(sel => {
      const el = $(sel); if (!el) return;
      const host = el.parentElement;
      host.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translate3d(0,0,0)`;
      });
      host.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }

  const FREQ = {
    "weekly": "A consistent reset every week — ideal for busy households that see a lot of daily life.",
    "bi-weekly": "A steady every-other-week rhythm that keeps things comfortable between visits.",
    "monthly": "A regular monthly refresh to help you stay ahead of the build-up."
  };
  const MOVE = {
    "move-in": "Start fresh in your new place with a clean that's ready before the boxes are unpacked.",
    "move-out": "Leave your old place clean and cared for as you hand over the keys."
  };
  let chosenFreq = "weekly";
  function pick(group, attr, key, textEl, map, btn, label) {
    $$(`[data-${attr}]`).forEach(c => c.setAttribute("aria-pressed", String(c.dataset[attr] === key)));
    textEl.textContent = map[key];
    btn.textContent = `Ask about ${label(key)} cleaning`;
  }
  $$("[data-freq]").forEach(c => c.addEventListener("click", () => {
    chosenFreq = c.dataset.freq;
    pick("freq", "freq", chosenFreq, $("#freqText"), FREQ, $("#freqQuote"), k => k);
  }));
  $$("[data-move]").forEach(c => c.addEventListener("click", () => {
    $("#moveQuote").dataset.quote = c.dataset.move;
    pick("move", "move", c.dataset.move, $("#moveText"), MOVE, $("#moveQuote"), k => k);
  }));
  pick("freq", "freq", "weekly", $("#freqText"), FREQ, $("#freqQuote"), k => k);
  pick("move", "move", "move-in", $("#moveText"), MOVE, $("#moveQuote"), k => k);

  $$("[data-quote]").forEach(b => b.addEventListener("click", () => {
    const type = b.dataset.quote;
    $("#type").value = type;
    const freqVal = type === "recurring" ? { "weekly": "Weekly", "bi-weekly": "Bi-weekly", "monthly": "Monthly" }[chosenFreq] : "One-time";
    const radio = $(`input[name="frequency"][value="${freqVal}"]`);
    if (radio) radio.checked = true;
    form.hidden = false;
    $("#success").classList.remove("show");
    goStep(1);
    scrollToId("contact");
  }));

  const faqList = $("#faqList");
  FAQS.forEach(([q, a], i) => {
    const item = document.createElement("div");
    item.className = "faq-item";
    item.innerHTML = `
      <h3 style="font:inherit;margin:0">
        <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}">
          <span>${q}</span>
          <span class="faq-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg></span>
        </button>
      </h3>
      <div class="faq-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}"><div><p>${a}</p></div></div>`;
    faqList.appendChild(item);
  });
  faqList.addEventListener("click", e => {
    const btn = e.target.closest(".faq-q"); if (!btn) return;
    const open = btn.getAttribute("aria-expanded") === "true";
    $$(".faq-q", faqList).forEach(b => b.setAttribute("aria-expanded", "false"));
    btn.setAttribute("aria-expanded", String(!open));
  });

  const form = $("#quoteForm"), steps = $$("fieldset.step", form), bars = $$(".progress span", form);
  const backBtn = $("#backBtn"), nextBtn = $("#nextBtn"), submitBtn = $("#submitBtn"), status = $("#formStatus");
  const STEP_NAMES = ["Your home", "Details", "Contact"];
  let step = 1;

  function goStep(n) {
    step = n;
    steps.forEach(f => f.classList.toggle("active", Number(f.dataset.step) === n));
    bars.forEach((b, i) => b.classList.toggle("done", i < n));
    $("#stepLabel").innerHTML = `Step <strong>${n}</strong> of 3 · ${STEP_NAMES[n - 1]}`;
    backBtn.hidden = n === 1;
    nextBtn.hidden = n === 3;
    submitBtn.hidden = n !== 3;
    status.className = "form-status";
  }

  function setErr(input, msg) {
    const err = document.getElementById(input.id + "-err");
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (err) err.textContent = msg || "";
    return !msg;
  }

  function validate(n) {
    let ok = true, first = null;
    const check = (input, msg) => { const good = setErr(input, msg); if (!good) { ok = false; first = first || input; } };
    if (n === 1) {
      check($("#type"), $("#type").value ? "" : "Please choose a type of cleaning.");
      check($("#beds"), $("#beds").value ? "" : "Please select bedrooms.");
      check($("#baths"), $("#baths").value ? "" : "Please select bathrooms.");
    }
    if (n === 2) {
      check($("#zip"), /^\d{5}$/.test($("#zip").value.trim()) ? "" : "Please enter a 5-digit ZIP code.");
    }
    if (n === 3) {
      const method = form.contact_method.value;
      check($("#name"), $("#name").value.trim().length >= 2 ? "" : "Please enter your name.");
      check($("#email"), /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#email").value.trim()) ? "" : "Please enter a valid email address.");
      const digits = $("#phone").value.replace(/\D/g, "");
      const needPhone = method !== "Email";
      check($("#phone"), (!needPhone && !digits) || digits.length >= 10 ? "" : "Please enter a phone number we can reach you on.");
    }
    if (first) first.focus();
    return ok;
  }

  form.addEventListener("change", e => {
    if (e.target.name === "contact_method") {
      $("#phoneOpt").textContent = e.target.value === "Email" ? "(optional)" : "(required)";
      setErr($("#phone"), "");
    }
    if (e.target.getAttribute("aria-invalid") === "true") setErr(e.target, "");
  });
  nextBtn.addEventListener("click", () => { if (validate(step)) goStep(step + 1); });
  backBtn.addEventListener("click", () => goStep(step - 1));

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (step < 3) { nextBtn.click(); return; }
    if (!validate(3)) return;
    const data = Object.fromEntries(new FormData(form));

    if (!FORM_ENDPOINT) {
      const body = Object.entries(data).map(([k, v]) => `${k.replace("_", " ")}: ${v || "-"}`).join("\n");
      const mailto = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent("Quote request from " + data.name)}&body=${encodeURIComponent(body)}`;
      status.className = "form-status warn show";
      status.innerHTML = `One more step: <a href="${mailto}">send this request by email</a> or call <a href="tel:+12345678900">234-567-8900</a>.`;
      return;
    }

    submitBtn.disabled = true; submitBtn.textContent = "Sending…";
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Accept": "application/json", "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      goStep(1);
      $("#phoneOpt").textContent = "(optional)";
      form.hidden = true;
      $("#success").classList.add("show");
      $("#success").focus();
    } catch {
      status.className = "form-status warn show";
      status.innerHTML = `Something went wrong sending your request. Please try again, or email <a href="mailto:${BUSINESS_EMAIL}">${BUSINESS_EMAIL}</a>.`;
    } finally {
      submitBtn.disabled = false; submitBtn.textContent = "Send my quote request";
    }
  });

  $("#year").textContent = new Date().getFullYear();
})();
