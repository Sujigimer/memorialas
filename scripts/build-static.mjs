import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildContentPages,
  getExtraHomeService,
  getHomeLinkSet,
  getHomeProjectPath,
  getHomeResources,
  getHomeServicePath
} from "./build-content-pages.mjs";
import { ui } from "./seo-content.mjs";

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const siteUrl = "https://memorialas.lt";
const phoneRaw = "+37061404368";
const phonePretty = "+370 614 04368";
const email = "info@memorialas.lt";
const assetVersion = "20260715-1";
const heroImage = "granito-kapaviete-juoda-raudona-plokste.webp";
const contactImage = "juodo-granito-antkapis-su-pilku-akcentu.webp";

const routes = {
  lt: { path: "/", dir: ".", htmlLang: "lt", ogLocale: "lt_LT", label: "LT" },
  en: { path: "/en/", dir: "en", htmlLang: "en", ogLocale: "en_US", label: "EN" },
  ru: { path: "/ru/", dir: "ru", htmlLang: "ru", ogLocale: "ru_RU", label: "RU" },
  pl: { path: "/pl/", dir: "pl", htmlLang: "pl", ogLocale: "pl_PL", label: "PL" }
};

const content = {
  lt: {
    title: "Memorialas | Modernūs antkapiai, paminklai ir kapaviečių įrengimas",
    description:
      "Memorialas kuria modernius granitinius antkapius, paminklus ir vientisas kapavietes. Individualus projektavimas, granito plokštės, graviravimas ir pagarbus įrengimas.",
    ogTitle: "Memorialas | Modernūs antkapiai ir kapaviečių įrengimas",
    ogDescription:
      "Skoningi granitiniai paminklai, antkapiai ir kapaviečių įrengimas pagal individualų projektą.",
    navLabel: "Pagrindinė navigacija",
    languageLabel: "Kalbos pasirinkimas",
    brandLabel: "Memorialas pradžia",
    nav: { works: "Darbai", services: "Paslaugos", process: "Procesas", faq: "DUK" },
    heroEyebrow: "Granitiniai antkapiai ir kapavietės",
    heroLead:
      "Šiuolaikiški paminklai, antkapiai ir pilnai įrengtos kapavietės, kuriuose santūrumas, medžiaga ir atmintis susitinka viename tiksliame sprendime.",
    callCta: "Skambinti",
    worksCta: "Peržiūrėti darbus",
    heroNoteLabel: "Paslaugos akcentas",
    heroNoteTitle: "Individualus projektas",
    heroNoteText: "Granitas, forma, užrašai, įrengimas",
    introPrimary: "Kapavietė gali būti rami, aiški ir ilgaamžė be pertekliaus.",
    introSecondary:
      "Projektuojame taip, kad vaizdas išliktų orus po metų, dešimtmečio ir kasdienėje priežiūroje.",
    aboutEyebrow: "Akmens studija",
    aboutTitle: "Modernūs antkapiai, kuriuose jaukumas susitinka su amžinybe.",
    aboutText: [
      "Memorialas kuria granitinius paminklus ir kapavietes, kurios dera su kapinių aplinka, šeimos istorija ir praktiniu priežiūros ritmu. Mūsų kryptis - švarios proporcijos, kokybiškas poliravimas, tikslus užrašas ir subtilios detalės.",
      "Dirbame su juodu, pilku, rausvu ir rudu granitu, deriname plokštes, skaldą, bortelius, kryžius, portretus, augalinius motyvus ir graviruotus elementus. Kiekvienas projektas pradedamas nuo pokalbio apie žmogų, vietą ir pageidaujamą nuotaiką."
    ],
    catalogEyebrow: "Darbų katalogas",
    catalogTitle: "Antkapiai, paminklai ir kapaviečių įrengimo pavyzdžiai",
    catalogText:
      "Žemiau - skirtingos kryptys: vientisos granito plokštės, kompoziciniai paminklai, klasikiniai kryžiai, portretai, šviesaus akmens kontrastai ir mažai priežiūros reikalaujantys kapaviečių sprendimai.",
    viewWork: "Žiūrėti darbą",
    servicesEyebrow: "Paslaugos",
    servicesTitle: "Viskas vienai ramiai, išbaigtai kapavietei",
    choiceEyebrow: "Kaip pasirinkti",
    choiceTitle: "Geras paminklas prasideda nuo proporcijos, o ne nuo ornamentų.",
    choiceText: [
      "Renkantis antkapį verta pirmiausia įvertinti kapavietės dydį, saulės kryptį, šalia esančius paminklus ir tai, kiek laiko galėsite skirti priežiūrai. Vientisos granito plokštės atrodo architektūriškai ir tvarkingai, o mišrus sprendimas su skalda ar augalais suteikia daugiau švelnumo.",
      "Užrašai turi būti skaitomi iš natūralaus atstumo. Todėl šriftą, raidžių gylį, spalvą ir religinį ar simbolinį ženklą deriname kartu su akmens faktūra, ne atskirai nuo jos."
    ],
    processEyebrow: "Procesas",
    processTitle: "Nuo pirmo skambučio iki sutvarkytos kapavietės",
    faqEyebrow: "Naudinga žinoti",
    faqTitle: "Dažniausi klausimai apie antkapius ir kapavietes",
    faqIntro:
      "Jei turite kapavietės nuotrauką ar mintį dėl stiliaus, paskambinkite. Trumpas pokalbis dažnai padeda greitai suprasti kryptį.",
    contactEyebrow: "Kontaktai",
    contactTitle: "Pasikalbėkime apie kapavietę, kuri turi išlikti graži ilgai.",
    contactText: "Paskambinkite dėl konsultacijos, projekto krypties ar darbų aptarimo.",
    footerText: "Modernūs antkapiai, paminklai ir kapaviečių įrengimas.",
    localBusinessDescription:
      "Granitinių antkapių, paminklų ir kapaviečių įrengimo darbai pagal individualų projektą.",
    offerCatalogName: "Memorialas paslaugos",
    areaServed: "Lietuva",
    images: {
      heroAlt: "Poliruoto granito kapavietė su juodo ir rausvo granito plokštėmis",
      featureAlt: "Išbaigta granito kapavietė su poliruotomis plokštėmis",
      contactAlt: "Juodo granito kapavietė su moderniu paminklu"
    },
    works: [
      {
        file: "poliruoto-granito-antkapis-rudas-juodas.webp",
        width: 1456,
        height: 970,
        type: "Vientisas granitas",
        title: "Poliruoto granito kapavietė",
        text: "Rausvo ir juodo granito derinys su ramiu, veidrodiniu paviršiumi.",
        alt: "Poliruoto rudo ir juodo granito kapavietė su klasikiniu paminklu"
      },
      {
        file: "modernus-paminklas-su-geliu-motyvu.webp",
        width: 1070,
        height: 1456,
        modifier: "work-card--tall",
        type: "Individuali forma",
        title: "Paminklas su augaliniu motyvu",
        text: "Švelni forma, kontrastingas granitas ir aiškiai skaitomas užrašas.",
        alt: "Modernus juodo granito paminklas su pilku gėlės motyvu"
      },
      {
        file: "kapaviete-su-rudu-granitu-ir-smeliu.webp",
        width: 1456,
        height: 970,
        type: "Mažiau priežiūros",
        title: "Granito rėmas su užpildu",
        text: "Šiltesnė spalva, aiški kompozicija ir praktiškas kapavietės zonavimas.",
        alt: "Kapavietė su rudo granito paminklais, granito rėmu ir smėlio užpildu"
      },
      {
        file: "raudono-granito-paminklas-su-portretais.webp",
        width: 1456,
        height: 970,
        type: "Portretai ir graviravimas",
        title: "Raudono granito paminklas",
        text: "Asmeniškas sprendimas su portretais, kryžiumi ir tiksliu užrašu.",
        alt: "Raudono granito paminklas su portretais ir poliruotomis plokštėmis"
      },
      {
        file: "dviguba-granito-kapaviete-su-dekoru.webp",
        width: 1456,
        height: 970,
        modifier: "work-card--wide",
        type: "Dviguba kapavietė",
        title: "Kompozicija su dekoru",
        text: "Stipri centrinė ašis, akmens ornamentas ir derantis šeimos paminklas.",
        alt: "Dviguba granito kapavietė su dekoratyvine gėle ir juodo granito centru"
      },
      {
        file: "juodo-granito-antkapis-su-pilku-akcentu.webp",
        width: 1456,
        height: 970,
        type: "Minimalistinė kryptis",
        title: "Juodas granitas su šviesiu akcentu",
        text: "Švari geometrija, subtilus kontrastas ir itin santūri visuma.",
        alt: "Juodo granito antkapis su pilko granito juosta ir moderniu paminklu"
      }
    ],
    services: [
      {
        title: "Antkapių gamyba",
        text: "Granitiniai antkapiai vienviečiams, dviviečiams ir šeimos kapams, pritaikyti prie kapinių taisyklių ir aplinkos."
      },
      {
        title: "Paminklų gamyba",
        text: "Vertikalūs paminklai, kryžiai, natūralaus kontūro formos, portretai, dekoratyviniai motyvai ir individualūs užrašai."
      },
      {
        title: "Kapaviečių dengimas granitu",
        text: "Poliruotos granito plokštės, borteliai, rėmai, skaldos ar želdinimo zonos, kad kapavietę būtų lengviau prižiūrėti."
      },
      {
        title: "Graviravimas ir užrašai",
        text: "Vardai, datos, epitafijos, religiniai simboliai, portretai ir ornamentai, derinami prie bendros akmens kompozicijos."
      }
    ],
    process: [
      {
        title: "Konsultacija",
        text: "Aptariame kapavietę, pageidaujamą stilių, granito spalvą, užrašus ir praktinius poreikius."
      },
      {
        title: "Projektas",
        text: "Paruošiame proporcijas, medžiagų derinius ir aiškią kompoziciją, kad sprendimas būtų vientisas."
      },
      {
        title: "Gamyba",
        text: "Gaminami granito elementai, graviruojami užrašai, ruošiami dekorai ir konstrukcinės detalės."
      },
      {
        title: "Įrengimas",
        text: "Kapavietė sumontuojama vietoje, sulygiuojami paviršiai ir paliekama tvarkinga aplinka."
      }
    ],
    faq: [
      {
        q: "Kuo skiriasi antkapis, paminklas ir pilnai įrengta kapavietė?",
        a: "Paminklas yra vertikalus atminimo akcentas. Antkapis dažnai apima paminklą ir horizontalius granito elementus. Pilnai įrengta kapavietė gali turėti plokštes, bortelius, skaldą, dekorą ir takelį."
      },
      {
        q: "Kokį granitą rinktis?",
        a: "Juodas granitas atrodo labai santūriai, pilkas yra švelnesnis, rausvas ar rudas suteikia šilumos. Renkantis svarbu įvertinti užrašo kontrastą, priežiūrą ir bendrą kapinių aplinką."
      },
      {
        q: "Ar galima sukurti individualų dizainą?",
        a: "Taip. Deriname formą, spalvą, užrašų šriftus, kryžius, portretus, gamtos motyvus ir bendrą kapavietės išdėstymą."
      },
      {
        q: "Kokios informacijos reikia pradžiai?",
        a: "Naudinga kapavietės nuotrauka, apytiksliai matmenys, kapinių vieta, granito spalvos nuotaika ir vardai bei datos, jei jau norite aptarti užrašus."
      },
      {
        q: "Kaip prižiūrėti granito kapavietę?",
        a: "Naudokite vandenį ir neutralų valiklį, venkite abrazyvinių priemonių, reguliariai pašalinkite lapus, žemes ir vaško likučius nuo žvakių."
      }
    ]
  },
  en: {
    title: "Memorialas | Modern Headstones, Monuments and Grave Design",
    description:
      "Memorialas creates modern granite headstones, memorial monuments and complete grave settings. Individual design, granite slabs, engraving and respectful installation.",
    ogTitle: "Memorialas | Modern Headstones and Grave Design",
    ogDescription:
      "Tasteful granite memorials, headstones and complete grave settings designed individually.",
    navLabel: "Main navigation",
    languageLabel: "Language selection",
    brandLabel: "Memorialas home",
    nav: { works: "Work", services: "Services", process: "Process", faq: "FAQ" },
    heroEyebrow: "Granite headstones and grave settings",
    heroLead:
      "Contemporary monuments, headstones and complete grave settings where restraint, material and memory meet in one precise composition.",
    callCta: "Call",
    worksCta: "View work",
    heroNoteLabel: "Service highlight",
    heroNoteTitle: "Individual project",
    heroNoteText: "Granite, form, inscriptions, installation",
    introPrimary: "A grave setting can be calm, clear and lasting without excess.",
    introSecondary:
      "We design so the result remains dignified after a year, after a decade and in everyday care.",
    aboutEyebrow: "Stone studio",
    aboutTitle: "Modern headstones where warmth meets eternity.",
    aboutText: [
      "Memorialas creates granite memorials and grave settings that fit the cemetery environment, family history and practical rhythm of care. Our direction is clean proportion, quality polishing, precise inscriptions and subtle detail.",
      "We work with black, grey, red and brown granite, combining slabs, gravel, borders, crosses, portraits, botanical motifs and engraved elements. Every project begins with a conversation about the person, the place and the desired mood."
    ],
    catalogEyebrow: "Work catalog",
    catalogTitle: "Examples of headstones, monuments and grave settings",
    catalogText:
      "Below are different directions: full granite slabs, composed monuments, classic crosses, portraits, pale-stone contrasts and grave settings designed for easier care.",
    viewWork: "View work",
    servicesEyebrow: "Services",
    servicesTitle: "Everything for one calm, complete grave setting",
    choiceEyebrow: "How to choose",
    choiceTitle: "A good memorial begins with proportion, not ornament.",
    choiceText: [
      "When choosing a headstone, it is worth first considering the size of the grave, the direction of sunlight, nearby monuments and how much time can be given to care. Full granite slabs feel architectural and orderly, while mixed solutions with gravel or planting add softness.",
      "Inscriptions should be readable from a natural distance. That is why the typeface, depth, color and religious or symbolic sign are matched with the stone texture, not chosen separately from it."
    ],
    processEyebrow: "Process",
    processTitle: "From the first call to a finished grave setting",
    faqEyebrow: "Helpful to know",
    faqTitle: "Common questions about headstones and grave settings",
    faqIntro:
      "If you have a photo of the grave or an idea of the style, call us. A short conversation often helps define the direction quickly.",
    contactEyebrow: "Contact",
    contactTitle: "Let us talk about a grave setting that should remain beautiful for a long time.",
    contactText: "Call for a consultation, design direction or project discussion.",
    footerText: "Modern headstones, memorial monuments and complete grave settings.",
    localBusinessDescription:
      "Granite headstones, memorial monuments and complete grave setting installation based on an individual project.",
    offerCatalogName: "Memorialas services",
    areaServed: "Lithuania",
    images: {
      heroAlt: "Polished granite grave setting with black and red granite slabs",
      featureAlt: "Complete granite grave setting with polished slabs",
      contactAlt: "Black granite grave setting with a modern monument"
    },
    works: [
      {
        file: "poliruoto-granito-antkapis-rudas-juodas.webp",
        width: 1456,
        height: 970,
        type: "Full granite",
        title: "Polished granite grave setting",
        text: "A red and black granite combination with a calm, mirror-like surface.",
        alt: "Polished brown and black granite grave setting with a classic monument"
      },
      {
        file: "modernus-paminklas-su-geliu-motyvu.webp",
        width: 1070,
        height: 1456,
        modifier: "work-card--tall",
        type: "Individual form",
        title: "Monument with a botanical motif",
        text: "A soft form, contrasting granite and a clear, readable inscription.",
        alt: "Modern black granite monument with a grey floral motif"
      },
      {
        file: "kapaviete-su-rudu-granitu-ir-smeliu.webp",
        width: 1456,
        height: 970,
        type: "Easier care",
        title: "Granite border with infill",
        text: "A warmer color, clear composition and practical zoning of the grave.",
        alt: "Grave setting with brown granite monuments, granite border and sand infill"
      },
      {
        file: "raudono-granito-paminklas-su-portretais.webp",
        width: 1456,
        height: 970,
        type: "Portraits and engraving",
        title: "Red granite monument",
        text: "A personal solution with portraits, a cross and precise lettering.",
        alt: "Red granite monument with portraits and polished slabs"
      },
      {
        file: "dviguba-granito-kapaviete-su-dekoru.webp",
        width: 1456,
        height: 970,
        modifier: "work-card--wide",
        type: "Double grave",
        title: "Composition with decor",
        text: "A strong central axis, stone ornament and a matching family monument.",
        alt: "Double granite grave setting with a decorative flower and black granite center"
      },
      {
        file: "juodo-granito-antkapis-su-pilku-akcentu.webp",
        width: 1456,
        height: 970,
        type: "Minimal direction",
        title: "Black granite with a light accent",
        text: "Clean geometry, subtle contrast and a very restrained whole.",
        alt: "Black granite headstone with a grey granite band and modern monument"
      }
    ],
    services: [
      {
        title: "Headstone production",
        text: "Granite headstones for single, double and family graves, adapted to cemetery rules and surroundings."
      },
      {
        title: "Memorial monuments",
        text: "Vertical monuments, crosses, natural contours, portraits, decorative motifs and individual inscriptions."
      },
      {
        title: "Granite grave covering",
        text: "Polished granite slabs, borders, frames, gravel or planting zones to make the grave easier to maintain."
      },
      {
        title: "Engraving and inscriptions",
        text: "Names, dates, epitaphs, religious symbols, portraits and ornaments matched to the full stone composition."
      }
    ],
    process: [
      { title: "Consultation", text: "We discuss the grave, desired style, granite color, inscriptions and practical needs." },
      { title: "Design", text: "We prepare proportions, material combinations and a clear composition so the result feels complete." },
      { title: "Production", text: "Granite elements are made, inscriptions engraved, decorative and structural details prepared." },
      { title: "Installation", text: "The grave setting is installed on site, surfaces are aligned and the area is left tidy." }
    ],
    faq: [
      {
        q: "What is the difference between a headstone, a monument and a complete grave setting?",
        a: "A monument is the vertical memorial element. A headstone often includes the monument and horizontal granite elements. A complete grave setting may include slabs, borders, gravel, decorative details and a path."
      },
      {
        q: "Which granite should I choose?",
        a: "Black granite looks very restrained, grey is softer, while red or brown granite adds warmth. The choice depends on inscription contrast, maintenance and the surrounding cemetery environment."
      },
      {
        q: "Can you create an individual design?",
        a: "Yes. We match the form, color, inscription style, crosses, portraits, nature motifs and the overall layout of the grave setting."
      },
      {
        q: "What information is useful at the beginning?",
        a: "A photo of the grave, approximate dimensions, cemetery location, preferred granite mood and the names and dates if you already want to discuss inscriptions."
      },
      {
        q: "How should granite be maintained?",
        a: "Use water and a neutral cleaner, avoid abrasive products and regularly remove leaves, soil and candle wax residue."
      }
    ]
  },
  ru: {
    title: "Memorialas | Современные надгробия, памятники и оформление могил",
    description:
      "Memorialas создает современные гранитные надгробия, памятники и комплексное оформление могил. Индивидуальный проект, гранитные плиты, гравировка и аккуратный монтаж.",
    ogTitle: "Memorialas | Современные надгробия и оформление могил",
    ogDescription:
      "Сдержанные гранитные памятники, надгробия и оформление могил по индивидуальному проекту.",
    navLabel: "Основная навигация",
    languageLabel: "Выбор языка",
    brandLabel: "Memorialas главная",
    nav: { works: "Работы", services: "Услуги", process: "Процесс", faq: "FAQ" },
    heroEyebrow: "Гранитные надгробия и оформление могил",
    heroLead:
      "Современные памятники, надгробия и полностью оформленные места захоронения, где сдержанность, материал и память соединяются в точном решении.",
    callCta: "Позвонить",
    worksCta: "Смотреть работы",
    heroNoteLabel: "Акцент услуги",
    heroNoteTitle: "Индивидуальный проект",
    heroNoteText: "Гранит, форма, надписи, монтаж",
    introPrimary: "Место памяти может быть спокойным, ясным и долговечным без лишнего.",
    introSecondary:
      "Мы проектируем так, чтобы образ оставался достойным через год, через десятилетие и в ежедневном уходе.",
    aboutEyebrow: "Студия камня",
    aboutTitle: "Современные надгробия, в которых теплота встречается с вечностью.",
    aboutText: [
      "Memorialas создает гранитные памятники и оформление могил, которые сочетаются с окружением кладбища, семейной историей и практичным уходом. Наше направление - чистые пропорции, качественная полировка, точные надписи и деликатные детали.",
      "Мы работаем с черным, серым, красным и коричневым гранитом, сочетаем плиты, щебень, бордюры, кресты, портреты, растительные мотивы и гравировку. Каждый проект начинается с разговора о человеке, месте и желаемом настроении."
    ],
    catalogEyebrow: "Каталог работ",
    catalogTitle: "Примеры надгробий, памятников и оформления могил",
    catalogText:
      "Ниже - разные направления: цельные гранитные плиты, композиционные памятники, классические кресты, портреты, контрасты светлого камня и решения, требующие меньше ухода.",
    viewWork: "Смотреть работу",
    servicesEyebrow: "Услуги",
    servicesTitle: "Все для спокойного и завершенного оформления могилы",
    choiceEyebrow: "Как выбрать",
    choiceTitle: "Хороший памятник начинается с пропорции, а не с орнамента.",
    choiceText: [
      "При выборе надгробия стоит сначала оценить размер участка, направление солнца, соседние памятники и то, сколько времени вы сможете уделять уходу. Цельные гранитные плиты выглядят архитектурно и аккуратно, а смешанное решение со щебнем или растениями добавляет мягкости.",
      "Надписи должны читаться с естественного расстояния. Поэтому шрифт, глубину, цвет и религиозный или символический знак мы подбираем вместе с фактурой камня, а не отдельно от нее."
    ],
    processEyebrow: "Процесс",
    processTitle: "От первого звонка до готового места памяти",
    faqEyebrow: "Полезно знать",
    faqTitle: "Частые вопросы о надгробиях и оформлении могил",
    faqIntro:
      "Если у вас есть фото места или идея по стилю, позвоните. Короткий разговор часто помогает быстро понять направление.",
    contactEyebrow: "Контакты",
    contactTitle: "Обсудим место памяти, которое должно оставаться красивым долго.",
    contactText: "Позвоните для консультации, обсуждения проекта или направления дизайна.",
    footerText: "Современные надгробия, памятники и оформление могил.",
    localBusinessDescription:
      "Изготовление гранитных надгробий, памятников и комплексное оформление могил по индивидуальному проекту.",
    offerCatalogName: "Услуги Memorialas",
    areaServed: "Литва",
    images: {
      heroAlt: "Полированное гранитное оформление могилы с черными и красными плитами",
      featureAlt: "Завершенное гранитное оформление могилы с полированными плитами",
      contactAlt: "Черное гранитное оформление могилы с современным памятником"
    },
    works: [
      {
        file: "poliruoto-granito-antkapis-rudas-juodas.webp",
        width: 1456,
        height: 970,
        type: "Цельный гранит",
        title: "Полированное гранитное оформление",
        text: "Сочетание красного и черного гранита со спокойной зеркальной поверхностью.",
        alt: "Полированное оформление могилы из коричневого и черного гранита с классическим памятником"
      },
      {
        file: "modernus-paminklas-su-geliu-motyvu.webp",
        width: 1070,
        height: 1456,
        modifier: "work-card--tall",
        type: "Индивидуальная форма",
        title: "Памятник с растительным мотивом",
        text: "Мягкая форма, контрастный гранит и хорошо читаемая надпись.",
        alt: "Современный памятник из черного гранита с серым цветочным мотивом"
      },
      {
        file: "kapaviete-su-rudu-granitu-ir-smeliu.webp",
        width: 1456,
        height: 970,
        type: "Меньше ухода",
        title: "Гранитная рамка с засыпкой",
        text: "Более теплая гамма, ясная композиция и практичное зонирование места.",
        alt: "Место захоронения с памятниками из коричневого гранита, гранитной рамкой и песчаной засыпкой"
      },
      {
        file: "raudono-granito-paminklas-su-portretais.webp",
        width: 1456,
        height: 970,
        type: "Портреты и гравировка",
        title: "Памятник из красного гранита",
        text: "Личное решение с портретами, крестом и точной надписью.",
        alt: "Памятник из красного гранита с портретами и полированными плитами"
      },
      {
        file: "dviguba-granito-kapaviete-su-dekoru.webp",
        width: 1456,
        height: 970,
        modifier: "work-card--wide",
        type: "Двойное место",
        title: "Композиция с декором",
        text: "Сильная центральная ось, каменный орнамент и сочетающийся семейный памятник.",
        alt: "Двойное гранитное оформление с декоративным цветком и черным гранитным центром"
      },
      {
        file: "juodo-granito-antkapis-su-pilku-akcentu.webp",
        width: 1456,
        height: 970,
        type: "Минимализм",
        title: "Черный гранит со светлым акцентом",
        text: "Чистая геометрия, тонкий контраст и очень сдержанный общий образ.",
        alt: "Черное гранитное надгробие с серой гранитной полосой и современным памятником"
      }
    ],
    services: [
      {
        title: "Изготовление надгробий",
        text: "Гранитные надгробия для одиночных, двойных и семейных мест с учетом правил кладбища и окружения."
      },
      {
        title: "Изготовление памятников",
        text: "Вертикальные памятники, кресты, природные контуры, портреты, декоративные мотивы и индивидуальные надписи."
      },
      {
        title: "Покрытие гранитными плитами",
        text: "Полированные гранитные плиты, бордюры, рамки, щебень или зоны озеленения, чтобы уход был проще."
      },
      {
        title: "Гравировка и надписи",
        text: "Имена, даты, эпитафии, религиозные символы, портреты и орнаменты в единой каменной композиции."
      }
    ],
    process: [
      { title: "Консультация", text: "Обсуждаем место, желаемый стиль, цвет гранита, надписи и практические потребности." },
      { title: "Проект", text: "Готовим пропорции, сочетания материалов и ясную композицию, чтобы решение было цельным." },
      { title: "Изготовление", text: "Изготавливаются гранитные элементы, гравируются надписи, готовятся декоративные и конструктивные детали." },
      { title: "Монтаж", text: "Оформление устанавливается на месте, поверхности выравниваются, территория остается аккуратной." }
    ],
    faq: [
      {
        q: "Чем отличаются надгробие, памятник и полное оформление могилы?",
        a: "Памятник - это вертикальный мемориальный акцент. Надгробие часто включает памятник и горизонтальные гранитные элементы. Полное оформление может включать плиты, бордюры, щебень, декор и дорожку."
      },
      {
        q: "Какой гранит выбрать?",
        a: "Черный гранит выглядит очень сдержанно, серый мягче, красный или коричневый добавляет тепла. Важно учитывать контраст надписи, уход и окружение кладбища."
      },
      {
        q: "Можно ли создать индивидуальный дизайн?",
        a: "Да. Мы подбираем форму, цвет, шрифт надписей, кресты, портреты, природные мотивы и общее расположение элементов."
      },
      {
        q: "Какая информация нужна для начала?",
        a: "Полезны фото места, примерные размеры, название кладбища, желаемая гамма гранита, а также имена и даты, если вы хотите обсудить надписи."
      },
      {
        q: "Как ухаживать за гранитом?",
        a: "Используйте воду и нейтральное средство, избегайте абразивных продуктов и регулярно убирайте листья, землю и остатки воска от свечей."
      }
    ]
  },
  pl: {
    title: "Memorialas | Nowoczesne nagrobki, pomniki i aranżacja grobów",
    description:
      "Memorialas tworzy nowoczesne nagrobki granitowe, pomniki i kompletne aranżacje grobów. Indywidualny projekt, płyty granitowe, grawerowanie i staranny montaż.",
    ogTitle: "Memorialas | Nowoczesne nagrobki i aranżacja grobów",
    ogDescription:
      "Eleganckie pomniki granitowe, nagrobki i aranżacje grobów według indywidualnego projektu.",
    navLabel: "Główna nawigacja",
    languageLabel: "Wybór języka",
    brandLabel: "Memorialas strona główna",
    nav: { works: "Realizacje", services: "Usługi", process: "Proces", faq: "FAQ" },
    heroEyebrow: "Granitowe nagrobki i aranżacje grobów",
    heroLead:
      "Nowoczesne pomniki, nagrobki i kompletne aranżacje grobów, w których umiar, materiał i pamięć spotykają się w jednym precyzyjnym rozwiązaniu.",
    callCta: "Zadzwoń",
    worksCta: "Zobacz realizacje",
    heroNoteLabel: "Akcent usługi",
    heroNoteTitle: "Projekt indywidualny",
    heroNoteText: "Granit, forma, napisy, montaż",
    introPrimary: "Miejsce pamięci może być spokojne, czytelne i trwałe bez nadmiaru.",
    introSecondary:
      "Projektujemy tak, aby efekt pozostał godny po roku, po dekadzie i w codziennej pielęgnacji.",
    aboutEyebrow: "Studio kamienia",
    aboutTitle: "Nowoczesne nagrobki, w których ciepło spotyka się z wiecznością.",
    aboutText: [
      "Memorialas tworzy granitowe pomniki i aranżacje grobów, które pasują do otoczenia cmentarza, historii rodziny i praktycznego rytmu pielęgnacji. Nasz kierunek to czyste proporcje, jakościowe polerowanie, precyzyjne napisy i subtelne detale.",
      "Pracujemy z czarnym, szarym, czerwonym i brązowym granitem, łączymy płyty, grys, obrzeża, krzyże, portrety, motywy roślinne i elementy grawerowane. Każdy projekt zaczynamy od rozmowy o osobie, miejscu i pożądanym nastroju."
    ],
    catalogEyebrow: "Katalog realizacji",
    catalogTitle: "Przykłady nagrobków, pomników i aranżacji grobów",
    catalogText:
      "Poniżej różne kierunki: pełne płyty granitowe, pomniki kompozycyjne, klasyczne krzyże, portrety, kontrasty jasnego kamienia oraz rozwiązania wymagające mniej pielęgnacji.",
    viewWork: "Zobacz realizację",
    servicesEyebrow: "Usługi",
    servicesTitle: "Wszystko dla spokojnej i kompletnej aranżacji grobu",
    choiceEyebrow: "Jak wybrać",
    choiceTitle: "Dobry pomnik zaczyna się od proporcji, nie od ornamentu.",
    choiceText: [
      "Wybierając nagrobek, warto najpierw ocenić wielkość miejsca, kierunek słońca, sąsiednie pomniki i ilość czasu na pielęgnację. Pełne płyty granitowe wyglądają architektonicznie i schludnie, a rozwiązanie mieszane z grysem lub roślinnością dodaje miękkości.",
      "Napisy powinny być czytelne z naturalnej odległości. Dlatego krój pisma, głębokość, kolor oraz znak religijny lub symboliczny dobieramy razem z fakturą kamienia, nie osobno."
    ],
    processEyebrow: "Proces",
    processTitle: "Od pierwszego telefonu do uporządkowanego grobu",
    faqEyebrow: "Warto wiedzieć",
    faqTitle: "Najczęstsze pytania o nagrobki i aranżacje grobów",
    faqIntro:
      "Jeśli masz zdjęcie miejsca lub pomysł na styl, zadzwoń. Krótka rozmowa często pomaga szybko określić kierunek.",
    contactEyebrow: "Kontakt",
    contactTitle: "Porozmawiajmy o miejscu pamięci, które ma długo pozostać piękne.",
    contactText: "Zadzwoń w sprawie konsultacji, kierunku projektu lub omówienia prac.",
    footerText: "Nowoczesne nagrobki, pomniki i aranżacje grobów.",
    localBusinessDescription:
      "Granitowe nagrobki, pomniki i kompletne aranżacje grobów według indywidualnego projektu.",
    offerCatalogName: "Usługi Memorialas",
    areaServed: "Litwa",
    images: {
      heroAlt: "Polerowana granitowa aranżacja grobu z czarnymi i czerwonymi płytami",
      featureAlt: "Kompletna granitowa aranżacja grobu z polerowanymi płytami",
      contactAlt: "Czarna granitowa aranżacja grobu z nowoczesnym pomnikiem"
    },
    works: [
      {
        file: "poliruoto-granito-antkapis-rudas-juodas.webp",
        width: 1456,
        height: 970,
        type: "Pełny granit",
        title: "Polerowana aranżacja granitowa",
        text: "Połączenie czerwonego i czarnego granitu ze spokojną, lustrzaną powierzchnią.",
        alt: "Polerowana aranżacja grobu z brązowego i czarnego granitu z klasycznym pomnikiem"
      },
      {
        file: "modernus-paminklas-su-geliu-motyvu.webp",
        width: 1070,
        height: 1456,
        modifier: "work-card--tall",
        type: "Forma indywidualna",
        title: "Pomnik z motywem roślinnym",
        text: "Delikatna forma, kontrastowy granit i czytelny napis.",
        alt: "Nowoczesny pomnik z czarnego granitu z szarym motywem kwiatowym"
      },
      {
        file: "kapaviete-su-rudu-granitu-ir-smeliu.webp",
        width: 1456,
        height: 970,
        type: "Mniej pielęgnacji",
        title: "Granitowa rama z wypełnieniem",
        text: "Cieplejszy kolor, czytelna kompozycja i praktyczne strefowanie grobu.",
        alt: "Grób z pomnikami z brązowego granitu, granitową ramą i piaskowym wypełnieniem"
      },
      {
        file: "raudono-granito-paminklas-su-portretais.webp",
        width: 1456,
        height: 970,
        type: "Portrety i grawer",
        title: "Pomnik z czerwonego granitu",
        text: "Osobiste rozwiązanie z portretami, krzyżem i precyzyjnym napisem.",
        alt: "Pomnik z czerwonego granitu z portretami i polerowanymi płytami"
      },
      {
        file: "dviguba-granito-kapaviete-su-dekoru.webp",
        width: 1456,
        height: 970,
        modifier: "work-card--wide",
        type: "Grób podwójny",
        title: "Kompozycja z dekorem",
        text: "Silna oś centralna, kamienny ornament i dopasowany pomnik rodzinny.",
        alt: "Podwójna granitowa aranżacja grobu z dekoracyjnym kwiatem i czarnym centrum"
      },
      {
        file: "juodo-granito-antkapis-su-pilku-akcentu.webp",
        width: 1456,
        height: 970,
        type: "Minimalizm",
        title: "Czarny granit z jasnym akcentem",
        text: "Czysta geometria, subtelny kontrast i bardzo powściągliwa całość.",
        alt: "Czarny granitowy nagrobek z szarym akcentem i nowoczesnym pomnikiem"
      }
    ],
    services: [
      {
        title: "Produkcja nagrobków",
        text: "Granitowe nagrobki dla grobów pojedynczych, podwójnych i rodzinnych, dopasowane do zasad cmentarza i otoczenia."
      },
      {
        title: "Produkcja pomników",
        text: "Pomniki pionowe, krzyże, naturalne kontury, portrety, motywy dekoracyjne i indywidualne napisy."
      },
      {
        title: "Pokrycie grobu granitem",
        text: "Polerowane płyty granitowe, obrzeża, ramy, grys lub strefy roślinne, aby grób był łatwiejszy w pielęgnacji."
      },
      {
        title: "Grawerowanie i napisy",
        text: "Imiona, daty, epitafia, symbole religijne, portrety i ornamenty dopasowane do całej kompozycji kamiennej."
      }
    ],
    process: [
      { title: "Konsultacja", text: "Omawiamy miejsce, oczekiwany styl, kolor granitu, napisy i potrzeby praktyczne." },
      { title: "Projekt", text: "Przygotowujemy proporcje, połączenia materiałów i czytelną kompozycję, aby całość była spójna." },
      { title: "Produkcja", text: "Powstają elementy granitowe, grawerowane są napisy, przygotowywane detale dekoracyjne i konstrukcyjne." },
      { title: "Montaż", text: "Aranżacja jest montowana na miejscu, powierzchnie są wyrównane, a otoczenie pozostaje uporządkowane." }
    ],
    faq: [
      {
        q: "Czym różni się nagrobek, pomnik i pełna aranżacja grobu?",
        a: "Pomnik to pionowy akcent pamięci. Nagrobek często obejmuje pomnik i poziome elementy granitowe. Pełna aranżacja może mieć płyty, obrzeża, grys, dekor i ścieżkę."
      },
      {
        q: "Jaki granit wybrać?",
        a: "Czarny granit wygląda bardzo powściągliwie, szary jest łagodniejszy, a czerwony lub brązowy dodaje ciepła. Warto ocenić kontrast napisu, pielęgnację i otoczenie cmentarza."
      },
      {
        q: "Czy można stworzyć indywidualny projekt?",
        a: "Tak. Dobieramy formę, kolor, krój napisów, krzyże, portrety, motywy natury i ogólny układ elementów."
      },
      {
        q: "Jakie informacje są potrzebne na początku?",
        a: "Przydatne jest zdjęcie grobu, przybliżone wymiary, lokalizacja cmentarza, preferowany nastrój granitu oraz imiona i daty, jeśli chcesz omówić napisy."
      },
      {
        q: "Jak pielęgnować granit?",
        a: "Używaj wody i neutralnego środka, unikaj preparatów ściernych oraz regularnie usuwaj liście, ziemię i resztki wosku ze zniczy."
      }
    ]
  }
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function pageUrl(lang) {
  return `${siteUrl}${routes[lang].path}`;
}

function assetPrefix(lang) {
  return routes[lang].dir === "." ? "" : "../";
}

function localizedPath(lang) {
  return routes[lang].path;
}

function trustPagesLabel(lang) {
  return {
    lt: "Privatumo politika",
    en: "Privacy policy",
    ru: "Конфиденциальность",
    pl: "Polityka prywatności"
  }[lang];
}

function alternateLinks(currentLang) {
  const links = Object.keys(routes)
    .map(
      (lang) =>
        `<link rel="alternate" hreflang="${routes[lang].htmlLang}" href="${pageUrl(lang)}" />`
    )
    .join("\n    ");
  return `${links}\n    <link rel="alternate" hreflang="x-default" href="${pageUrl("lt")}" />`;
}

function languageSwitcher(currentLang, copy) {
  return `<nav class="language-switcher" aria-label="${escapeHtml(copy.languageLabel)}">
        ${Object.entries(routes)
          .map(([lang, route]) => {
            const current = lang === currentLang ? ' aria-current="page"' : "";
            return `<a href="${localizedPath(lang)}" hreflang="${route.htmlLang}" lang="${route.htmlLang}"${current}>${route.label}</a>`;
          })
          .join("\n        ")}
      </nav>`;
}

function jsonScript(data) {
  return `<script type="application/ld+json">\n${JSON.stringify(data, null, 6)}\n    </script>`;
}

function makeBusinessSchema(lang, copy) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Memorialas",
        url: `${siteUrl}/`,
        telephone: phoneRaw,
        email,
        logo: `${siteUrl}/favicon.svg`,
        image: `${siteUrl}/assets/images/${heroImage}`,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: phoneRaw,
          email,
          contactType: "customer service",
          availableLanguage: ["Lithuanian", "English", "Russian", "Polish"]
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: copy.offerCatalogName,
          itemListElement: copy.services.map((service) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: service.title }
          }))
        }
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Memorialas",
        url: `${siteUrl}/`,
        publisher: { "@id": `${siteUrl}/#organization` }
      }
    ]
  };
}

function makeFaqSchema(lang, copy) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: routes[lang].htmlLang,
    mainEntity: copy.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a
      }
    }))
  };
}

function renderWorkCard(work, copy, prefix, lang, index) {
  const modifier = work.modifier ? ` ${work.modifier}` : "";
  return `<article class="work-card${modifier}" data-reveal>
              <figure>
                <img
                  src="${prefix}assets/images/${work.file}"
                  width="${work.width}"
                  height="${work.height}"
                  loading="lazy"
                  alt="${escapeHtml(work.alt)}"
                />
              </figure>
              <div class="work-card__body">
                <p class="work-card__type">${escapeHtml(work.type)}</p>
                <h3>${escapeHtml(work.title)}</h3>
                <p>${escapeHtml(work.text)}</p>
                <a class="text-link" href="${getHomeProjectPath(routes, lang, index)}">${escapeHtml(copy.viewWork)}</a>
              </div>
            </article>`;
}

function renderPage(lang) {
  const route = routes[lang];
  const copy = content[lang];
  const prefix = assetPrefix(lang);
  const homeLinks = getHomeLinkSet(routes, lang);
  const homeResources = getHomeResources(routes, lang);
  const featuredServices = [
    ...copy.services.map((service, index) => ({ ...service, path: getHomeServicePath(routes, lang, index) })),
    getExtraHomeService(routes, lang)
  ];
  const businessSchema = makeBusinessSchema(lang, copy);
  const faqSchema = makeFaqSchema(lang, copy);
  const html = `<!doctype html>
<html lang="${route.htmlLang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(copy.title)}</title>
    <meta name="description" content="${escapeHtml(copy.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="theme-color" content="#14110f" />
    <link rel="canonical" href="${pageUrl(lang)}" />
    ${alternateLinks(lang)}
    <link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml" />
    <link rel="preload" href="${prefix}assets/images/${heroImage}" as="image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&family=Noto+Serif+Display:wght@500;600;700&display=swap" rel="stylesheet" />

    <meta property="og:type" content="website" />
    <meta property="og:locale" content="${route.ogLocale}" />
    <meta property="og:site_name" content="Memorialas" />
    <meta property="og:title" content="${escapeHtml(copy.ogTitle)}" />
    <meta property="og:description" content="${escapeHtml(copy.ogDescription)}" />
    <meta property="og:url" content="${pageUrl(lang)}" />
    <meta property="og:image" content="${siteUrl}/assets/images/${heroImage}" />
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

    <link rel="stylesheet" href="${prefix}styles.css?v=${assetVersion}" />
    ${jsonScript(businessSchema)}
    ${jsonScript(faqSchema)}
  </head>
  <body data-asset-base="${prefix}assets/images/" data-lang="${lang}" data-privacy-path="${homeLinks.privacy}">
    <header class="site-header" data-reveal>
      <a class="brand" href="#top" aria-label="${escapeHtml(copy.brandLabel)}">
        <span class="brand__mark">M</span>
        <span class="brand__name">Memorialas</span>
      </a>
      <nav class="nav" aria-label="${escapeHtml(copy.navLabel)}">
        <a href="${homeLinks.works}">${escapeHtml(ui[lang].nav.works)}</a>
        <a href="${homeLinks.services}">${escapeHtml(ui[lang].nav.services)}</a>
        <a href="${homeLinks.guides}">${escapeHtml(ui[lang].nav.guides)}</a>
        <a href="${homeLinks.about}">${escapeHtml(ui[lang].nav.about)}</a>
      </nav>
      ${languageSwitcher(lang, copy)}
      <div class="header-contacts">
        <a class="header-email" href="mailto:${email}" data-contact="header-email">${email}</a>
        <a class="header-call" href="tel:${phoneRaw}" data-contact="header">${phonePretty}</a>
      </div>
    </header>

    <main id="top">
      <section class="hero" aria-labelledby="hero-title">
        <img
          class="hero__image"
          src="${prefix}assets/images/${heroImage}"
          width="1456"
          height="970"
          alt="${escapeHtml(copy.images.heroAlt)}"
          fetchpriority="high"
        />
        <div class="hero__shade" aria-hidden="true"></div>
        <div class="hero__content" data-reveal>
          <p class="eyebrow">${escapeHtml(copy.heroNoteTitle)}</p>
          <h1 id="hero-title"><span class="hero__brand-name">Memorialas</span><span class="hero__category">${escapeHtml(copy.heroEyebrow)}</span></h1>
          <p class="hero__lead">${escapeHtml(copy.heroLead)}</p>
          <div class="hero__actions">
            <a class="button button--light" href="tel:${phoneRaw}" data-contact="hero">${escapeHtml(copy.callCta)}</a>
            <a class="button button--ghost" href="#works">${escapeHtml(copy.worksCta)}</a>
          </div>
        </div>
        <aside class="hero__note" aria-label="${escapeHtml(copy.heroNoteLabel)}">
          <span>${escapeHtml(copy.heroNoteTitle)}</span>
          <strong>${escapeHtml(copy.heroNoteText)}</strong>
        </aside>
      </section>

      <section class="intro-strip" aria-label="Memorialas">
        <p>${escapeHtml(copy.introPrimary)}</p>
        <p>${escapeHtml(copy.introSecondary)}</p>
      </section>

      <section class="section section--editorial" aria-labelledby="about-title">
        <div class="section__inner two-column">
          <div data-reveal>
            <p class="eyebrow">${escapeHtml(copy.aboutEyebrow)}</p>
            <h2 id="about-title">${escapeHtml(copy.aboutTitle)}</h2>
          </div>
          <div class="text-flow" data-reveal>
            ${copy.aboutText.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("\n            ")}
          </div>
        </div>
      </section>

      <section class="section section--catalog" id="works" aria-labelledby="works-title">
        <div class="section__inner">
          <div class="section-heading" data-reveal>
            <p class="eyebrow">${escapeHtml(copy.catalogEyebrow)}</p>
            <h2 id="works-title">${escapeHtml(copy.catalogTitle)}</h2>
            <p>${escapeHtml(copy.catalogText)}</p>
          </div>

          <div class="catalog-grid">
            ${copy.works.map((work, index) => renderWorkCard(work, copy, prefix, lang, index)).join("\n\n            ")}
          </div>
          <div class="section-actions" data-reveal><a class="button button--ink" href="${homeLinks.works}">${escapeHtml(ui[lang].allWorks)}</a></div>
        </div>
      </section>

      <section class="section section--services" id="services" aria-labelledby="services-title">
        <div class="section__inner">
          <div class="section-heading section-heading--narrow" data-reveal>
            <p class="eyebrow">${escapeHtml(copy.servicesEyebrow)}</p>
            <h2 id="services-title">${escapeHtml(copy.servicesTitle)}</h2>
          </div>
          <div class="service-grid">
            ${featuredServices
              .map(
                (service, index) => `<article class="service-item" data-reveal>
              <span>${String(index + 1).padStart(2, "0")}</span>
              <h3>${escapeHtml(service.title)}</h3>
              <p>${escapeHtml(service.text)}</p>
              <a class="text-link text-link--light" href="${service.path}">${escapeHtml(ui[lang].viewService)}</a>
            </article>`
              )
              .join("\n            ")}
          </div>
        </div>
      </section>

      <section class="feature-band" aria-labelledby="choice-title">
        <div class="feature-band__image" data-reveal>
          <img
            src="${prefix}assets/images/${heroImage}"
            width="1456"
            height="970"
            loading="lazy"
            alt="${escapeHtml(copy.images.featureAlt)}"
          />
        </div>
        <div class="feature-band__copy" data-reveal>
          <p class="eyebrow">${escapeHtml(copy.choiceEyebrow)}</p>
          <h2 id="choice-title">${escapeHtml(copy.choiceTitle)}</h2>
          <div class="text-flow">
            ${copy.choiceText.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("\n            ")}
          </div>
        </div>
      </section>

      <section class="section" id="process" aria-labelledby="process-title">
        <div class="section__inner">
          <div class="section-heading" data-reveal>
            <p class="eyebrow">${escapeHtml(copy.processEyebrow)}</p>
            <h2 id="process-title">${escapeHtml(copy.processTitle)}</h2>
          </div>
          <ol class="process-list">
            ${copy.process
              .map(
                (step, index) => `<li data-reveal>
              <span>${index + 1}</span>
              <h3>${escapeHtml(step.title)}</h3>
              <p>${escapeHtml(step.text)}</p>
            </li>`
              )
              .join("\n            ")}
          </ol>
        </div>
      </section>

      <section class="section section--resources" id="guides" aria-labelledby="guides-title">
        <div class="section__inner">
          <div class="section-heading" data-reveal>
            <p class="eyebrow">${escapeHtml(ui[lang].guidesEyebrow)}</p>
            <h2 id="guides-title">${escapeHtml(ui[lang].index.guidesTitle)}</h2>
            <p>${escapeHtml(ui[lang].index.guidesLead)}</p>
          </div>
          <div class="resource-list">
            ${homeResources
              .map(
                (resource) => `<article class="resource-item" data-reveal>
              <h3>${escapeHtml(resource.title)}</h3>
              <p>${escapeHtml(resource.description)}</p>
              <a class="text-link" href="${resource.path}">${escapeHtml(ui[lang].readMore)}</a>
            </article>`
              )
              .join("\n            ")}
          </div>
          <div class="section-actions" data-reveal><a class="button button--ink" href="${homeLinks.guides}">${escapeHtml(ui[lang].allGuides)}</a></div>
        </div>
      </section>

      <section class="section section--faq" id="faq" aria-labelledby="faq-title">
        <div class="section__inner two-column">
          <div data-reveal>
            <p class="eyebrow">${escapeHtml(copy.faqEyebrow)}</p>
            <h2 id="faq-title">${escapeHtml(copy.faqTitle)}</h2>
            <p class="muted">${escapeHtml(copy.faqIntro)}</p>
          </div>
          <div class="faq-list" data-reveal>
            ${copy.faq
              .map(
                (item) => `<details>
              <summary>${escapeHtml(item.q)}</summary>
              <p>${escapeHtml(item.a)}</p>
            </details>`
              )
              .join("\n            ")}
          </div>
        </div>
      </section>

      <section class="contact-band" aria-labelledby="contact-title">
        <img
          src="${prefix}assets/images/${contactImage}"
          width="1456"
          height="970"
          loading="lazy"
          alt="${escapeHtml(copy.images.contactAlt)}"
        />
        <div class="contact-band__shade" aria-hidden="true"></div>
        <div class="contact-band__content" data-reveal>
          <p class="eyebrow">${escapeHtml(copy.contactEyebrow)}</p>
          <h2 id="contact-title">${escapeHtml(copy.contactTitle)}</h2>
          <p>${escapeHtml(copy.contactText)}</p>
          <div class="contact-actions">
            <a class="button button--light" href="tel:${phoneRaw}" data-contact="footer">${phonePretty}</a>
            <a class="button button--ghost" href="mailto:${email}" data-contact="email">${email}</a>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer site-footer--rich">
      <div class="site-footer__brand">
        <strong>Memorialas</strong>
        <p>${escapeHtml(copy.footerText)}</p>
        <a class="site-footer__credit" href="https://nordhub.lt" target="_blank" rel="noopener" aria-label="Sukurta Nordhub MB">
          <img src="${prefix}assets/images/nordhub-logo.png" width="300" height="244" loading="lazy" alt="" />
          <span>Sukurta Nordhub MB</span>
        </a>
      </div>
      <nav class="site-footer__links" aria-label="Footer">
        <a href="${homeLinks.services}">${escapeHtml(ui[lang].nav.services)}</a>
        <a href="${homeLinks.works}">${escapeHtml(ui[lang].nav.works)}</a>
        <a href="${homeLinks.guides}">${escapeHtml(ui[lang].nav.guides)}</a>
        <a href="${homeLinks.about}">${escapeHtml(ui[lang].nav.about)}</a>
        <a href="${homeLinks.privacy}">${escapeHtml(trustPagesLabel(lang))}</a>
      </nav>
      <div class="site-footer__contact">
        <a href="tel:${phoneRaw}" data-contact="footer-small">${phonePretty}</a>
        <a href="mailto:${email}" data-contact="email-footer">${email}</a>
        <a href="${siteUrl}/">memorialas.lt</a>
      </div>
    </footer>

    <script src="${prefix}script.js?v=${assetVersion}" defer></script>
  </body>
</html>
`;

  return html;
}

function renderSitemap(contentGroups) {
  const languages = Object.keys(routes);
  const homeGroup = { paths: Object.fromEntries(languages.map((lang) => [lang, routes[lang].path])) };
  const groups = [homeGroup, ...contentGroups];
  const alternateXml = (paths, indent = "    ") =>
    `${languages
      .map(
        (lang) =>
          `${indent}<xhtml:link rel="alternate" hreflang="${routes[lang].htmlLang}" href="${siteUrl}${paths[lang]}" />`
      )
      .join("\n")}\n${indent}<xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${paths.lt}" />`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${groups
  .flatMap((group) =>
    languages.map(
      (lang) => `  <url>
    <loc>${siteUrl}${group.paths[lang]}</loc>
${alternateXml(group.paths, "    ")}
    <lastmod>2026-08-03</lastmod>
  </url>`
    )
  )
  .join("\n")}
</urlset>
`;
}

for (const lang of Object.keys(routes)) {
  const route = routes[lang];
  const targetDir = route.dir === "." ? rootDir : join(rootDir, route.dir);
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "index.html"), renderPage(lang), "utf8");
}

const contentGroups = buildContentPages({
  rootDir,
  siteUrl,
  routes,
  homeContent: content,
  phoneRaw,
  phonePretty,
  email
});

writeFileSync(join(rootDir, "sitemap.xml"), renderSitemap(contentGroups), "utf8");
