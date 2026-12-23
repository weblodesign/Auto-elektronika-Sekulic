(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const menuBtn = document.getElementById("menuBtn");
  const mainNav = document.getElementById("mainNav");

  const closeMenu = () => {
    if (!menuBtn || !mainNav) return;
    mainNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  };

  menuBtn?.addEventListener("click", () => {
    const open = mainNav?.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(Boolean(open)));
  });

  mainNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  const symptoms = {
    paljenje: { title: "Teško pali", desc: "Provera pada napona, anlasera, mase i senzora radilice/bregaste.", pills: ["12V test", "Anlaser", "Masa"], cta: "Zakaži proveru paljenja" },
    lampica: { title: "Gori lampica motora", desc: "Očitavanje grešaka, live parametri i provera napajanja senzora.", pills: ["OBD-II", "Live Data"], cta: "Zakaži dijagnostiku" },
    akumulator: { title: "Prazan akumulator", desc: "Test opterećenja baterije i provera da li modul zadržava potrošnju.", pills: ["SOH test", "Sleep mode"], cta: "Proveri akumulator" },
    klima: { title: "Ne radi klima/centralna", desc: "Kontrola osigurača, releja, ožičenja u vratima i komunikacije modula.", pills: ["Releji", "BCM", "Ožičenje"], cta: "Zakaži proveru komfora" },
    alternator: { title: "Ne puni alternator", desc: "Merenje napona u leru i pod opterećenjem, provera reglera i spojeva.", pills: ["Punjenje", "Regler"], cta: "Proveri punjenje" },
    gubitak: { title: "Gubitak struje", desc: "Selektivno merenje struje mirovanja i otklanjanje skrivenih potrošača.", pills: ["Osciloskop", "Struja mirovanja"], cta: "Zakaži merenje" }
  };

  const tabs = Array.from(document.querySelectorAll("#symptomTabs .tab"));
  const box = document.getElementById("symptomBox");

  function renderSymptom(key) {
    const d = symptoms[key] || symptoms.paljenje;
    if (!box) return;
    box.innerHTML = `
      <div>
        <h3>${d.title}</h3>
        <p>${d.desc}</p>
        <div class="meta-pills">${d.pills.map((p) => `<span class="mono">${p}</span>`).join("")}</div>
      </div>
      <div class="symptom-cta-col">
        <a href="#kontakt" class="btn btn-primary">${d.cta}</a>
        <small class="symptom-note">Janka Lisjaka 75 • Kaluđerica</small>
      </div>
    `;
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      tabs.forEach((x) => x.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      renderSymptom(tab.dataset.key);
    });
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const next = tabs[(idx + dir + tabs.length) % tabs.length];
        next.focus();
        next.click();
      }
    });
  });
  renderSymptom("paljenje");

  const feedback = document.getElementById("contactFeedback");
  document.querySelectorAll("[data-phone-placeholder]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      if (feedback) feedback.textContent = "Probni dizajn: broj telefona još nije potvrđen.";
      document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  document.getElementById("viberBtn")?.addEventListener("click", () => {
    if (feedback) feedback.textContent = "Unesite potvrđeni Viber/WhatsApp broj pre puštanja u rad.";
  });
})();