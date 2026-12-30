const photo = (file, alt) => ({ file: file + ".webp", width: 800, height: 650, alt });

export function coverGuide(lang) {
  const page = {
    lt: {
      slug: "kapo-dengimas-plokstemis-ar-skalda",
      title: "Kuo dengti kapą: granito plokštėmis ar skalda?",
      description: "Palyginkite visą ir dalinį kapo dengimą, skaldą bei gėlynus. Nuotraukose matyti, kur galima sodinti gėles ir kur kaupsis lapai.",
      lead: "Jei kapą lankote retai, paprasčiau nuvalyti vientisą plokštę. Jei mėgstate sodinti gėles, patogu palikti gėlyną palei taką. Skalda tinka ten, kur norite vėliau keisti gėlyno dydį.",
      sections: [
        ["Kada verta dengti visą kapą?", "Ant lygios dangos paprasčiau sušluoti spyglius ir lapus. Ant tamsaus poliruoto akmens greičiau pastebėsite žiedadulkes ir išdžiūvusių lašų žymes. Vazonui ir žibintui iš anksto numatykite lygią vietą, atokiau nuo užrašo.", "Prieš tvirtindami brėžinį paprašykite pažymėti plokščių siūles, vandens tekėjimo kryptį ir kurią dalį būtų galima nuimti, jei ateityje prireiktų atverti kapą."],
        ["Kiek vietos palikti gėlėms?", "Norint pasodinti kelis augalus, dažnai pakanka atviro kampo. Nuotraukoje lenktas granito bortelis skiria žemę nuo šviesios skaldos. Iš tako galima pasiekti ir augalą, ir už jo esančią žemę.", "Kampinis gėlynas su lenktu granito apvadu ir šviesia skalda."],
        ["Kaip prižiūrėti skaldą?", "Tarp akmenukų lieka smulkių lapų ir sėklų. Po medžiais juos tenka rinkti dažniau. Pasilikite šiek tiek tos pačios skaldos papildymui, nes vėliau pirktos spalva gali skirtis.", "Dvi kampu sujungtos granito gėlinės su oranžiniais žiedais skaldos fone."],
        ["Ką palyginti dviejuose pasiūlymuose?", "Du pasiūlymai lengviau palyginami, jei abiejuose numatyta tokia pati darbų apimtis.", ["Esamos dangos išardymas ir išvežimas", "Pagrindo paruošimas ir apvadų būklė", "Plokščių forma, jungtys ir išpjovos gėlėms", "Pristatymas, montavimas ir tako sutvarkymas"]]
      ]
    },
    en: {
      slug: "granite-slabs-or-gravel-for-a-grave",
      title: "Granite slabs or gravel for a grave?",
      description: "Compare full slabs, gravel and a planting pocket in real projects. See how each option affects clearing leaves, watering flowers and future access.",
      lead: "A continuous slab is easier to sweep on occasional visits. For seasonal flowers, leave a bed within reach of the path. Gravel gives you more freedom to change the planting layout later.",
      sections: [
        ["When does a full slab help?", "Leaves and pine needles sweep easily off flat stone. Pollen and dried water marks show up on dark polished granite. Plan a level spot for a lantern and a vase clear of the inscription.", "Ask for a drawing that shows the joints, the direction of drainage and which section can be lifted for a future burial."],
        ["How much space do plants need?", "A corner can be enough for a few plants. Here a curved strip of granite keeps soil separate from light gravel. Check that you can reach the plant and the soil behind it from the path.", "A curved granite border separates a corner planting pocket from pale gravel."],
        ["What upkeep does gravel need?", "Small leaves and seeds lodge between the stones, especially under trees. Keep some gravel from the same batch for topping up. Stone bought later may differ in colour.", "Two interlocking granite planters with orange flowers set in gravel."],
        ["How can you compare estimates?", "Ask both suppliers to specify the same items in writing.", ["Removal and disposal of the old cover", "Base preparation and condition of the edging", "Slab shape, joints and planting cutouts", "Delivery, installation and repairs to the path"]]
      ]
    },
    ru: {
      slug: "granitnye-plity-ili-shcheben",
      title: "Чем покрыть могилу: плитами или щебнем?",
      description: "Сравните сплошное покрытие гранитом, щебень и участки для цветов. На фотографиях видно, откуда удобно поливать растения и убирать листья.",
      lead: "Если вы приезжаете редко, проще смести листья с плиты. Для сезонных цветов оставьте клумбу со стороны дорожки. На участке со щебнем легче изменить границы посадок.",
      sections: [
        ["Когда стоит закрыть могилу плитами?", "С ровного камня легко убрать хвою и листья. На тёмном полированном граните заметны пыльца и следы капель. Предусмотрите ровное место для фонаря и вазы, чтобы они не заслоняли надпись.", "Попросите отметить на чертеже стыки плит, направление стока воды и часть покрытия, которую можно будет снять для следующего захоронения."],
        ["Сколько места оставить для цветов?", "Для нескольких растений часто достаточно угла. На фото изогнутый гранитный бордюр отделяет землю от светлого щебня. Проверьте, дотягиваетесь ли вы с дорожки до земли за растением.", "Угловая клумба с изогнутым гранитным бордюром и светлым щебнем."],
        ["Как ухаживать за щебнем?", "Между камешками задерживаются мелкие листья и семена. Под деревьями их приходится убирать чаще. Сохраните немного щебня из той же партии для подсыпки, так как оттенок может отличаться.", "Два гранитных цветника с оранжевыми цветами на фоне щебня."],
        ["Как сравнить две сметы?", "Попросите перечислить в обоих предложениях одни и те же работы.", ["Демонтаж и вывоз старого покрытия", "Подготовка основания и состояние бордюра", "Форма плит, стыки и вырезы под цветники", "Доставка, монтаж и восстановление дорожки"]]
      ]
    },
    pl: {
      slug: "plyty-granitowe-czy-grys-na-grob",
      title: "Płyty granitowe czy grys na grób?",
      description: "Porównaj pełną płytę, grys i miejsce na kwiaty. Zdjęcia pokazują, jak rozplanować nasadzenia, by ułatwić podlewanie i sprzątanie liści.",
      lead: "Przy rzadkich wizytach łatwiej zamieść płytę. Na sezonowe kwiaty warto zostawić rabatę od strony alejki. Na powierzchni z grysu łatwiej później zmienić zarys nasadzeń.",
      sections: [
        ["Kiedy wybrać pełną płytę?", "Z gładkiego kamienia łatwo zmieść liście i igły. Na ciemnym polerowanym granicie widać pyłki i ślady po wodzie. Zaplanuj równe miejsce na znicz i wazon, aby nie zasłaniały napisu.", "Poproś o zaznaczenie na rysunku łączeń, kierunku odpływu wody i części, którą można będzie zdjąć przy kolejnym pochówku."],
        ["Ile miejsca zostawić na kwiaty?", "Dla kilku roślin często wystarczy narożnik. Na zdjęciu łuk granitu oddziela ziemię od jasnego grysu. Sprawdź, czy z alejki można sięgnąć do rośliny i do ziemi za nią.", "Narożna rabata z łukowym obrzeżem z granitu i jasnym grysem."],
        ["Jak dbać o grys?", "Między kamykami zostają drobne liście i nasiona. Pod drzewami trzeba je zbierać częściej. Warto zachować trochę grysu z tej samej partii na uzupełnienia, bo kolejna może mieć inny odcień.", "Dwie połączone granitowe donice z pomarańczowymi kwiatami na tle grysu."],
        ["Jak porównać dwie wyceny?", "Poproś o uwzględnienie w obu ofertach tych samych prac.", ["Demontaż i wywóz starego pokrycia", "Przygotowanie podłoża i stan obrzeży", "Kształt płyt, łączenia i wycięcia na rośliny", "Dostawa, montaż i naprawa alejki"]]
      ]
    }
  }[lang];
  const [full, bed, gravel, list] = page.sections;
  return {
    ...page, image: 8, metaTitle: page.title + " | Memorialas", published: "2026-12-19T17:03:00+02:00",
    sections: [
      { title: full[0], paragraphs: full.slice(1), project: 5 },
      { title: bed[0], paragraphs: [bed[1]], photo: photo("kampinis-gelynas", bed[2]), project: 8 },
      { title: gravel[0], paragraphs: [gravel[1]], photo: photo("granito-remeliai-gelems", gravel[2]), project: 7 },
      { title: list[0], paragraphs: [list[1]], bullets: list[2] }
    ]
  };
}
