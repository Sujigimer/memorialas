import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { guides, projectDetails, services, trustPages, ui } from "./seo-content.mjs";

const languages = ["lt", "en", "ru", "pl"];
const publishedDate = "2026-07-14";
const modifiedDate = "2026-08-03";
const assetVersion = "20260715-1";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function routeParts(routes, lang) {
  return routes[lang].path.split("/").filter(Boolean);
}

function makePath(routes, lang, ...parts) {
  return `/${[...routeParts(routes, lang), ...parts.filter(Boolean)].join("/")}/`.replace("//", "/");
}

export function getServiceIndexPath(routes, lang) {
  return makePath(routes, lang, ui[lang].paths.services);
}

export function getServicePath(routes, lang, index) {
  return makePath(routes, lang, ui[lang].paths.services, services[lang][index].slug);
}

export function getWorksIndexPath(routes, lang) {
  return makePath(routes, lang, ui[lang].paths.works);
}

export function getProjectPath(routes, lang, index) {
  return makePath(routes, lang, ui[lang].paths.works, projectDetails[lang][index].slug);
}

export function getGuidesIndexPath(routes, lang) {
  return makePath(routes, lang, ui[lang].paths.guides);
}

export function getGuidePath(routes, lang, index) {
  return makePath(routes, lang, ui[lang].paths.guides, guides[lang][index].slug);
}

export function getTrustPath(routes, lang, key) {
  return makePath(routes, lang, ui[lang].paths[key]);
}

export function getHomeProjectPath(routes, lang, index) {
  return getProjectPath(routes, lang, index);
}

export function getHomeServicePath(routes, lang, homeIndex) {
  const serviceMap = [0, 1, 3, 4];
  return getServicePath(routes, lang, serviceMap[homeIndex]);
}

export function getHomeResources(routes, lang) {
  return guides[lang].slice(0, 3).map((guide, index) => ({
    title: guide.title,
    description: guide.description,
    path: getGuidePath(routes, lang, index)
  }));
}

export function getExtraHomeService(routes, lang) {
  const service = services[lang][2];
  return { title: service.title, text: service.description, path: getServicePath(routes, lang, 2) };
}

export function getHomeLinkSet(routes, lang) {
  return {
    works: getWorksIndexPath(routes, lang),
    services: getServiceIndexPath(routes, lang),
    guides: getGuidesIndexPath(routes, lang),
    about: getTrustPath(routes, lang, "about"),
    contact: getTrustPath(routes, lang, "contact"),
    privacy: getTrustPath(routes, lang, "privacy")
  };
}

function getWork(homeContent, lang, index) {
  return projectDetails[lang][index].extra ?? homeContent[lang].works[index];
}

function projectImage(homeContent, lang, index) {
  return getWork(homeContent, lang, index).file;
}

function languageName(lang) {
  return { lt: "Lietuva", en: "Lithuania", ru: "Литва", pl: "Litwa" }[lang];
}

function groupPaths(routes, kind, index) {
  return Object.fromEntries(
    languages.map((lang) => {
      if (kind === "serviceIndex") return [lang, getServiceIndexPath(routes, lang)];
      if (kind === "service") return [lang, getServicePath(routes, lang, index)];
      if (kind === "worksIndex") return [lang, getWorksIndexPath(routes, lang)];
      if (kind === "project") return [lang, getProjectPath(routes, lang, index)];
      if (kind === "guidesIndex") return [lang, getGuidesIndexPath(routes, lang)];
      if (kind === "guide") return [lang, getGuidePath(routes, lang, index)];
      return [lang, getTrustPath(routes, lang, kind)];
    })
  );
}

export function getContentPageGroups(routes) {
  return [
    { kind: "serviceIndex", paths: groupPaths(routes, "serviceIndex") },
    ...services.lt.map((_, index) => ({ kind: "service", index, paths: groupPaths(routes, "service", index) })),
    { kind: "worksIndex", paths: groupPaths(routes, "worksIndex") },
    ...projectDetails.lt.map((_, index) => ({ kind: "project", index, paths: groupPaths(routes, "project", index) })),
    { kind: "guidesIndex", paths: groupPaths(routes, "guidesIndex") },
    ...guides.lt.map((_, index) => ({ kind: "guide", index, paths: groupPaths(routes, "guide", index) })),
    ...["about", "contact", "privacy"].map((kind) => ({ kind, paths: groupPaths(routes, kind) }))
  ];
}

function alternateLinks(siteUrl, routes, paths) {
  return `${languages
    .map((lang) => `<link rel="alternate" hreflang="${routes[lang].htmlLang}" href="${siteUrl}${paths[lang]}" />`)
    .join("\n    ")}\n    <link rel="alternate" hreflang="x-default" href="${siteUrl}${paths.lt}" />`;
}

function languageSwitcher(routes, currentLang, paths) {
  return `<nav class="language-switcher" aria-label="${escapeHtml(ui[currentLang].nav.guides)}">
        ${languages
          .map((lang) => {
            const current = lang === currentLang ? ' aria-current="page"' : "";
            return `<a href="${paths[lang]}" hreflang="${routes[lang].htmlLang}" lang="${routes[lang].htmlLang}"${current}>${routes[lang].label}</a>`;
          })
          .join("\n        ")}
      </nav>`;
}

function organizationSchema(siteUrl, phoneRaw, email, image) {
  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Memorialas",
    url: `${siteUrl}/`,
    telephone: phoneRaw,
    email,
    logo: `${siteUrl}/favicon.svg`,
    image: `${siteUrl}/assets/images/${image}`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: phoneRaw,
      email,
      contactType: "customer service",
      availableLanguage: ["Lithuanian", "English", "Russian", "Polish"]
    }
  };
}

function breadcrumbSchema(siteUrl, crumbs) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: `${siteUrl}${crumb.path}`
    }))
  };
}

function makeSchema({ kind, page, siteUrl, phoneRaw, email, image, canonical, crumbs, lang }) {
  const graph = [organizationSchema(siteUrl, phoneRaw, email, image), breadcrumbSchema(siteUrl, crumbs)];

  if (kind === "service") {
    graph.push({
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: page.title,
      description: page.description,
      url: canonical,
      image: `${siteUrl}/assets/images/${image}`,
      areaServed: { "@type": "Country", name: languageName(lang) },
      provider: { "@id": `${siteUrl}/#organization` }
    });
  } else if (kind === "guide" || kind === "project") {
    graph.push({
      "@type": "Article",
      "@id": `${canonical}#article`,
      headline: page.title,
      description: page.description,
      image: `${siteUrl}/assets/images/${image}`,
      datePublished: publishedDate,
      dateModified: modifiedDate,
      inLanguage: lang,
      author: { "@id": `${siteUrl}/#organization` },
      publisher: { "@id": `${siteUrl}/#organization` },
      mainEntityOfPage: canonical
    });
  } else {
    const type = kind === "about" ? "AboutPage" : kind === "contact" ? "ContactPage" : kind === "privacy" ? "WebPage" : "CollectionPage";
    graph.push({
      "@type": type,
      "@id": `${canonical}#page`,
      name: page.title,
      description: page.description,
      url: canonical,
      inLanguage: lang,
      isPartOf: { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "Memorialas", url: `${siteUrl}/` }
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

function pageHead({ siteUrl, routes, lang, paths, page, image, kind, schema }) {
  const canonical = `${siteUrl}${paths[lang]}`;
  return `<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(page.metaTitle)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="theme-color" content="#14110f" />
    <link rel="canonical" href="${canonical}" />
    ${alternateLinks(siteUrl, routes, paths)}
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="preload" href="/assets/images/${image}" as="image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&family=Noto+Serif+Display:wght@500;600;700&display=swap" rel="stylesheet" />
    <meta property="og:type" content="${kind === "guide" || kind === "project" ? "article" : "website"}" />
    <meta property="og:locale" content="${routes[lang].ogLocale}" />
    <meta property="og:site_name" content="Memorialas" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${siteUrl}/assets/images/${image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        wait_for_update: 500
      });
      gtag("js", new Date());
      gtag("config", "G-GWQ008PKQL", { anonymize_ip: true });
    </script>
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-GWQ008PKQL"></script>
    <link rel="stylesheet" href="/styles.css?v=${assetVersion}" />
    <script type="application/ld+json">${JSON.stringify(schema)}</script>
  </head>`;
}

function siteHeader(routes, lang, paths, phoneRaw, phonePretty, email) {
  const links = getHomeLinkSet(routes, lang);
  return `<header class="site-header">
      <a class="brand" href="${routes[lang].path}" aria-label="Memorialas">
        <span class="brand__mark">M</span>
        <span class="brand__name">Memorialas</span>
      </a>
      <nav class="nav" aria-label="${escapeHtml(ui[lang].nav.services)}">
        <a href="${links.works}">${escapeHtml(ui[lang].nav.works)}</a>
        <a href="${links.services}">${escapeHtml(ui[lang].nav.services)}</a>
        <a href="${links.guides}">${escapeHtml(ui[lang].nav.guides)}</a>
        <a href="${links.about}">${escapeHtml(ui[lang].nav.about)}</a>
      </nav>
      ${languageSwitcher(routes, lang, paths)}
      <div class="header-contacts">
        <a class="header-email" href="mailto:${email}" data-contact="header-email">${email}</a>
        <a class="header-call" href="tel:${phoneRaw}" data-contact="header">${phonePretty}</a>
      </div>
    </header>`;
}

function breadcrumbs(crumbs) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">
        <ol>${crumbs
          .map((crumb, index) => `<li>${index === crumbs.length - 1 ? `<span aria-current="page">${escapeHtml(crumb.label)}</span>` : `<a href="${crumb.path}">${escapeHtml(crumb.label)}</a>`}</li>`)
          .join("")}</ol>
      </nav>`;
}

function pageHero(page, work, eyebrow, crumbs) {
  return `<section class="page-hero" aria-labelledby="page-title">
        <img src="/assets/images/${work.file}" width="${work.width}" height="${work.height}" alt="${escapeHtml(work.alt)}" fetchpriority="high" />
        <div class="page-hero__shade" aria-hidden="true"></div>
        <div class="page-hero__content" data-reveal>
          ${breadcrumbs(crumbs)}
          <p class="eyebrow">${escapeHtml(eyebrow)}</p>
          <h1 id="page-title">${escapeHtml(page.title)}</h1>
          <p>${escapeHtml(page.lead)}</p>
        </div>
      </section>`;
}

function renderList(items) {
  return `<ul class="editorial-list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function renderTextSections(sections) {
  return sections
    .map(
      (section) => `<section class="article-section" data-reveal>
              <h2>${escapeHtml(section.title)}</h2>
              ${section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("\n              ")}
              ${section.bullets ? renderList(section.bullets) : ""}
            </section>`
    )
    .join("\n");
}

function projectCard(routes, homeContent, lang, index) {
  const work = getWork(homeContent, lang, index);
  return `<article class="work-card" data-reveal>
          <a href="${getProjectPath(routes, lang, index)}" aria-label="${escapeHtml(work.title)}">
            <figure><img src="/assets/images/${work.file}" width="${work.width}" height="${work.height}" loading="lazy" alt="${escapeHtml(work.alt)}" /></figure>
            <div class="work-card__body">
              <p class="work-card__type">${escapeHtml(work.type)}</p>
              <h3>${escapeHtml(work.title)}</h3>
              <p>${escapeHtml(work.text)}</p>
              <span class="text-link">${escapeHtml(ui[lang].viewProject)}</span>
            </div>
          </a>
        </article>`;
}

function serviceCard(routes, lang, index) {
  const service = services[lang][index];
  return `<article class="content-card" data-reveal>
          <p class="content-card__number">${String(index + 1).padStart(2, "0")}</p>
          <h2>${escapeHtml(service.title)}</h2>
          <p>${escapeHtml(service.lead)}</p>
          <a class="text-link" href="${getServicePath(routes, lang, index)}">${escapeHtml(ui[lang].viewService)}</a>
        </article>`;
}

function guideCard(routes, lang, index) {
  const guide = guides[lang][index];
  return `<article class="resource-item" data-reveal>
          <p class="eyebrow">${escapeHtml(ui[lang].guidesEyebrow)}</p>
          <div class="resource-item__title">
            <h2>${escapeHtml(guide.title)}</h2>
            <a class="text-link" href="${getGuidePath(routes, lang, index)}">${escapeHtml(ui[lang].readMore)}</a>
          </div>
          <p class="resource-item__summary">${escapeHtml(guide.description)}</p>
        </article>`;
}

function contactCta(lang, phoneRaw, phonePretty, email) {
  return `<section class="article-cta" data-reveal>
          <div>
            <p class="eyebrow">${escapeHtml(ui[lang].contactEyebrow)}</p>
            <h2>${escapeHtml(ui[lang].ctaTitle)}</h2>
            <p>${escapeHtml(ui[lang].ctaText)}</p>
          </div>
          <div class="contact-actions">
            <a class="button button--light" href="tel:${phoneRaw}" data-contact="article-phone">${escapeHtml(ui[lang].call)} · ${phonePretty}</a>
            <a class="button button--ghost" href="mailto:${email}" data-contact="article-email">${escapeHtml(ui[lang].email)} · ${email}</a>
          </div>
        </section>`;
}

function renderServiceIndex(routes, lang) {
  return `<section class="section section--editorial">
        <div class="section__inner">
          <div class="content-grid content-grid--services">${services[lang].map((_, index) => serviceCard(routes, lang, index)).join("\n")}</div>
        </div>
      </section>`;
}

function renderService(routes, homeContent, lang, index, phoneRaw, phonePretty, email) {
  const page = services[lang][index];
  const related = [page.image, (page.image + 1) % 7, (page.image + 3) % 7];
  return `<section class="section section--editorial">
        <div class="section__inner article-layout">
          <div class="article-body">
            ${page.intro.map((paragraph) => `<p class="article-intro">${escapeHtml(paragraph)}</p>`).join("\n")}
            <section class="article-section" data-reveal><h2>${escapeHtml(ui[lang].scopeTitle)}</h2>${renderList(page.scope)}</section>
            <section class="article-section" data-reveal><h2>${escapeHtml(ui[lang].decisionsTitle)}</h2>${renderList(page.decisions)}</section>
          </div>
          <aside class="article-aside" data-reveal>
            <h2>${escapeHtml(ui[lang].startTitle)}</h2>
            ${renderList(ui[lang].startItems)}
            <a class="text-link" href="mailto:${email}" data-contact="service-aside-email">${email}</a>
          </aside>
        </div>
      </section>
      <section class="section">
        <div class="section__inner">
          <div class="section-heading"><p class="eyebrow">${escapeHtml(ui[lang].processTitle)}</p><h2>${escapeHtml(homeContent[lang].processTitle)}</h2></div>
          <ol class="process-list">${homeContent[lang].process.map((step, stepIndex) => `<li data-reveal><span>${stepIndex + 1}</span><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p></li>`).join("")}</ol>
        </div>
      </section>
      <section class="section section--faq">
        <div class="section__inner two-column">
          <div><p class="eyebrow">FAQ</p><h2>${escapeHtml(ui[lang].faqTitle)}</h2></div>
          <div class="faq-list">${page.faq.map((item) => `<details><summary>${escapeHtml(item.q)}</summary><p>${escapeHtml(item.a)}</p></details>`).join("")}</div>
        </div>
      </section>
      <section class="section section--catalog"><div class="section__inner"><div class="section-heading"><p class="eyebrow">${escapeHtml(ui[lang].worksEyebrow)}</p><h2>${escapeHtml(ui[lang].relatedTitle)}</h2></div><div class="catalog-grid">${related.map((projectIndex) => projectCard(routes, homeContent, lang, projectIndex)).join("")}</div></div></section>
      ${contactCta(lang, phoneRaw, phonePretty, email)}`;
}

function renderWorksIndex(routes, homeContent, lang) {
  return `<section class="section section--catalog"><div class="section__inner"><div class="catalog-grid">${projectDetails[lang].map((_, index) => projectCard(routes, homeContent, lang, index)).join("")}</div></div></section>`;
}

function renderProject(routes, homeContent, lang, index, phoneRaw, phonePretty, email) {
  const detail = projectDetails[lang][index];
  const service = services[lang][detail.serviceIndex];
  const related = [0, 1, 2, 3, 4, 5, 6].filter((item) => item !== index).slice(0, 3);
  return `<section class="section section--editorial">
        <div class="section__inner article-layout">
          <div class="article-body">
            <p class="article-intro">${escapeHtml(detail.overview)}</p>
            <section class="article-section" data-reveal><h2>${escapeHtml(ui[lang].projectFeatures)}</h2>${renderList(detail.features)}</section>
            <section class="article-section" data-reveal><h2>${escapeHtml(ui[lang].projectConsider)}</h2><p>${escapeHtml(detail.consider)}</p></section>
          </div>
          <aside class="article-aside" data-reveal>
            <p class="eyebrow">${escapeHtml(ui[lang].servicesEyebrow)}</p>
            <h2>${escapeHtml(service.title)}</h2>
            <p>${escapeHtml(service.description)}</p>
            <a class="text-link" href="${getServicePath(routes, lang, detail.serviceIndex)}">${escapeHtml(ui[lang].viewService)}</a>
          </aside>
        </div>
      </section>
      <section class="section section--catalog"><div class="section__inner"><div class="section-heading"><h2>${escapeHtml(ui[lang].relatedTitle)}</h2></div><div class="catalog-grid">${related.map((projectIndex) => projectCard(routes, homeContent, lang, projectIndex)).join("")}</div></div></section>
      ${contactCta(lang, phoneRaw, phonePretty, email)}`;
}

function renderGuidesIndex(routes, lang) {
  return `<section class="section section--editorial"><div class="section__inner resource-list">${guides[lang].map((_, index) => guideCard(routes, lang, index)).join("\n")}</div></section>`;
}

function renderGuide(routes, lang, index, phoneRaw, phonePretty, email) {
  const page = guides[lang][index];
  const relatedServices = [index % 5, (index + 2) % 5];
  return `<section class="section section--editorial">
        <div class="section__inner article-layout">
          <article class="article-body">${renderTextSections(page.sections)}</article>
          <aside class="article-aside" data-reveal><h2>${escapeHtml(ui[lang].startTitle)}</h2>${renderList(ui[lang].startItems)}</aside>
        </div>
      </section>
      <section class="section"><div class="section__inner"><div class="section-heading"><p class="eyebrow">${escapeHtml(ui[lang].servicesEyebrow)}</p><h2>${escapeHtml(ui[lang].relatedTitle)}</h2></div><div class="content-grid">${relatedServices.map((serviceIndex) => serviceCard(routes, lang, serviceIndex)).join("")}</div></div></section>
      ${contactCta(lang, phoneRaw, phonePretty, email)}`;
}

function renderTrust(routes, lang, kind, page, phoneRaw, phonePretty, email) {
  const contactPanel = kind === "contact" ? `<section class="direct-contact" data-reveal><a href="tel:${phoneRaw}" data-contact="contact-page"><span>${escapeHtml(ui[lang].call)}</span><strong>${phonePretty}</strong></a><a href="mailto:${email}" data-contact="contact-page-email"><span>${escapeHtml(ui[lang].email)}</span><strong>${email}</strong></a></section>` : "";
  return `<section class="section section--editorial"><div class="section__inner article-layout"><article class="article-body">${renderTextSections(page.sections)}</article><aside class="article-aside" data-reveal>${contactPanel || `<p class="eyebrow">Memorialas</p><h2>${escapeHtml(ui[lang].ctaTitle)}</h2><p>${escapeHtml(ui[lang].ctaText)}</p><a class="text-link" href="${getTrustPath(routes, lang, "contact")}">${escapeHtml(ui[lang].email)}</a>`}</aside></div></section>${kind === "privacy" ? "" : contactCta(lang, phoneRaw, phonePretty, email)}`;
}

function pageFooter(routes, lang, phoneRaw, phonePretty, email) {
  const links = getHomeLinkSet(routes, lang);
  return `<footer class="site-footer site-footer--rich">
      <div class="site-footer__brand">
        <strong>Memorialas</strong>
        <p>${escapeHtml(ui[lang].ctaText)}</p>
        <a class="site-footer__credit" href="https://nordhub.lt" target="_blank" rel="noopener" aria-label="Sukurta Nordhub MB">
          <img src="/assets/images/nordhub-logo.png" width="300" height="244" loading="lazy" alt="" />
          <span>Sukurta Nordhub MB</span>
        </a>
      </div>
      <nav class="site-footer__links" aria-label="Footer">
        <a href="${links.services}">${escapeHtml(ui[lang].nav.services)}</a>
        <a href="${links.works}">${escapeHtml(ui[lang].nav.works)}</a>
        <a href="${links.guides}">${escapeHtml(ui[lang].nav.guides)}</a>
        <a href="${links.about}">${escapeHtml(ui[lang].nav.about)}</a>
        <a href="${links.privacy}">${escapeHtml(trustPages[lang].privacy.title)}</a>
      </nav>
      <div class="site-footer__contact"><a href="tel:${phoneRaw}" data-contact="footer-small">${phonePretty}</a><a href="mailto:${email}" data-contact="email-footer">${email}</a><a href="${routes[lang].path}">memorialas.lt</a></div>
    </footer>`;
}

function pageData(homeContent, lang, group) {
  if (group.kind === "serviceIndex") return { title: ui[lang].index.servicesTitle, metaTitle: `${ui[lang].index.servicesTitle} | Memorialas`, description: ui[lang].index.servicesLead, lead: ui[lang].index.servicesLead, eyebrow: ui[lang].servicesEyebrow, imageIndex: 0 };
  if (group.kind === "service") return { ...services[lang][group.index], eyebrow: ui[lang].servicesEyebrow, imageIndex: services[lang][group.index].image };
  if (group.kind === "worksIndex") return { title: ui[lang].index.worksTitle, metaTitle: `${ui[lang].index.worksTitle} | Memorialas`, description: ui[lang].index.worksLead, lead: ui[lang].index.worksLead, eyebrow: ui[lang].worksEyebrow, imageIndex: 6 };
  if (group.kind === "project") {
    const work = getWork(homeContent, lang, group.index);
    return { title: work.title, metaTitle: `${work.title} | Memorialas`, description: projectDetails[lang][group.index].overview, lead: work.text, eyebrow: work.type, imageIndex: group.index };
  }
  if (group.kind === "guidesIndex") return { title: ui[lang].index.guidesTitle, metaTitle: `${ui[lang].index.guidesTitle} | Memorialas`, description: ui[lang].index.guidesLead, lead: ui[lang].index.guidesLead, eyebrow: ui[lang].guidesEyebrow, imageIndex: 1 };
  if (group.kind === "guide") return { ...guides[lang][group.index], eyebrow: ui[lang].guidesEyebrow, imageIndex: guides[lang][group.index].image };
  return { ...trustPages[lang][group.kind], eyebrow: group.kind === "contact" ? ui[lang].contactEyebrow : "Memorialas", imageIndex: group.kind === "contact" ? 5 : group.kind === "privacy" ? 0 : 6 };
}

function crumbData(routes, lang, group, page) {
  const crumbs = [{ label: ui[lang].home, path: routes[lang].path }];
  if (group.kind === "service") crumbs.push({ label: ui[lang].nav.services, path: getServiceIndexPath(routes, lang) });
  if (group.kind === "project") crumbs.push({ label: ui[lang].nav.works, path: getWorksIndexPath(routes, lang) });
  if (group.kind === "guide") crumbs.push({ label: ui[lang].nav.guides, path: getGuidesIndexPath(routes, lang) });
  crumbs.push({ label: page.title, path: group.paths[lang] });
  return crumbs;
}

function renderContent({ routes, homeContent, lang, group, phoneRaw, phonePretty, email }) {
  if (group.kind === "serviceIndex") return renderServiceIndex(routes, lang);
  if (group.kind === "service") return renderService(routes, homeContent, lang, group.index, phoneRaw, phonePretty, email);
  if (group.kind === "worksIndex") return renderWorksIndex(routes, homeContent, lang);
  if (group.kind === "project") return renderProject(routes, homeContent, lang, group.index, phoneRaw, phonePretty, email);
  if (group.kind === "guidesIndex") return renderGuidesIndex(routes, lang);
  if (group.kind === "guide") return renderGuide(routes, lang, group.index, phoneRaw, phonePretty, email);
  return renderTrust(routes, lang, group.kind, trustPages[lang][group.kind], phoneRaw, phonePretty, email);
}

function renderPage({ siteUrl, routes, homeContent, lang, group, phoneRaw, phonePretty, email }) {
  const page = pageData(homeContent, lang, group);
  const work = getWork(homeContent, lang, page.imageIndex);
  const image = work.file;
  const crumbs = crumbData(routes, lang, group, page);
  const canonical = `${siteUrl}${group.paths[lang]}`;
  const schema = makeSchema({ kind: group.kind, page, siteUrl, phoneRaw, email, image, canonical, crumbs, lang });
  const privacyPath = getTrustPath(routes, lang, "privacy");

  return `<!doctype html>
<html lang="${routes[lang].htmlLang}">
  ${pageHead({ siteUrl, routes, lang, paths: group.paths, page, image, kind: group.kind, schema })}
  <body data-lang="${lang}" data-privacy-path="${privacyPath}">
    ${siteHeader(routes, lang, group.paths, phoneRaw, phonePretty, email)}
    <main>
      ${pageHero(page, work, page.eyebrow, crumbs)}
      ${renderContent({ routes, homeContent, lang, group, phoneRaw, phonePretty, email })}
    </main>
    ${pageFooter(routes, lang, phoneRaw, phonePretty, email)}
    <script src="/script.js?v=${assetVersion}" defer></script>
  </body>
</html>`;
}

function writePath(rootDir, path, html) {
  const targetDir = join(rootDir, ...path.split("/").filter(Boolean));
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "index.html"), html, "utf8");
}

export function buildContentPages({ rootDir, siteUrl, routes, homeContent, phoneRaw, phonePretty, email }) {
  const groups = getContentPageGroups(routes);
  for (const group of groups) {
    for (const lang of languages) {
      writePath(rootDir, group.paths[lang], renderPage({ siteUrl, routes, homeContent, lang, group, phoneRaw, phonePretty, email }));
    }
  }
  return groups;
}
