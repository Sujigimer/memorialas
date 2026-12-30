import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { guides, projectDetails, services, trustPages, ui } from "./seo-content.mjs";

const languages = ["lt", "en", "ru", "pl"];
// Original static publication batches, in Lithuania's local time. Rebuilds must not refresh dates.
const publishedDate = "2026-07-14T10:56:20+03:00";
const portfolioRevision = "2026-12-19T17:08:30+02:00";
const guideRevision = "2026-12-30T12:13:22+02:00";
export const assetVersion = "20261230-2";
export const portfolioOrder = [7, 9, 5, 8, 11, 0, 10, 1, 6, 3, 2, 4];
const projectsByService = [[9, 6, 8], [11, 10, 1], [7, 2, 11], [8, 0, 5], [3, 1, 4]];
const guideByService = [1, 0, 3, 4, 1];
const nextService = [1, 4, 3, 0, 1];

export function photoTag({ file, width, height, alt }, sizes, eager = false, className = "") {
  const base = "/assets/images/";
  return `<img${className ? ` class="${className}"` : ""} src="${base}${file}" srcset="${base}small/${file} 560w, ${base}${file} ${width}w" sizes="${sizes}" width="${width}" height="${height}" alt="${escapeHtml(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} />`;
}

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

export function getHomeServicePath(routes, lang, homeIndex) {
  const serviceMap = [0, 1, 3, 4];
  return getServicePath(routes, lang, serviceMap[homeIndex]);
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

function pagePhoto(homeContent, lang, group, page) {
  if (group.kind === "service" && group.index === 4) {
    return {
      file: "juodo-granito-paminklas-su-kryziumi.webp", width: 800, height: 533,
      alt: {
        lt: "Juodo granito paminklas su auksiniu saulės kryžiumi",
        en: "Black granite memorial with a golden sun cross",
        ru: "Памятник из чёрного гранита с золотым солнечным крестом",
        pl: "Pomnik z czarnego granitu ze złotym krzyżem słonecznym"
      }[lang]
    };
  }
  return getWork(homeContent, lang, page.imageIndex);
}

function pageImages(homeContent, lang, group, page) {
  const sections = page.example ? [page.example] : page.sections ?? [];
  const photos = [pagePhoto(homeContent, lang, group, page), page.secondPhoto,
    ...sections.map(section => section.photo ?? (section.project != null && getWork(homeContent, lang, section.project)))];
  if (group.kind === "worksIndex") photos.push(...portfolioOrder.map(index => getWork(homeContent, lang, index)));
  if (group.kind === "service") photos.push(...projectsByService[group.index].map(index => getWork(homeContent, lang, index)));
  return [...new Set(photos.filter(Boolean).map(photo => photo.file))];
}

export function sitemapImages(homeContent, lang, group) {
  if (group.kind === "home") return portfolioOrder.slice(0, 6).map(index => getWork(homeContent, lang, index).file);
  if (!["project", "guide", "service", "worksIndex"].includes(group.kind)) return [];
  const page = pageData(homeContent, lang, group);
  return pageImages(homeContent, lang, group, page);
}

export function sitemapModified(lang, group) {
  // Only bump the revision on a substantive change, never as a side effect of a build.
  const updated = ["home", "serviceIndex", "worksIndex", "project", "guide", "privacy"].includes(group.kind)
    || (lang === "lt" && ["service", "about", "contact"].includes(group.kind));
  return updated ? "2026-12-30" : "2026-12-19";
}

function collectionList(routes, homeContent, lang, kind, siteUrl) {
  let entries;
  if (kind === "worksIndex") {
    entries = portfolioOrder.map(i => [getWork(homeContent, lang, i).title, getProjectPath(routes, lang, i)]);
  } else if (kind === "guidesIndex") {
    entries = guides[lang].map((guide, i) => [guide.title, getGuidePath(routes, lang, i)]);
  } else if (kind === "serviceIndex") {
    entries = services[lang].map((service, i) => [service.title, getServicePath(routes, lang, i)]);
  } else {
    return undefined;
  }
  return {
    "@type": "ItemList",
    itemListElement: entries.map(([name, path], i) => ({
      "@type": "ListItem", position: i + 1, name, url: siteUrl + path
    }))
  };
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
  return `<nav class="language-switcher" aria-label="${escapeHtml({ lt: "Kalba", en: "Language", pl: "Język", ru: "Язык" }[currentLang])}">
        ${languages
          .map((lang) => {
            const current = lang === currentLang ? ' aria-current="page"' : "";
            return `<a href="${paths[lang]}" hreflang="${routes[lang].htmlLang}" lang="${routes[lang].htmlLang}"${current}>${routes[lang].label}</a>`;
          })
          .join("\n        ")}
      </nav>`;
}

export function organizationSchema(siteUrl, phoneRaw, email, lang, routes) {
  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Memorialas",
    url: `${siteUrl}/`,
    telephone: phoneRaw,
    email,
    logo: `${siteUrl}/favicon.svg`,
    image: `${siteUrl}/assets/images/kapaviete-su-angelu.webp`,
    areaServed: { "@type": "Country", name: languageName(lang) },
    contactPoint: {
      "@type": "ContactPoint",
      url: siteUrl + getTrustPath(routes, lang, "contact"),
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

function makeSchema({ group, homeContent, page, siteUrl, phoneRaw, email, work, canonical, crumbs, lang, collection, routes }) {
  const { kind } = group;
  const graph = [organizationSchema(siteUrl, phoneRaw, email, lang, routes), breadcrumbSchema(siteUrl, crumbs)];

  if (kind === "service") {
    graph.push({
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: page.title,
      description: page.description,
      url: canonical,
      image: `${siteUrl}/assets/images/${work.file}`,
      areaServed: { "@type": "Country", name: languageName(lang) },
      provider: { "@id": `${siteUrl}/#organization` }
    });
  } else if (kind === "guide" || kind === "project") {
    graph.push({
      "@type": "Article",
      "@id": `${canonical}#article`,
      headline: page.title,
      description: page.description,
      image: pageImages(homeContent, lang, group, page).map(file => `${siteUrl}/assets/images/${file}`),
      datePublished: page.published ?? publishedDate,
      dateModified: page.modified ?? page.published ?? portfolioRevision,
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
      ...(kind === "contact" || kind === "about" ? { about: { "@id": `${siteUrl}/#organization` } } : {}),
      mainEntity: collection,
      isPartOf: { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "Memorialas", url: `${siteUrl}/` }
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

function pageHead({ siteUrl, routes, lang, paths, page, work, kind, schema }) {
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
    <link rel="preload" href="/assets/fonts/noto-serif-display-latin.woff2" as="font" type="font/woff2" crossorigin />
    <meta property="og:type" content="${kind === "guide" || kind === "project" ? "article" : "website"}" />
    <meta property="og:locale" content="${routes[lang].ogLocale}" />
    <meta property="og:site_name" content="Memorialas" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${siteUrl}/assets/images/${work.file}" />
    <meta property="og:image:alt" content="${escapeHtml(work.alt)}" />
    <meta property="og:image:width" content="${work.width}" />
    <meta property="og:image:height" content="${work.height}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="stylesheet" href="/styles.css?v=${assetVersion}" />
    <script type="application/ld+json">${JSON.stringify(schema)}</script>
  </head>`;
}

// Lucide mail and phone, bundled inline for the mobile header (assets/icons/lucide-LICENSE.txt).
export function headerContacts(lang, phoneRaw, phonePretty, email) {
  const mailLabel = escapeHtml(`${ui[lang].email}: ${email}`);
  const callLabel = escapeHtml(`${ui[lang].call}: ${phonePretty}`);
  return `<div class="header-contacts">
        <a class="header-email" href="mailto:${email}" data-contact="header-email" aria-label="${mailLabel}" title="${mailLabel}">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
            <rect x="2" y="4" width="20" height="16" rx="2" />
          </svg>
          <span>${email}</span>
        </a>
        <a class="header-call" href="tel:${phoneRaw}" data-contact="header" aria-label="${callLabel}" title="${callLabel}">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
          </svg>
          <span>${phonePretty}</span>
        </a>
      </div>`;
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
      ${headerContacts(lang, phoneRaw, phonePretty, email)}
    </header>`;
}

function breadcrumbs(crumbs) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">
        <ol>${crumbs
          .map((crumb, index) => `<li>${index === crumbs.length - 1 ? `<span aria-current="page">${escapeHtml(crumb.label)}</span>` : `<a href="${crumb.path}">${escapeHtml(crumb.label)}</a>`}</li>`)
          .join("")}</ol>
      </nav>`;
}

function articleByline(article, lang) {
  if (!article) return "";
  const published = article.datePublished === article.dateModified;
  const labels = {
    lt: ["Paskelbta", "Atnaujinta"], en: ["Published", "Updated"],
    ru: ["Опубликовано", "Обновлено"], pl: ["Opublikowano", "Aktualizacja"]
  };
  const date = article.dateModified;
  const display = new Intl.DateTimeFormat(lang, { dateStyle: "long", timeZone: "Europe/Vilnius" }).format(new Date(date));
  return `<div class="article-byline">Memorialas · ${labels[lang][published ? 0 : 1]} <time datetime="${date}">${escapeHtml(display)}</time></div>`;
}

function pageHero(page, work, crumbs, isProject, byline) {
  if (isProject) {
    return `<header class="project-heading">
      <div class="section__inner">
        ${breadcrumbs(crumbs)}
        <p class="eyebrow">${escapeHtml(page.eyebrow)}</p>
        <h1>${escapeHtml(page.title)}</h1>
        ${byline}
      </div>
    </header>`;
  }
  return `<section class="page-hero" aria-labelledby="page-title">
        ${photoTag(work, "100vw", true)}
        <div class="page-hero__shade" aria-hidden="true"></div>
        <div class="page-hero__content" data-reveal>
          ${breadcrumbs(crumbs)}
          <p class="eyebrow">${escapeHtml(page.eyebrow)}</p>
          <h1 id="page-title">${escapeHtml(page.title)}</h1>
          ${byline}
          <p>${escapeHtml(page.lead)}</p>
        </div>
      </section>`;
}

function renderList(items) {
  return `<ul class="editorial-list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function projectPhoto(photo, eager = false) {
  return `<figure class="project-photo">
    <a href="/assets/images/${photo.file}">${photoTag(photo, "(max-width: 1080px) 100vw, 780px", eager)}</a>
    <figcaption>${escapeHtml(photo.alt)}</figcaption>
  </figure>`;
}

function guideLink(routes, lang, index) {
  return `<a class="text-link" href="${getGuidePath(routes, lang, index)}">${escapeHtml(guides[lang][index].title)}</a>`;
}

function renderTextSections(sections, routes, lang, homeContent) {
  return sections
    .map(
      (section) => `<section class="article-section" data-reveal>
              <h2>${escapeHtml(section.title)}</h2>
              ${section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("\n              ")}
              ${section.bullets ? renderList(section.bullets) : ""}
              ${section.photo ? projectPhoto(section.photo) : section.project != null ? projectPhoto(getWork(homeContent, lang, section.project)) : ""}
              ${section.project != null ? `<a class="text-link" href="${getProjectPath(routes, lang, section.project)}">${escapeHtml(getWork(homeContent, lang, section.project).title)}</a>` : ""}
            </section>`
    )
    .join("\n");
}

export function projectCard(routes, homeContent, lang, index, heading = "h3") {
  const work = getWork(homeContent, lang, index);
  return `<article class="work-card" data-reveal>
          <a href="${getProjectPath(routes, lang, index)}" aria-label="${escapeHtml(work.title)}">
            <figure>${photoTag(work, "(max-width: 720px) 100vw, (max-width: 1080px) 50vw, 380px")}</figure>
            <div class="work-card__body">
              <p class="work-card__type">${escapeHtml(work.type)}</p>
              <${heading}>${escapeHtml(work.title)}</${heading}>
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
          <h2><a href="${getServicePath(routes, lang, index)}">${escapeHtml(service.title)}</a></h2>
          <p>${escapeHtml(service.lead)}</p>
          <a class="text-link" href="${getServicePath(routes, lang, index)}">${escapeHtml(ui[lang].viewService)}</a>
        </article>`;
}

export function guideCard(routes, lang, index, heading = "h2") {
  const guide = guides[lang][index];
  return `<article class="resource-item" data-reveal>
          <p class="eyebrow">${escapeHtml(ui[lang].guidesEyebrow)}</p>
          <div class="resource-item__title">
            <${heading}><a href="${getGuidePath(routes, lang, index)}">${escapeHtml(guide.title)}</a></${heading}>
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
  const related = projectsByService[index];
  const other = nextService[index];
  return `<section class="section section--editorial">
        <div class="section__inner article-layout">
          <div class="article-body">
            ${page.intro.map((paragraph) => `<p class="article-intro">${escapeHtml(paragraph)}</p>`).join("\n")}
            ${page.example ? renderTextSections([page.example], routes, lang, homeContent) : ""}
            <section class="article-section" data-reveal><h2>${escapeHtml(ui[lang].scopeTitle)}</h2>${renderList(page.scope)}</section>
            <section class="article-section" data-reveal><h2>${escapeHtml(ui[lang].decisionsTitle)}</h2>${renderList(page.decisions)}</section>
          </div>
          <aside class="article-aside" data-reveal>
            <h2>${escapeHtml(ui[lang].startTitle)}</h2>
            ${renderList(ui[lang].startItems)}
            <a class="text-link" href="mailto:${email}" data-contact="service-aside-email">${email}</a>
            ${guideLink(routes, lang, guideByService[index])}
            ${lang === "lt" ? `<a class="text-link" href="${getWorksIndexPath(routes, lang)}">Granito paminklai ir antkapiai nuotraukose</a>
            <a class="text-link" href="${getServicePath(routes, lang, other)}">${escapeHtml(services.lt[other].title)}</a>
            <a class="text-link" href="${getGuidePath(routes, lang, 1)}#atmintine">Atmintinė prieš užsakant paminklą</a>` : ""}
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

function renderWorksIndex(routes, homeContent, lang, phoneRaw, phonePretty, email) {
  const selection = lang === "lt" ? `<section class="section section--editorial">
        <div class="section__inner article-layout">
          <div class="article-body">
            <section class="article-section">
              <h2>Juodas, pilkas ar rausvas granitas?</h2>
              <p>Jei norite ryškaus užrašo, palyginkite <a href="${getProjectPath(routes, lang, 1)}">juodą paminklą su šviesiomis raidėmis</a> ir <a href="${getProjectPath(routes, lang, 3)}">rausvą paminklą su portretais</a>. Ant vientiso tamsaus akmens išryškėja net plonos linijos. Margesniame granite užrašui verta palikti didesnį plotą be ornamentų.</p>
              <p>Kai svarbi pati akmens forma, verta apžiūrėti <a href="${getProjectPath(routes, lang, 11)}">dviejų dalių pilko granito paminklą</a>. Aukščio skirtumas atskiria simboliui ir vardams skirtas vietas.</p>
            </section>
            <section class="article-section">
              <h2>Kaip pritaikyti pavyzdį savo kapavietei?</h2>
              <p>Galite derinti skirtingų darbų detales. Pavyzdžiui, prie žemos plokštės su užrašu galima palikti vietos gėlėms. Atsiųskite patikusių darbų nuorodas ir kapavietės nuotrauką nuo tako. Pažymėkite, ką norėtumėte palikti iš esamos kapavietės.</p>
              <a class="text-link" href="${getServicePath(routes, lang, 1)}">Kaip vyksta paminklų gamyba</a>
            </section>
          </div>
          <aside class="article-aside">
            <h2>Renkantis paminklą</h2>
            <a class="text-link" href="${routes.lt.path}">Modernūs paminklai ir antkapiai</a>
            ${guideLink(routes, lang, 0)}
            ${guideLink(routes, lang, 3)}
            <a class="text-link" href="${getServicePath(routes, lang, 4)}">Graviravimas ir užrašai ant paminklų</a>
          </aside>
        </div>
      </section>` : "";
  return `<section class="section section--catalog"><div class="section__inner"><div class="catalog-grid">${portfolioOrder.map(index => projectCard(routes, homeContent, lang, index, "h2")).join("")}</div></div></section>
      ${selection}
      ${contactCta(lang, phoneRaw, phonePretty, email)}`;
}

function renderProject(routes, homeContent, lang, index, phoneRaw, phonePretty, email) {
  const detail = projectDetails[lang][index];
  const service = services[lang][detail.serviceIndex];
  const candidates = new Set([...projectsByService[detail.serviceIndex], ...portfolioOrder]);
  const related = [...candidates].filter(item => item !== index).slice(0, 3);
  return `<section class="section section--editorial">
        <div class="section__inner article-layout">
          <div class="article-body">
            ${projectPhoto(getWork(homeContent, lang, index), true)}
            <p class="article-intro">${escapeHtml(detail.overview)}</p>
            <section class="article-section" data-reveal><h2>${escapeHtml(ui[lang].projectFeatures)}</h2>${renderList(detail.features)}</section>
            ${detail.secondPhoto ? projectPhoto(detail.secondPhoto) : ""}
            <section class="article-section" data-reveal><h2>${escapeHtml(ui[lang].projectConsider)}</h2><p>${escapeHtml(detail.consider)}</p></section>
          </div>
          <aside class="article-aside" data-reveal>
            <p class="eyebrow">${escapeHtml(ui[lang].servicesEyebrow)}</p>
            <h2><a href="${getServicePath(routes, lang, detail.serviceIndex)}">${escapeHtml(service.title)}</a></h2>
            <p>${escapeHtml(service.description)}</p>
            <a class="text-link" href="${getServicePath(routes, lang, detail.serviceIndex)}">${escapeHtml(ui[lang].viewService)}</a>
            ${guideLink(routes, lang, guideByService[detail.serviceIndex])}
            ${lang === "lt" ? `<a class="text-link" href="${getWorksIndexPath(routes, lang)}">Visi granito paminklų pavyzdžiai</a>` : ""}
            <a class="text-link" href="mailto:${email}?subject=${encodeURIComponent(getWork(homeContent, lang, index).title)}" data-contact="project-email">${email}</a>
          </aside>
        </div>
      </section>
      <section class="section section--catalog"><div class="section__inner"><div class="section-heading"><h2>${escapeHtml(ui[lang].relatedTitle)}</h2></div><div class="catalog-grid">${related.map((projectIndex) => projectCard(routes, homeContent, lang, projectIndex)).join("")}</div></div></section>
      ${contactCta(lang, phoneRaw, phonePretty, email)}`;
}

function renderGuidesIndex(routes, lang) {
  return `<section class="section section--editorial"><div class="section__inner resource-list">${guides[lang].map((_, index) => guideCard(routes, lang, index)).join("\n")}</div></section>`;
}

function orderChecklist(phonePretty, email) {
  return `<section class="article-section checklist" id="atmintine">
            <p class="eyebrow">Memorialas</p>
            <h2>Atmintinė prieš užsakant paminklą</h2>
            <p>Į kapines pasiimkite matavimo juostą ir telefoną. Pirmajam pokalbiui pakanka apytikslių matmenų. Prieš gamybą juos reikės patikslinti vietoje.</p>
            <h3>Kapinėse</h3>
            <ul>
              <li>Užsirašykite kapinių pavadinimą, vietovę ir kvartalą.</li>
              <li>Nufotografuokite kapavietę iš priekio ir šono. Į kadrą įtraukite taką bei visus keturis kampus.</li>
              <li>Pamatuokite atstumą tarp išorinių bortelių kraštų. Atskirai užrašykite paliekamo paminklo pagrindo plotį.</li>
              <li>Pasiteiraukite administracijos dėl leidžiamų matmenų, darbų laiko ir privažiavimo.</li>
            </ul>
            <p>Plotis ______ cm &nbsp; Ilgis ______ cm &nbsp; Pagrindo plotis ______ cm</p>
            <h3>Prieš patvirtinant užsakymą</h3>
            <ul>
              <li>Pažymėkite, kas liks vietoje ir ką reikės išvežti. Numatykite vietą gėlėms ir žvakėms.</li>
              <li>Peržiūrėkite visos plokštės raštą. Patikrinkite, ar raidės išsiskirs akmens fone.</li>
              <li>Makete atskirai perskaitykite kiekvieną vardą, pavardę ir datą. Patikrinkite lietuviškas raides bei vietą kitam įrašui.</li>
              <li>Palyginkite, ar į sąmatą įtrauktas pagrindas, graviravimas, pristatymas, montavimas ir sutvarkymas.</li>
            </ul>
            <p class="print-source">www.memorialas.lt · ${email} · ${phonePretty}</p>
            <button type="button" class="button button--ink" data-print hidden>Spausdinti atmintinę</button>
          </section>`;
}

function renderGuide(routes, homeContent, lang, index, phoneRaw, phonePretty, email) {
  const page = guides[lang][index];
  const checklist = lang === "lt" && index === 1;
  const relatedServices = lang === "lt" && [1, 3].includes(index)
    ? [1, 2]
    : [[1, 4], [0, 2], [3, 2], [0, 2], [3, 2]][index];
  return `<section class="section section--editorial">
        <div class="section__inner article-layout">
          <article class="article-body">
            ${checklist ? '<p><a class="text-link" href="#atmintine">Atmintinė prieš užsakant paminklą</a></p>' : ""}
            ${renderTextSections(page.sections, routes, lang, homeContent)}
            ${checklist ? orderChecklist(phonePretty, email) : ""}
          </article>
          <aside class="article-aside" data-reveal><h2>${escapeHtml(ui[lang].startTitle)}</h2>${renderList(ui[lang].startItems)}
            ${lang === "lt" ? `<a class="text-link" href="${getWorksIndexPath(routes, lang)}">Granito paminklai: spalvos ir formos</a>
            <a class="text-link" href="${getTrustPath(routes, lang, "contact")}">Aptarti kapavietę su „Memorialu“</a>` : ""}
          </aside>
        </div>
      </section>
      <section class="section"><div class="section__inner"><div class="section-heading"><h2>${escapeHtml(ui[lang].servicesEyebrow)}</h2></div><div class="content-grid">${relatedServices.map((serviceIndex) => serviceCard(routes, lang, serviceIndex)).join("")}</div></div></section>
      ${contactCta(lang, phoneRaw, phonePretty, email)}`;
}

function renderTrust(routes, lang, kind, page, phoneRaw, phonePretty, email) {
  const extra = lang === "lt" && kind === "contact" ? `<section class="article-section">
            <h2>Jūsų atsiliepimas</h2>
            <p>Jei jau atlikome darbus jūsų šeimai, kviečiame parašyti, kas pavyko ir ką galėtume pagerinti. Laišką gausime tik mes. Prašome neminėti artimųjų vardų ar tikslios kapo vietos.</p>
            <a class="text-link" data-contact="feedback" href="mailto:${email}?subject=Atsiliepimas%20apie%20darbus">Parašyti atsiliepimą el. paštu</a>
          </section>` : lang === "lt" && kind === "about" ? `<section class="article-section">
            <h2>Nuo ko pradėti?</h2>
            <p>Jei dar renkatės formą, peržiūrėkite <a href="${getWorksIndexPath(routes, lang)}">granito paminklų katalogą</a>. Turintiems eskizą ar nuotrauką gali praversti <a href="${getServicePath(routes, lang, 1)}">paminklo gamybos eiga</a> ir <a href="${getGuidePath(routes, lang, 3)}">paaiškinimas, kas sudaro sąmatą</a>.</p>
          </section>` : "";
  const contactPanel = kind === "contact" ? `<section class="direct-contact" data-reveal><a href="tel:${phoneRaw}" data-contact="contact-page"><span>${escapeHtml(ui[lang].call)}</span><strong>${phonePretty}</strong></a><a href="mailto:${email}" data-contact="contact-page-email"><span>${escapeHtml(ui[lang].email)}</span><strong>${email}</strong></a></section>` : "";
  return `<section class="section section--editorial"><div class="section__inner article-layout"><article class="article-body">${renderTextSections(page.sections)}${extra}</article><aside class="article-aside" data-reveal>${contactPanel || `<p class="eyebrow">Memorialas</p><h2>${escapeHtml(ui[lang].ctaTitle)}</h2><p>${escapeHtml(ui[lang].ctaText)}</p><a class="text-link" href="${getTrustPath(routes, lang, "contact")}">${escapeHtml(trustPages[lang].contact.title)}</a>`}</aside></div></section>${kind === "privacy" ? "" : contactCta(lang, phoneRaw, phonePretty, email)}`;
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
        <a href="${links.contact}">${escapeHtml(trustPages[lang].contact.title)}</a>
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
    const detail = projectDetails[lang][group.index];
    return {
      ...detail,
      modified: group.index === 0 ? portfolioRevision : detail.published,
      title: work.title,
      metaTitle: `${work.title} | Memorialas`,
      description: detail.overview,
      eyebrow: work.type,
      imageIndex: group.index
    };
  }
  if (group.kind === "guidesIndex") return { title: ui[lang].index.guidesTitle, metaTitle: `${ui[lang].index.guidesTitle} | Memorialas`, description: ui[lang].index.guidesLead, lead: ui[lang].index.guidesLead, eyebrow: ui[lang].guidesEyebrow, imageIndex: 1 };
  if (group.kind === "guide") {
    const guide = guides[lang][group.index];
    return { ...guide, modified: lang === "lt" && [0, 1, 3].includes(group.index) ? guideRevision : guide.modified,
      eyebrow: ui[lang].guidesEyebrow, imageIndex: guide.image };
  }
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
  if (group.kind === "worksIndex") return renderWorksIndex(routes, homeContent, lang, phoneRaw, phonePretty, email);
  if (group.kind === "project") return renderProject(routes, homeContent, lang, group.index, phoneRaw, phonePretty, email);
  if (group.kind === "guidesIndex") return renderGuidesIndex(routes, lang);
  if (group.kind === "guide") return renderGuide(routes, homeContent, lang, group.index, phoneRaw, phonePretty, email);
  return renderTrust(routes, lang, group.kind, trustPages[lang][group.kind], phoneRaw, phonePretty, email);
}

function renderPage({ siteUrl, routes, homeContent, lang, group, phoneRaw, phonePretty, email }) {
  const page = pageData(homeContent, lang, group);
  const work = pagePhoto(homeContent, lang, group, page);
  const collection = collectionList(routes, homeContent, lang, group.kind, siteUrl);
  const crumbs = crumbData(routes, lang, group, page);
  const canonical = `${siteUrl}${group.paths[lang]}`;
  const schema = makeSchema({ group, homeContent, page, siteUrl, phoneRaw, email, work, canonical, crumbs, lang, collection, routes });
  const byline = articleByline(schema["@graph"].find(item => item["@type"] === "Article"), lang);
  const privacyPath = getTrustPath(routes, lang, "privacy");

  return `<!doctype html>
<html lang="${routes[lang].htmlLang}">
  ${pageHead({ siteUrl, routes, lang, paths: group.paths, page, work, kind: group.kind, schema })}
  <body data-lang="${lang}" data-privacy-path="${privacyPath}">
    ${siteHeader(routes, lang, group.paths, phoneRaw, phonePretty, email)}
    <main>
      ${pageHero(page, work, crumbs, group.kind === "project", byline)}
      ${renderContent({ routes, homeContent, lang, group, phoneRaw, phonePretty, email })}
    </main>
    ${pageFooter(routes, lang, phoneRaw, phonePretty, email)}
    <script src="/script.js?v=${assetVersion}" defer></script>
  </body>
</html>`;
}

function renderNotFound(routes, phoneRaw, phonePretty, email) {
  const homes = Object.fromEntries(languages.map(lang => [lang, routes[lang].path]));
  const links = getHomeLinkSet(routes, "lt");
  return `<!doctype html>
<html lang="lt">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>Puslapis nerastas | Memorialas</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="/styles.css?v=${assetVersion}" />
  </head>
  <body>
    ${siteHeader(routes, "lt", homes, phoneRaw, phonePretty, email)}
    <main>
      <header class="project-heading">
        <div class="section__inner">
          <p class="eyebrow">404</p>
          <h1>Puslapis nerastas</h1>
        </div>
      </header>
      <div class="section section--editorial">
        <div class="section__inner">
          <p>Nuoroda pasenusi arba adresas netikslus. Kviečiame peržiūrėti mūsų darbus arba susisiekti su mumis.</p>
          <div class="contact-actions">
            <a class="button button--ink" href="${links.works}">${ui.lt.allWorks}</a>
            <a class="button" href="${links.contact}">${trustPages.lt.contact.title}</a>
          </div>
        </div>
      </div>
    </main>
    ${pageFooter(routes, "lt", phoneRaw, phonePretty, email)}
  </body>
</html>`;
}

function writePath(rootDir, path, html) {
  const targetDir = join(rootDir, ...path.split("/").filter(Boolean));
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "index.html"), html.replace(/^[ \t]+\n/gm, ""), "utf8");
}

export function buildContentPages({ rootDir, siteUrl, routes, homeContent, phoneRaw, phonePretty, email }) {
  writeFileSync(join(rootDir, "404.html"), renderNotFound(routes, phoneRaw, phonePretty, email), "utf8");
  const groups = getContentPageGroups(routes);
  for (const group of groups) {
    for (const lang of languages) {
      writePath(rootDir, group.paths[lang], renderPage({ siteUrl, routes, homeContent, lang, group, phoneRaw, phonePretty, email }));
    }
  }
  return groups;
}
