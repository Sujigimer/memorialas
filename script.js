(function () {
  const consentKey = "memorialas-analytics-consent";
  const language = document.body.dataset.lang || "lt";
  const privacyPath = document.body.dataset.privacyPath || "/privatumo-politika/";
  const consentCopy = {
    lt: {
      text: "Naudojame analitiką, kad suprastume, kurie puslapiai yra naudingi. Galite sutikti arba tęsti be analitikos.",
      accept: "Sutinku",
      reject: "Be analitikos",
      privacy: "Privatumo informacija",
      label: "Analitikos pasirinkimas"
    },
    en: {
      text: "We use analytics to understand which pages are useful. You can accept or continue without analytics.",
      accept: "Accept",
      reject: "Without analytics",
      privacy: "Privacy information",
      label: "Analytics choice"
    },
    ru: {
      text: "Мы используем аналитику, чтобы понимать, какие страницы полезны. Можно согласиться или продолжить без аналитики.",
      accept: "Согласен",
      reject: "Без аналитики",
      privacy: "Конфиденциальность",
      label: "Выбор аналитики"
    },
    pl: {
      text: "Używamy analityki, aby sprawdzać, które strony są przydatne. Możesz zaakceptować lub kontynuować bez analityki.",
      accept: "Akceptuję",
      reject: "Bez analityki",
      privacy: "Informacje o prywatności",
      label: "Wybór analityki"
    }
  };

  function updateConsent(value) {
    if (typeof window.gtag !== "function") {
      return;
    }

    const granted = value === "granted" ? "granted" : "denied";
    window.gtag("consent", "update", {
      analytics_storage: granted,
      ad_storage: granted,
      ad_user_data: granted,
      ad_personalization: granted
    });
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
  if (savedConsent === "granted" || savedConsent === "denied") {
    updateConsent(savedConsent);
  } else {
    const copy = consentCopy[language] || consentCopy.lt;
    const banner = document.createElement("aside");
    banner.className = "consent-banner";
    banner.setAttribute("aria-label", copy.label);
    banner.innerHTML = `<p>${copy.text} <a href="${privacyPath}">${copy.privacy}</a></p>
      <div>
        <button type="button" data-consent="denied">${copy.reject}</button>
        <button type="button" class="consent-banner__accept" data-consent="granted">${copy.accept}</button>
      </div>`;
    document.body.appendChild(banner);

    banner.querySelectorAll("[data-consent]").forEach((button) => {
      button.addEventListener("click", () => {
        const value = button.dataset.consent;
        storeConsent(value);
        updateConsent(value);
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
          event_label: link.dataset.contact || "phone",
          transport_type: "beacon"
        });
      }
    });
  });

})();
