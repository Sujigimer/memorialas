(function () {
  const consentKey = "memorialas-analytics-consent";
  const language = document.body.dataset.lang || "lt";
  const privacyPath = document.body.dataset.privacyPath || "/privatumo-politika/";
  const printButton = document.querySelector("[data-print]");
  if (printButton) {
    printButton.hidden = false;
    printButton.addEventListener("click", () => {
      document.body.classList.add("print-checklist");
      window.print();
    });
    window.addEventListener("afterprint", () => document.body.classList.remove("print-checklist"));
  }
  const consentCopy = {
    lt: {
      text: "Ar galime naudoti „Google Analytics“ lankomumui matuoti?",
      accept: "Sutinku",
      reject: "Be analitikos",
      privacy: "Privatumo informacija",
      label: "Analitikos pasirinkimas"
    },
    en: {
      text: "May we use Google Analytics to measure site traffic?",
      accept: "Accept",
      reject: "Without analytics",
      privacy: "Privacy information",
      label: "Analytics choice"
    },
    ru: {
      text: "Можно использовать Google Analytics для анализа посещаемости?",
      accept: "Согласен",
      reject: "Без аналитики",
      privacy: "Конфиденциальность",
      label: "Выбор аналитики"
    },
    pl: {
      text: "Czy możemy używać Google Analytics do pomiaru ruchu na stronie?",
      accept: "Akceptuję",
      reject: "Bez analityki",
      privacy: "Informacje o prywatności",
      label: "Wybór analityki"
    }
  };

  const measurementId = "G-GWQ008PKQL";
  const production = ["www.memorialas.lt", "memorialas.lt"].includes(window.location.hostname);
  let analyticsActive = false;
  const adsDenied = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };

  function loadAnalytics() {
    if (!production || analyticsActive) return;
    analyticsActive = true;
    window["ga-disable-" + measurementId] = false;
    if (window.gtag) {
      window.gtag("consent", "update", { analytics_storage: "granted", ...adsDenied });
      return;
    }
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", { analytics_storage: "granted", ...adsDenied });
    window.gtag("js", new Date());
    window.gtag("config", measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_language: language
    });
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.appendChild(tag);
  }

  function stopAnalytics() {
    if (!analyticsActive) return;
    analyticsActive = false;
    window["ga-disable-" + measurementId] = true;
    window.gtag("consent", "update", { analytics_storage: "denied", ...adsDenied });
    for (const name of ["_ga", "_ga_" + measurementId.slice(2)]) {
      for (const domain of ["", "; Domain=memorialas.lt"]) {
        document.cookie = name + "=; Max-Age=0; Path=/" + domain;
      }
    }
  }

  function readConsent() {
    try {
      return window.localStorage.getItem(consentKey);
    } catch (_error) {
      return null;
    }
  }

  function storeConsent(value) {
    try {
      window.localStorage.setItem(consentKey, value);
    } catch (_error) {
      // The choice still applies for the current page if storage is unavailable.
    }
  }

  const copy = consentCopy[language] || consentCopy.lt;
  const settings = document.createElement("button");
  settings.type = "button";
  settings.className = "consent-settings";
  settings.textContent = copy.label;
  document.querySelector(".site-footer__links").appendChild(settings);
  let savedConsent = readConsent();

  function showChoice(fromFooter) {
    const banner = document.createElement("aside");
    banner.className = "consent-banner";
    banner.setAttribute("aria-label", copy.label);
    banner.innerHTML = `<p>${copy.text} <a href="${privacyPath}">${copy.privacy}</a></p>
      <div>
        <button type="button" data-consent="denied">${copy.reject}</button>
        <button type="button" class="consent-banner__accept" data-consent="granted">${copy.accept}</button>
      </div>`;
    if (fromFooter) settings.after(banner);
    else document.querySelector("main").prepend(banner);

    banner.querySelectorAll("[data-consent]").forEach((button) => {
      if (savedConsent) button.setAttribute("aria-pressed", String(button.dataset.consent === savedConsent));
      button.addEventListener("click", () => {
        const value = button.dataset.consent;
        savedConsent = value;
        storeConsent(value);
        if (value === "granted") loadAnalytics();
        else stopAnalytics();
        banner.remove();
        if (fromFooter) settings.focus();
      });
    });
    if (fromFooter) banner.querySelector("button").focus();
  }

  settings.addEventListener("click", () => {
    document.querySelector(".consent-banner")?.remove();
    showChoice(true);
  });
  if (savedConsent === "granted") loadAnalytics();
  else if (savedConsent !== "denied") showChoice(false);

  // Keep the choice in sync across open pages and back/forward cache restores.
  function syncChoice() {
    const current = readConsent();
    if (current === savedConsent) return;
    savedConsent = current;
    document.querySelector(".consent-banner")?.remove();
    if (current === "granted") loadAnalytics();
    else stopAnalytics();
    if (!current) showChoice(false);
  }
  window.addEventListener("storage", syncChoice);
  window.addEventListener("pageshow", event => { if (event.persisted) syncChoice(); });

  const revealItems = document.querySelectorAll("[data-reveal]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    revealItems.forEach((item) => observer.observe(item));
  }

  document.addEventListener("click", (event) => {
    if (!analyticsActive) return;
    const link = event.target.closest("a");
    if (!link) return;
    if (link.dataset.contact) {
      const feedback = link.dataset.contact === "feedback";
      window.gtag("event", feedback ? "feedback_click" : "contact_click", {
        contact_method: link.protocol === "mailto:" ? "email" : "phone",
        page_language: language,
        event_label: link.dataset.contact,
        transport_type: "beacon"
      });
    } else if (link.closest(".work-card, .service-item, .content-card, .resource-item")) {
      const type = link.closest(".work-card") ? "project" : link.closest(".resource-item") ? "guide" : "service";
      window.gtag("event", "select_content", {
        content_type: type,
        content_id: link.pathname,
        page_language: language
      });
    }
  });

})();
