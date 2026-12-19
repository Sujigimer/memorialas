(function () {
  const consentKey = "memorialas-analytics-consent";
  const language = document.body.dataset.lang || "lt";
  const privacyPath = document.body.dataset.privacyPath || "/privatumo-politika/";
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

  function loadAnalytics() {
    const measurementId = "G-GWQ008PKQL";
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    window.gtag("js", new Date());
    window.gtag("config", measurementId, { anonymize_ip: true });
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.appendChild(tag);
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

  const savedConsent = readConsent();
  if (savedConsent === "granted") {
    loadAnalytics();
  } else if (savedConsent !== "denied") {
    const copy = consentCopy[language] || consentCopy.lt;
    const banner = document.createElement("aside");
    banner.className = "consent-banner";
    banner.setAttribute("aria-label", copy.label);
    banner.innerHTML = `<p>${copy.text} <a href="${privacyPath}">${copy.privacy}</a></p>
      <div>
        <button type="button" data-consent="denied">${copy.reject}</button>
        <button type="button" class="consent-banner__accept" data-consent="granted">${copy.accept}</button>
      </div>`;
    document.querySelector("main > :first-child").after(banner);

    banner.querySelectorAll("[data-consent]").forEach((button) => {
      button.addEventListener("click", () => {
        const value = button.dataset.consent;
        storeConsent(value);
        if (value === "granted") loadAnalytics();
        banner.remove();
      });
    });
  }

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

  document.querySelectorAll("[data-contact]").forEach((link) => {
    link.addEventListener("click", () => {
      if (typeof window.gtag === "function") {
        window.gtag("event", "contact_click", {
          event_category: "lead",
          contact_method: link.protocol === "mailto:" ? "email" : "phone",
          page_language: language,
          event_label: link.dataset.contact || "phone",
          transport_type: "beacon"
        });
      }
    });
  });

})();
