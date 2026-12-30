// Each pair shows two original views of the same installation, in catalog order.
const installations = [
  {
    photos: ["kapaviete-su-angelu", "paminklas-su-angelu"], height: 650, serviceIndex: 2,
    lt: {
      slug: "kapaviete-su-angelu-ir-gelynais", title: "Kapavietė su angelu ir gėlynais", type: "Granitas ir skalda",
      text: "Šviesus angelas virš rausvo granito paminklo, abipus gėlyno supilta skalda.",
      second: "Vaizdas iš šono į paaukštintą granito apvadą ir tris gėlynus.",
      overview: "Ties paminklu prasideda išilginis gėlynas. Du mažesni plotai gėlėms palikti prie tako, todėl juos galima apsodinti neįžengus į kapavietę.",
      features: ["Ant tamsaus akmens išryškėja šviesūs angelo sparnai", "Poliruotos juostos atskiria žemę nuo skaldos", "Šalia gėlynų lieka lygios vietos žvakėms"],
      consider: "Jei gėles sodinsite patys, prieš derindami brėžinį pažymėkite gėlynų kraštus virvele. Pabandykite pasiekti vidurinio gėlyno galą nuo tako. Jei per toli, galima jį sutrumpinti arba padalyti į dvi dalis."
    },
    en: {
      slug: "angel-memorial-with-flower-beds", title: "Angel memorial with flower beds", type: "Granite and gravel",
      text: "A pale angel above a red granite headstone with gravel on either side of a planted strip.",
      second: "Side view of the raised granite border and three flower beds.",
      overview: "A long bed extends out from the headstone. Two smaller pockets beside the path let the family change the flowers without stepping onto the grave.",
      features: ["Pale wings against a dark stone face", "Polished strips separating soil and gravel", "Flat surfaces for candles beside the beds"],
      consider: "Mark the proposed beds with string and try reaching the far end of the middle bed from the path. If it is out of reach, consider shortening it or dividing it into two pockets."
    },
    ru: {
      slug: "pamyatnik-s-angelom-i-cvetnikami", title: "Памятник с ангелом и цветниками", type: "Гранит и щебень",
      text: "Светлый ангел над красноватым гранитом, по обе стороны цветника насыпан щебень.",
      second: "Вид сбоку на приподнятый гранитный бордюр и три цветника.",
      overview: "От памятника вдоль могилы тянется цветник. Ещё два небольших участка у дорожки позволяют менять цветы, стоя за пределами ограды.",
      features: ["Светлые крылья на фоне тёмного камня", "Полосы гранита отделяют землю от щебня", "Ровные места для свечей по краям цветников"],
      consider: "Обозначьте границы цветников шнуром. Проверьте, дотягиваетесь ли вы до дальнего края центральной полосы с дорожки. При необходимости её можно укоротить или разделить на две части."
    },
    pl: {
      slug: "pomnik-z-aniolem-i-rabatami", title: "Pomnik z aniołem i rabatami", type: "Granit i grys",
      text: "Jasny anioł nad czerwonawym granitem i grys po obu stronach środkowej rabaty.",
      second: "Widok z boku na podwyższone obrzeże granitowe i trzy rabaty.",
      overview: "Od pomnika wzdłuż grobu biegnie rabata. Dwa mniejsze miejsca na kwiaty przy alejce pozwalają zmieniać nasadzenia bez wchodzenia na grób.",
      features: ["Jasne skrzydła na tle ciemnego kamienia", "Polerowane pasy oddzielające ziemię od grysu", "Płaskie miejsca na znicze obok rabat"],
      consider: "Zaznacz sznurkiem planowany obrys rabat. Sprawdź, czy z alejki da się sięgnąć do końca środkowej rabaty. Jeżeli jest zbyt długa, można ją skrócić lub podzielić na dwie części."
    }
  },
  {
    photos: ["lenkta-granito-plokste", "lenktas-gelynas"], height: 650, serviceIndex: 3,
    lt: {
      slug: "kapo-dengimas-plokstemis-su-gelynu", title: "Granito plokštės su lenktu gėlynu", type: "Dalinis dengimas",
      text: "Poliruotos plokštės su pilka granito juosta ir siauru gėlynu dešinėje.",
      second: "Lenktas plokštės kraštas ties gėlynu ir priekyje matomos plokščių jungtys.",
      overview: "Pilka juosta kerta tamsią dangą ir ties kraštu atkartoja gėlyno linkį. Žemė palikta tik viename šone, todėl didžiąją paviršiaus dalį galima nuvalyti šluoste.",
      features: ["Gėlynas pasiekiamas iš šono", "Lenktas kraštas atskiria žemę nuo akmens", "Ties paminklu palikta vietos žibintams"],
      consider: "Išmatuokite siauriausią būsimo gėlyno vietą. Palyginkite ją su pasirinkto augalo šaknų gumulu ir palikite vietos laistymui. Dar brėžinyje verta pažymėti, kur nuo plokščių tekės lietaus vanduo."
    },
    en: {
      slug: "granite-slabs-with-curved-flower-bed", title: "Granite slabs with a curved flower bed", type: "Partial cover",
      text: "Polished slabs with a grey granite band and a narrow flower bed on the right.",
      second: "Curved stone edge beside the planting and joints at the front of the slabs.",
      overview: "A grey band crosses the dark stone and echoes the curve of the bed. The soil stays on one side, leaving most of the surface easy to wipe clean.",
      features: ["Side access to the plants", "A curved edge between soil and stone", "A shelf for lanterns at the headstone"],
      consider: "Measure the narrowest part of the proposed bed against the root ball of the plant you want to grow. Allow room for watering and mark on the drawing where rain will run off the slabs."
    },
    ru: {
      slug: "granitnye-plity-s-izognutym-cvetnikom", title: "Гранитные плиты с изогнутым цветником", type: "Частичное покрытие",
      text: "Полированные плиты с серой полосой гранита и узким цветником справа.",
      second: "Изгиб плиты у клумбы и стыки плит на переднем плане.",
      overview: "Серая полоса на тёмном камне повторяет изгиб клумбы. Земля осталась только с одной стороны, поэтому большую часть поверхности легко протереть.",
      features: ["К растениям можно подойти сбоку", "Изогнутый край отделяет землю от камня", "У памятника есть место для фонарей"],
      consider: "Сравните ширину самой узкой части клумбы с размером корневого кома выбранного растения. Оставьте место для полива и отметьте на чертеже, куда с плит будет стекать дождевая вода."
    },
    pl: {
      slug: "plyty-granitowe-z-lukowa-rabata", title: "Płyty granitowe z łukową rabatą", type: "Częściowe przykrycie",
      text: "Polerowane płyty z szarym pasem granitu i wąską rabatą po prawej stronie.",
      second: "Łuk płyty przy rabacie i łączenia płyt widoczne od przodu.",
      overview: "Szary pas przecina ciemny kamień i powtarza łuk rabaty. Ziemia zajmuje tylko jeden bok, dzięki czemu większą część powierzchni łatwo przetrzeć.",
      features: ["Dostęp do roślin z boku", "Zaokrąglona krawędź oddziela ziemię od granitu", "Miejsce na znicze przy pomniku"],
      consider: "Porównaj szerokość rabaty w najwęższym miejscu z wielkością bryły korzeniowej wybranej rośliny. Zostaw miejsce na podlewanie i zaznacz na szkicu, gdzie z płyt będzie spływać woda."
    }
  },
  {
    photos: ["paminklas-knyga", "knygos-formos-antkapis"], height: 533, serviceIndex: 0,
    lt: {
      slug: "atverstos-knygos-formos-paminklas", title: "Atverstos knygos formos paminklas", type: "Žemas paminklas",
      text: "Tarp dviejų spygliuočių įrengta žema granito knyga su iškaltu kryžiumi.",
      second: "Knygos šone matomi iš akmens suformuoti lapų kraštai.",
      overview: "Raštuoto granito paviršių per vidurį dalija įduba. Kairėje iškaltas kryžius, o iš priekio matyti ploni akmens grioveliai, primenantys knygos lapus.",
      features: ["Du atskiri plotai užrašams", "Pasviręs paviršius atsuktas į taką", "Šiltas granito raštas dera su rausva skalda"],
      consider: "Prieš graviruojant verta atsispausdinti abu puslapius tikru dydžiu. Patikrinkite, ar ilgiausia pavardė telpa tarp kryžiaus ir vidurio linijos ir ar tekstą patogu skaityti stovint."
    },
    en: {
      slug: "open-book-granite-headstone", title: "Open book granite headstone", type: "Low memorial",
      text: "A low granite book with an engraved cross sits between two conifers.",
      second: "The side view shows the edges of the pages carved into the stone.",
      overview: "A central groove divides the patterned granite. A cross sits on the left page. From the front, fine grooves along the lower edge resemble the leaves of a book.",
      features: ["Two separate spaces for lettering", "A sloping face turned towards the path", "Warm grain paired with pink gravel"],
      consider: "Print both pages at actual size before engraving. Check that the longest surname fits between the cross and the fold, then read the layout from a standing position."
    },
    ru: {
      slug: "pamyatnik-v-vide-otkrytoy-knigi", title: "Памятник в виде открытой книги", type: "Низкое надгробие",
      text: "Гранитная книга с выгравированным крестом установлена между двумя хвойными кустами.",
      second: "На боковом срезе камня видны высеченные края страниц.",
      overview: "Углубление делит узорчатую поверхность гранита пополам. Слева высечен крест. Тонкие бороздки вдоль нижнего края напоминают страницы книги.",
      features: ["Два поля для надписей", "Наклонная поверхность обращена к дорожке", "Тёплый рисунок гранита сочетается с розовым щебнем"],
      consider: "Распечатайте обе страницы в натуральную величину. Проверьте, помещается ли самая длинная фамилия между крестом и сгибом и удобно ли читать текст стоя."
    },
    pl: {
      slug: "nagrobek-w-ksztalcie-otwartej-ksiegi", title: "Nagrobek w kształcie otwartej księgi", type: "Niski nagrobek",
      text: "Granitowa księga z wyrytym krzyżem między dwoma iglakami.",
      second: "Na bocznej krawędzi kamienia widać wyrzeźbione brzegi kart.",
      overview: "Wgłębienie dzieli wzorzysty granit na dwie strony. Na lewej widnieje krzyż. Od przodu widać rowki wzdłuż dolnej krawędzi przypominające karty księgi.",
      features: ["Dwa osobne pola na napisy", "Nachylona powierzchnia zwrócona ku alejce", "Ciepły rysunek kamienia i różowy grys"],
      consider: "Wydrukuj obie strony w naturalnej wielkości. Sprawdź, czy najdłuższe nazwisko mieści się między krzyżem a zgięciem księgi i czy napis jest czytelny z pozycji stojącej."
    }
  },
  {
    photos: ["lanko-formos-paminklas", "lenktas-juodas-paminklas"], height: 533, serviceIndex: 1,
    lt: {
      slug: "lanko-formos-paminklas", title: "Lanko formos paminklas", type: "Dviejų spalvų granitas",
      text: "Žemas tamsaus granito lankas ir šviesi banguota plokštė kapavietės priekyje.",
      second: "Šviesesnis apvadas aplink tamsią lenktą paminklo dalį.",
      overview: "Tamsus lankas pakeltas virš žemės. Jo linkis atsikartoja šviesioje kampinėje plokštėje. Tarp šių dviejų akmens dalių lieka atviras plotas augalams.",
      features: ["Platus ir žemas užrašo laukas", "Šviesus kontūras išryškina siluetą", "Akmeninis kampas šalia tako"],
      consider: "Išdėstykite vardus ir datas ant paminklo kontūro brėžinio. Lanko galai siaurėja, todėl prieš užsakant akmenį verta palyginti vienos ir dviejų eilučių maketus."
    },
    en: {
      slug: "arched-granite-headstone", title: "Arched granite headstone", type: "Two-tone granite",
      text: "A low dark granite arc faces a pale curved slab at the front of the plot.",
      second: "A lighter border traces the dark arc of the monument.",
      overview: "The dark arc sits above the soil. Its shape is repeated in a light corner slab, leaving an open planting area between the two pieces of stone.",
      features: ["A wide, low lettering panel", "A pale outline around the stone", "A stone corner beside the path"],
      consider: "Lay the names and dates on a drawing of the actual outline. Both ends taper, so compare a single row of text with a two-line layout before ordering the stone."
    },
    ru: {
      slug: "dugoobraznyy-pamyatnik", title: "Памятник в форме дуги", type: "Два оттенка гранита",
      text: "Низкая тёмная дуга и светлая волнистая плита у переднего края участка.",
      second: "Светлая окантовка повторяет изгиб тёмной части памятника.",
      overview: "Тёмная дуга приподнята над землёй. Её изгиб повторяется в светлой угловой плите. Между двумя каменными деталями оставлено место для растений.",
      features: ["Широкое невысокое поле для текста", "Светлый контур подчёркивает силуэт", "Каменная площадка рядом с дорожкой"],
      consider: "Разместите имена и даты на чертеже с точным контуром памятника. Края дуги сужаются, поэтому до заказа камня стоит сравнить варианты в одну и две строки."
    },
    pl: {
      slug: "lukowy-pomnik-granitowy", title: "Łukowy pomnik granitowy", type: "Dwa odcienie granitu",
      text: "Niski łuk z ciemnego granitu i jasna falista płyta z przodu grobu.",
      second: "Jaśniejsza obwódka podkreśla łuk ciemnej części pomnika.",
      overview: "Ciemny łuk unosi się nad ziemią. Jego linię powtarza jasna płyta w narożniku. Pomiędzy tymi elementami pozostało miejsce na rośliny.",
      features: ["Szerokie, niskie pole na napis", "Jasny kontur podkreślający kształt", "Kamienna powierzchnia obok alejki"],
      consider: "Rozmieść imiona i daty na szkicu z dokładnym obrysem pomnika. Końce łuku zwężają się, dlatego przed zamówieniem warto porównać układ napisów w jednym i dwóch wierszach."
    }
  },
  {
    photos: ["dvieju-daliu-paminklas", "kapaviete-su-baltomis-gelemis"], height: 533, serviceIndex: 1,
    lt: {
      slug: "dvieju-daliu-pilko-granito-paminklas", title: "Dviejų dalių pilko granito paminklas", type: "Skulptūrinė forma",
      text: "Aukšta tamsi stela su kryžiumi ir šviesi lenkta granito dalis tarp baltų žiedų.",
      second: "Visa kapavietė su pilku apvadu, atviru gėlynu ir dviejų dalių paminklu.",
      overview: "Aukštesnė paminklo dalis stovi kairėje, žemesnė driekiasi į dešinę. Baltos gėlės auga po pat akmens kraštu, o priekyje palikta vietos želdiniams.",
      features: ["Vertikalus kryžiaus motyvas", "Platus šviesus paviršius užrašui", "Tiesus granito apvadas aplink atvirą gėlyną"],
      consider: "Pažymėkite, kiek užaugs gėlės ties žemiausiu akmens kraštu. Planuojant užrašą svarbu palikti vietos apačioje, kad vasarą žiedai neuždengtų datų."
    },
    en: {
      slug: "two-piece-grey-granite-memorial", title: "Two-piece grey granite memorial", type: "Sculpted granite",
      text: "A tall dark stone with a cross and a pale curved section above white flowers.",
      second: "The full plot with a grey border, open bed and two-piece monument.",
      overview: "A taller section stands on the left and a lower stone extends to the right. White flowers line the lower edge, with space for planting in front.",
      features: ["An upright cross motif", "A broad pale surface for lettering", "A straight granite border around the open bed"],
      consider: "Mark the mature height of the flowers at the lowest edge of the stone. Leave enough clearance below the letters so summer growth will not hide the dates."
    },
    ru: {
      slug: "pamyatnik-iz-dvuh-chastey-serogo-granita", title: "Памятник из двух частей серого гранита", type: "Фигурная обработка",
      text: "Высокая тёмная стела с крестом и светлая изогнутая часть над белыми цветами.",
      second: "Общий вид участка с серым бордюром, цветником и памятником из двух частей.",
      overview: "Высокая часть стоит слева, низкий камень уходит вправо. Под самым краем светлого гранита растут белые цветы, впереди оставлено место для посадок.",
      features: ["Вертикальный мотив креста", "Широкое светлое поле для надписи", "Прямой гранитный бордюр вокруг клумбы"],
      consider: "Отметьте высоту взрослых растений у нижнего края камня. Оставьте отступ под надписью, чтобы летом цветы не закрывали даты."
    },
    pl: {
      slug: "dwuczesciowy-pomnik-z-szarego-granitu", title: "Dwuczęściowy pomnik z szarego granitu", type: "Rzeźbiony granit",
      text: "Wysoka ciemna stela z krzyżem i jasny wygięty element nad białymi kwiatami.",
      second: "Cały grób z szarym obrzeżem, otwartą rabatą i dwuczęściowym pomnikiem.",
      overview: "Wyższa część stoi po lewej, a niższy kamień rozciąga się w prawo. Białe kwiaty rosną przy dolnej krawędzi granitu. Z przodu zostało miejsce na nasadzenia.",
      features: ["Pionowy motyw krzyża", "Szerokie jasne pole na napis", "Proste obrzeże wokół otwartej rabaty"],
      consider: "Zaznacz docelową wysokość roślin przy dolnej krawędzi granitu. Zostaw pod napisem tyle miejsca, by kwiaty latem nie zasłaniały dat."
    }
  }
];

export function portfolioAdditions(lang) {
  return installations.map(({ photos, height, serviceIndex, [lang]: copy }) => {
    const { type, title, text, second, ...detail } = copy;
    const photo = (name, alt) => ({ file: name + ".webp", width: 800, height, alt });
    return {
      ...detail, serviceIndex, published: "2026-12-19T17:03:00+02:00",
      extra: { ...photo(photos[0], text), type, title, text },
      secondPhoto: photo(photos[1], second)
    };
  });
}
