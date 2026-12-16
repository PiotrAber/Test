/* ==========================================================================
   MSC POESIA — Complete Structured Technical Sheet Data (Edition 05.2026 ENG)
   100% faithful dataset from MSC-Poesia-karta-techniczna-i-plany.pdf (17 pp.)
   Includes full Polish (PL) translation and verbatim original English (EN).
   ========================================================================== */

window.MSC_POESIA_DATA = {
  meta: {
    shipName: 'MSC POESIA',
    brand: 'MSC CRUISES',
    edition: '05.2026 ENG',
    website: 'MSCCRUISES.COM',
    sourcePdf: '../MSC-Poesia-karta-techniczna-i-plany.pdf'
  },

  pages: [
    {
      id: 'home',
      href: 'index.html',
      navKey: 'navHome',
      title: { pl: 'Start — MSC Poesia', en: 'Home — MSC Poesia' }
    },
    {
      id: 'anatomy',
      href: 'anatomia-3d.html',
      navKey: 'navAnatomy',
      pdfPages: { pl: 'SYNTETYCZNY MODEL 3D · STR. 2 i 14–16', en: '3D INTERACTIVE MODEL · PP. 2 & 14–16' },
      title: { pl: 'Rozłożenie statku 3D', en: '3D Exploded Ship' },
      desc: {
        pl: 'Rozsuń wszystkie 13 pokładów pasażerskich w izometrii 3D, podziel jednostkę na 4 strefy funkcjonalne, obracaj bryłę i wysuwaj dowolny poziom jak szufladę.',
        en: 'Explode all 13 guest decks in 3D isometric space, separate into 4 functional modules, orbit freely, and slide any deck out like a drawer.'
      },
      metric: { pl: '13 poziomów · 4 strefy', en: '13 levels · 4 zones' },
      thumb: 'assets/profiles/ship-deck-profile.png',
      thumbFit: 'contain'
    },
    {
      id: 'specs',
      href: 'dane-techniczne.html',
      navKey: 'navSpecs',
      pdfPages: { pl: 'KARTA PDF · STRONA 2', en: 'TECHNICAL SHEET · PAGE 2' },
      title: { pl: 'Dane techniczne i przekrój', en: 'Technical Specs & Profile' },
      desc: {
        pl: 'Komplet 13 parametrów technicznych jednostki (293,80 m, 92.627 GT, 23 węzły, 2 płetwy stabilizacyjne, 3 baseny, 9 jacuzzi) oraz interaktywny przekrój boczny.',
        en: 'All 13 ship specifications (293.80 m, 92,627 GT, 23 knots, 2 stabilizer fins, 3 pools, 9 whirlpools) plus interactive side-profile deck scanner.'
      },
      metric: { pl: '13 parametrów · 59,64 m wys.', en: '13 specs · 59.64 m height' },
      thumb: 'assets/photos/msc-gym.jpg',
      thumbFit: 'cover'
    },
    {
      id: 'services',
      href: 'uslugi.html',
      navKey: 'navServices',
      pdfPages: { pl: 'KARTA PDF · STRONA 3', en: 'TECHNICAL SHEET · PAGE 3' },
      title: { pl: 'Usługi, Konferencje i MSC for Me', en: 'Services, Conferences & MSC for Me' },
      desc: {
        pl: 'Recepcja, centrum medyczne, biuro wycieczek, 4 sale konferencyjne (sceny i parkiety w m²), zaplecze AV Incentive oraz darmowa technologia pokładowa MSC for Me.',
        en: 'Guest services, medical centre, excursions, 4 conference venues (stage & dance floor m²), AV incentive facilities, and complimentary MSC for Me.'
      },
      metric: { pl: '8 stref · 1.125 miejsc w teatrze', en: '8 venues · 1,125 theatre seats' },
      thumb: 'assets/photos/teatro-carlo-felice.jpg',
      thumbFit: 'cover'
    },
    {
      id: 'venues',
      href: 'gastronomia-i-rozrywka.html',
      navKey: 'navVenues',
      pdfPages: { pl: 'KARTA PDF · STRONY 4–5', en: 'TECHNICAL SHEET · PAGES 4–5' },
      title: { pl: 'Gastronomia, Rozrywka, SPA i Sport', en: 'Dining, Leisure, Spa & Sports' },
      desc: {
        pl: 'Przeszukiwalny katalog wszystkich 48 przestrzeni: 5 restauracji, 10 barów, 9 sklepów, rozrywka, kluby dziecięce, MSC Aurea Spa (1.160 m²), baseny i galeria 20 zdjęć.',
        en: 'Filterable directory of all 48 public venues: 5 restaurants, 10 bars, 9 shops, entertainment, kids clubs, MSC Aurea Spa (1,160 m²), pools & 20-photo gallery.'
      },
      metric: { pl: '48 przestrzeni · 20 fotografii', en: '48 venues · 20 photographs' },
      thumb: 'assets/photos/coral-bay.jpg',
      thumbFit: 'cover'
    },
    {
      id: 'yacht-club',
      href: 'yacht-club.html',
      navKey: 'navYachtClub',
      pdfPages: { pl: 'KARTA PDF · STRONY 7–8', en: 'TECHNICAL SHEET · PAGES 7–8' },
      title: { pl: 'MSC Yacht Club', en: 'MSC Yacht Club' },
      desc: {
        pl: 'Ekskluzywna strefa „statek w statku”: 69 apartamentów z 24-godzinnym kamerdynerem, Top Sail Lounge, prywatna restauracja, taras słoneczny i 4 kategorie apartamentów.',
        en: 'Exclusive ship-within-a-ship sanctuary: 69 suites with 24-hour butler service, Top Sail Lounge, private restaurant, sundeck & 4 suite categories.'
      },
      metric: { pl: '69 apartamentów · 24h butler', en: '69 suites · 24h butler' },
      thumb: 'assets/photos/yc-top-sail-lounge.jpg',
      thumbFit: 'cover'
    },
    {
      id: 'cabins',
      href: 'kabiny.html',
      navKey: 'navCabins',
      pdfPages: { pl: 'KARTA PDF · STRONY 6, 8–11, 13', en: 'TECHNICAL SHEET · PAGES 6, 8–11, 13' },
      title: { pl: '15 kategorii kabin i rzuty 2D', en: '15 Cabin Categories & 2D Plans' },
      desc: {
        pl: 'Kompletne zestawienie wszystkich 15 kategorii (YC3–IR1) z przełącznikiem Zdjęcie ↔ Rzut 2D, powierzchniami m², udogodnieniami w standardzie i 5 uwagami konfiguracyjnymi.',
        en: 'All 15 accommodation categories (YC3–IR1) with Photo ↔ 2D Floor Plan toggles, exact m² areas, included facilities, and all 5 configuration notes.'
      },
      metric: { pl: '1.223 kabiny · 15 rzutów 2D', en: '1,223 cabins · 15 2D plans' },
      thumb: 'assets/photos/cabin-balcony-hero.jpg',
      thumbFit: 'cover'
    },
    {
      id: 'accessibility',
      href: 'dostepnosc.html',
      navKey: 'navAccessibility',
      pdfPages: { pl: 'KARTA PDF · STRONA 12', en: 'TECHNICAL SHEET · PAGE 12' },
      title: { pl: 'Dostępność bez barier', en: 'Accessible Cruising' },
      desc: {
        pl: '17 kabin dostosowanych (H) w 4 klasach z rzutami 2D oraz kompletna 11-wierszowa specyfikacja techniczna drzwi, łazienek, wind i procedur ewakuacyjnych.',
        en: '17 accessible cabins (H) across 4 tiers with wide-door 2D floor plans plus complete 11-row accessibility specifications for doors, baths, lifts & lifeboats.'
      },
      metric: { pl: '17 kabin H · drzwi 82 / 91,5 cm', en: '17 H cabins · 82 / 91.5 cm doors' },
      thumb: 'assets/photos/accessible-balcony-hero.jpg',
      thumbFit: 'cover'
    },
    {
      id: 'decks',
      href: 'plany-pokladow.html',
      navKey: 'navDecks',
      pdfPages: { pl: 'KARTA PDF · STRONY 13–16', en: 'TECHNICAL SHEET · PAGES 13–16' },
      title: { pl: 'Interaktywne plany 13 pokładów', en: 'All 13 Guest Deck Plans' },
      desc: {
        pl: 'Wysokorozdzielcze plany od Deck 4 Boccaccio po Deck 16 Sport z zoomem, obrotem, pełnym ekranem, wyszukiwarką numerów kabin (5002–15025) i legendą 9 symboli SVG.',
        en: 'High-resolution blueprints from Deck 4 Boccaccio to Deck 16 Sport with zoom, pan, rotate, fullscreen modal, cabin finder (5002–15025) & 9-symbol SVG legend.'
      },
      metric: { pl: 'Deck 4–16 · wyszukiwarka kabin', en: 'Deck 4–16 · cabin finder' },
      thumb: 'assets/decks/deck-13-foscolo.png',
      thumbFit: 'rotated-blueprint'
    }
  ],

  i18n: {
    pl: {
      brandTag: 'BEST REJS · 05.2026',
      navHome: 'Start',
      navAnatomy: 'Rozłożenie 3D',
      navSpecs: 'Dane tech.',
      navServices: 'Usługi',
      navVenues: 'Gastronomia i SPA',
      navYachtClub: 'Yacht Club',
      navCabins: 'Kabiny',
      navAccessibility: 'Dostępność',
      navDecks: 'Plany pokładów',
      hubEyebrow: 'PRZEWODNIK PO SERWISIE · 8 DEDYKOWANYCH PODSTRON',
      hubTitle: 'Odkryj kartę techniczną MSC Poesia rozdział po rozdziale',
      hubLead: 'Każda sekcja dokumentu PDF (strony 1–17) ma teraz własną, przejrzystą podstronę z interaktywnymi narzędziami, fotografiami i głębokim linkowaniem między pokładami i kabinami.',
      hubOpenPage: 'Otwórz podstronę',
      homeJumpEyebrow: 'SZYBKA NAWIGACJA POKŁADOWA',
      homeJumpTitle: 'Znajdź dowolną kabinę lub lokal na MSC Poesia',
      homeJumpLead: 'Wpisz numer kabiny (np. 15003, 9112, 8001, 5063) albo nazwę przestrzeni (np. Teatro, Spa, Butcher’s Cut, Barber) — przeniesiemy Cię bezpośrednio na właściwy plan pokładu.',
      homeJumpBtn: 'Pokaż na planie pokładu →',
      chapterPrevLabel: 'Poprzednia podstrona',
      chapterNextLabel: 'Następna podstrona',
      breadcrumbHome: 'Start',
      ycSuitesTitle: '4 kategorie apartamentów MSC Yacht Club (Strona 8)',
      ycSuitesLead: 'Kliknij „Pokaż rzut 2D” na dowolnym apartamencie lub przejdź do pełnego katalogu 15 kategorii kabin na podstronie Kabiny.',
      ycCompareAllCabins: 'Porównaj ze wszystkimi 15 kategoriami kabin →',
      venuesWellnessEyebrow: 'STRONA 5 · WELLNESS, RODZINA I SPORT',
      venuesWellnessTitle: 'Strefy relaksu, baseny, kluby dziecięce i fitness',
      venuesWellnessLead: 'MSC Aurea Spa (1.160 m² na pokładzie 13 Foscolo), strefy basenowe Coral Bay i Cayo Levantado, solarium Top 15 oraz kompleks rodzinno-sportowy na pokładach 14 i 16.',
      pauseMotion: 'Wstrzymaj ruch',
      playMotion: 'Wznów ruch',
      heroEyebrow: 'OFICJALNA KARTA TECHNICZNA · WYDANIE 05.2026',
      heroTitle: 'MSC POESIA',
      heroSubtitle: 'Poezja morskiej elegancji — kompletna specyfikacja techniczna, 15 kategorii kabin, ekskluzywny MSC Yacht Club oraz interaktywne plany wszystkich 13 pokładów pasażerskich.',
      heroCtaAnatomy: 'Rozłóż statek 3D',
      heroCtaDecks: 'Eksploruj plany pokładów',
      heroCtaCabins: 'Przeglądaj 15 kategorii kabin',
      heroCtaSpecs: 'Karta techniczna',

      anatomyEyebrow: 'INTERAKTYWNA ANATOMIA 3D · 13 POZIOMÓW I 4 STREFY',
      anatomyTitle: 'Rozłożenie MSC Poesia na poziomy',
      anatomyLead: 'Zobacz architekturę statku w przestrzennym widoku rozstrzelonym (exploded view): rozsuń wszystkie 13 pokładów pasażerskich w pionie, podziel jednostkę na 4 strefy funkcjonalne, obracaj bryłę w 3D i wysuwaj dowolny pokład jak szufladę.',
      anatomyAnimateExplode: 'Animuj rozłożenie',
      anatomyAnimateAssemble: 'Złóż statek',
      anatomyModeAssembled: 'Złożony (0%)',
      anatomyModeLevels: '13 poziomów (100%)',
      anatomyModeZones: '4 strefy funkcjonalne',
      anatomySliderLabel: 'Stopień rozłożenia statku',
      anatomyCamIso: 'Izometria 3D',
      anatomyCamSide: 'Profil 3D',
      anatomyCamTop: 'Widok z góry',
      anatomyCamSpin: 'Auto-obrót',
      anatomyDragHint: 'Przeciągnij na scenie, aby obrócić 3D · Kliknij dowolny pokład, aby go wysunąć',
      anatomySelectedZone: 'Strefa funkcjonalna',
      anatomyOpenBlueprint: 'Otwórz szczegółowy plan pokładu',
      anatomyWaterline: 'LINIA WODNA · 293,80 m × 32,20 m',
      anatomyDeckPickerTitle: 'Wysuń poziom ze stosu 3D',
      scrollCue: 'Przewiń w dół, aby odkryć statek',
      kpiLength: 'Długość całkowita',
      kpiTonnage: 'Tonaż brutto (GT)',
      kpiGuests: 'Pasażerowie',
      kpiCabins: 'Kabiny (w tym 17 H)',
      kpiSpeed: 'Prędkość maks.',
      kpiDecks: 'Pokłady (13 dla gości)',

      specsEyebrow: 'STRONA 2 · CHARAKTERYSTYKA JEDNOSTKI',
      specsTitle: 'Parametry techniczne statku',
      specsLead: 'Wszystkie kluczowe dane konstrukcyjne, pojemność pasażerska, system stabilizacji oraz pionowy przekrój wszystkich 13 pokładów pasażerskich inspirowanych włoskimi poetami.',
      profileTitle: 'Interaktywny przekrój pokładów MSC Poesia',
      profileHint: 'Kliknij dowolny pokład na liście obok profilu, aby podświetlić jego poziom na sylwetce statku i przejść do szczegółowego planu.',
      openDeckBtn: 'Otwórz plan pokładu',
      specsTableCaption: 'Charakterystyka techniczna statku MSC Poesia',
      colParam: 'Parametr',
      colValue: 'Wartość',

      servicesEyebrow: 'STRONA 3 · USŁUGI WSPÓLNE I KONFERENCJE',
      servicesTitle: 'Usługi pokładowe, konferencje i MSC for Me',
      servicesLead: 'Centrum medyczne, całodobowa recepcja, biuro wycieczek, przestrzenie konferencyjne i eventowe z zaawansowaną techniką AV oraz bezpłatna platforma cyfrowa MSC for Me.',
      variousServicesTitle: 'Usługi różne (Various Services)',
      confRoomsTitle: 'Sale konferencyjne (Conference Rooms)',
      colName: 'Nazwa',
      colUse: 'Przeznaczenie',
      colSeats: 'Miejsca',
      colSurface: 'Powierzchnia (m²)',
      colDeck: 'Pokład',
      colStage: 'Scena (m²)',
      colDanceFloor: 'Parkiet (m²)',
      incentiveTitle: 'Zaplecze Incentive (Incentive Facilities)',
      incentiveText: 'Statek wyposażony jest w zaawansowane systemy nagłośnienia i oświetlenia, sprzęt do projekcji wideo oraz sterowaną komputerowo ścianę plazmową. Nowoczesny system współdzielenia obrazu (vision sharing) umożliwia przesyłanie transmisji z dowolnego źródła na statku do całego statku lub wybranych salonów i stref publicznych. Połączenie internetowe Wi-Fi dostępne jest we wszystkich strefach publicznych.',
      mscForMeSlogan: 'CONNECT. ENJOY. JUST BE.',
      mscForMeHeading: 'NA POKŁADZIE MSC POESIA TECHNOLOGIA SŁUŻY SZTUCE GOŚCINNOŚCI.',
      mscForMeBody: 'Dzięki MSC for Me goście mogą pozostać w kontakcie z rodziną i przyjaciółmi oraz uzyskać wszystkie potrzebne informacje, wskazówki i inspiracje zawsze i wszędzie — bezpłatnie poprzez aplikację mobilną oraz interaktywne ekrany dotykowe. Aby korzystać z aplikacji mobilnej, wystarczy połączyć się z bezpłatną pokładową siecią Wi-Fi — pakiet internetowy nie jest wymagany!',
      mscForMeNote: 'Uwaga: funkcjonalność aplikacji MSC for Me może się różnić w zależności od statku oraz rynku.',
      mscForMePill1: 'Aplikacja mobilna',
      mscForMePill2: 'Interaktywne ekrany dotykowe',
      mscForMePill3: 'Bezpłatne pokładowe Wi-Fi',
      mscForMePill4: 'Bez pakietu internetowego',

      venuesEyebrow: 'STRONY 4–5 · GASTRONOMIA, ROZRYWKA, SPA I SPORT',
      venuesTitle: 'Restauracje, bary, sklepy, rozrywka, SPA i baseny',
      venuesLead: 'Kompletny katalog wszystkich przestrzeni publicznych MSC Poesia — z dokładną liczbą miejsc, powierzchnią w m², przypisaniem do pokładu oraz wyszukiwarką.',
      searchPlaceholder: 'Szukaj przestrzeni, baru, restauracji, sklepu lub pokładu...',
      filterDeckAll: 'Wszystkie pokłady',
      venuesCountLabel: 'Wyświetlane miejsca',
      totalSeatsLabel: 'Suma miejsc (widoczne)',
      totalAreaLabel: 'Suma powierzchni (widoczne)',
      dutyFreeNote: '* W zależności od trasy rejsu oraz obowiązujących przepisów prawa.',
      galleryEyebrow: 'GALERIA WNĘTRZ Z KARTY TECHNICZNEJ',
      galleryTitle: 'Odkryj przestrzenie MSC Poesia',
      galleryLead: 'Autentyczne fotografie z oficjalnej karty technicznej statku — kliknij dowolne zdjęcie, aby otworzyć pełny podgląd.',

      ycEyebrow: 'STRONY 7–8 · EKSKLUZYWNA STREFA „STATEK W STATKU”',
      ycTitle: 'MSC Yacht Club',
      ycLead: 'Prywatny azyl luksusu na dziobowych górnych pokładach MSC Poesia: 69 apartamentów z całodobową obsługą kamerdynera, prywatny Top Sail Lounge, ekskluzywna restauracja i słoneczny taras z hydromasażem.',
      ycServicesCaption: 'Ekskluzywne usługi MSC Yacht Club',
      ycColExclusive: 'Usługa ekskluzywna',
      ycIncludedTitle: 'Udogodnienia w cenie (MSC Yacht Club)',
      ycRepNote: 'Zdjęcia mają charakter poglądowy. Rozmiar, układ i umeblowanie mogą się różnić (w ramach tej samej kategorii kabiny).',

      cabinsEyebrow: 'STRONY 6, 8–11, 13 · ZAKWATEROWANIE NA POKŁADZIE',
      cabinsTitle: '15 kategorii kabin i apartamentów',
      cabinsLead: 'Pełne zestawienie wszystkich kategorii kabin MSC Poesia — ze zdjęciami wnętrz, architektonicznymi rzutami 2D, powierzchnią kabiny i balkonu, zakresem pokładów oraz maksymalnym obłożeniem.',
      cabinLegendTitle: 'Legenda ikon kabin',
      cabinSizeLabel: 'Powierzchnia kabiny (m²)',
      balconySizeLabel: 'Powierzchnia balkonu (m²)',
      deckLocationLabel: 'Lokalizacja pokładu',
      accommodatingLabel: 'Maksymalna liczba gości',
      includedFacilitiesTitle: 'Wyposażenie w standardzie',
      viewFloorplanBtn: 'Pokaż rzut 2D',
      viewPhotoBtn: 'Pokaż zdjęcie',
      inspectCabinBtn: 'Szczegóły i rzut',
      showOnDeckBtn: 'Zobacz na planie pokładu',
      allCategoriesTableTitle: 'Zbiorcza tabela wszystkich 15 kategorii kabin (Strona 13)',
      colCategory: 'Kategoria',
      colCode: 'Kod',
      colTier: 'Klasa',
      colCabinSize: 'Kabina (m²)',
      colBalconySize: 'Balkon (m²)',
      colMaxGuests: 'Osób maks.',
      importantNotesTitle: 'Ważne informacje o konfiguracji kabin',
      legalDisclaimer: 'Konfiguracja statku, dane oraz opisy mogą ulec zmianie w zależności od sezonu oraz trasy rejsu i muszą zostać zweryfikowane w momencie dokonywania rezerwacji.',

      accEyebrow: 'STRONA 12 · DOSTĘPNOŚĆ BEZ BARIER',
      accTitle: 'Udogodnienia dla gości z niepełnosprawnością lub ograniczoną mobilnością',
      accLead: '17 specjalnie zaprojektowanych kabin w 4 klasach zakwaterowania z poszerzonymi drzwiami, przestronnymi łazienkami oraz pełną specyfikacją dostępności na pokładzie.',
      accAvailableIn: 'Dostępne w kategoriach:',
      accTableCaption: 'Specyfikacja techniczna dostępności (Strona 12)',
      accFootnote1: '* Wyłącznie podczas zaokrętowania, wyokrętowania oraz w sytuacjach awaryjnych.',
      accFootnote2: '** W przypadku sytuacji awaryjnej dedykowany personel pomoże gościom z niepełnosprawnością lub ograniczoną mobilnością wejść na pokład szalup ratunkowych.',
      accPhoto1Title: 'KABINA BALKONOWA DLA OSÓB Z OGRANICZONĄ MOBILNOŚCIĄ',
      accPhoto1Deck: 'H · drzwi 82 cm',
      accPhoto2Title: 'DEDYKOWANA POMOC I OBSŁUGA POKŁADOWA',
      accPhoto2Deck: '17 kabin H',

      decksEyebrow: 'STRONY 13–16 · INTERAKTYWNE PLANY ARCHITEKTONICZNE',
      decksTitle: 'Plany wszystkich 13 pokładów pasażerskich',
      decksLead: 'Wyszukaj dowolny numer kabiny (np. 15003, 11001, 8037, 5011) lub nazwę lokalu, przełączaj pokłady od Boccaccio 4 po Sport 16, powiększaj i przesuwaj oryginalne plany w wysokiej rozdzielczości.',
      cabinFinderLabel: 'Wyszukiwarka kabin i miejsc na planach',
      cabinFinderPlaceholder: 'Wpisz numer kabiny (np. 15003, 9112, 5063) lub miejsce (np. Spa, Teatro)...',
      cabinFinderBtn: 'Znajdź',
      deckStackTitle: 'Wybierz pokład',
      zoomIn: 'Powiększ',
      zoomOut: 'Pomniejsz',
      zoomReset: 'Dopasuj',
      fullscreenPlan: 'Pełny ekran',
      rotateView: 'Widok poziomy / pionowy',
      deckLegendTitle: 'Legenda symboli na planach pokładów',
      deckSpacesTitle: 'Główne strefy i udogodnienia na tym pokładzie',
      deckCabinsRangeTitle: 'Zakres numeracji i kategorie kabin',
      deckAllStripTitle: 'Szybki podgląd wszystkich 13 pokładów (Deck 4 – Deck 16)',
      bowLabel: 'DZIOB (BOW)',
      sternLabel: 'RUFA (STERN)',

      footerTitle: 'MSC POESIA · Karta Techniczna i Plany Pokładów',
      footerSub: 'Wszystkie dane, wymiary, kategorie kabin, fotografie oraz plany pokładów opracowane w 100% na podstawie oficjalnego dokumentu MSC Cruises (Edition 05.2026 ENG).',
      backToTop: 'Wróć na mostek',
      modalClose: 'Zamknij'
    },
    en: {
      brandTag: 'BEST REJS · 05.2026',
      navHome: 'Home',
      navAnatomy: '3D Explode',
      navSpecs: 'Specs',
      navServices: 'Services',
      navVenues: 'Dining & Spa',
      navYachtClub: 'Yacht Club',
      navCabins: 'Cabins',
      navAccessibility: 'Accessibility',
      navDecks: 'Deck Plans',
      hubEyebrow: 'SITE DIRECTORY · 8 DEDICATED SUBPAGES',
      hubTitle: 'Explore the MSC Poesia Technical Sheet Chapter by Chapter',
      hubLead: 'Every chapter of the 17-page official technical sheet now lives on its own focused, fast-loading subpage with interactive tools, photography, and deep-linking across decks and cabins.',
      hubOpenPage: 'Open subpage',
      homeJumpEyebrow: 'INSTANT ONBOARD LOOKUP',
      homeJumpTitle: 'Locate Any Cabin or Onboard Venue on MSC Poesia',
      homeJumpLead: 'Enter any cabin number (e.g. 15003, 9112, 8001, 5063) or venue name (e.g. Teatro, Spa, Butcher’s Cut, Barber) to jump straight to its deck blueprint.',
      homeJumpBtn: 'Locate on Deck Plan →',
      chapterPrevLabel: 'Previous subpage',
      chapterNextLabel: 'Next subpage',
      breadcrumbHome: 'Home',
      ycSuitesTitle: '4 MSC Yacht Club Suite Categories (Page 8)',
      ycSuitesLead: 'Toggle Photo ↔ 2D Floor Plan on any suite below, or open the full 15-category matrix on the Cabins subpage.',
      ycCompareAllCabins: 'Compare all 15 cabin categories →',
      venuesWellnessEyebrow: 'PAGE 5 · WELLNESS, FAMILY & SPORTS',
      venuesWellnessTitle: 'Spa Sanctuary, Pool Decks, Kids Clubs & Fitness',
      venuesWellnessLead: 'MSC Aurea Spa (1,160 m² on Deck 13 Foscolo), Coral Bay & Cayo Levantado pool areas, Top 15 Solarium, and family/fitness decks 14 & 16.',
      pauseMotion: 'Pause motion',
      playMotion: 'Play motion',
      heroEyebrow: 'OFFICIAL TECHNICAL SHEET · EDITION 05.2026 ENG',
      heroTitle: 'MSC POESIA',
      heroSubtitle: 'Poetry of maritime elegance — complete ship specifications, 15 cabin categories with floor plans, exclusive MSC Yacht Club, and interactive blueprints of all 13 guest decks.',
      heroCtaAnatomy: 'Explode Ship in 3D',
      heroCtaDecks: 'Explore Deck Plans',
      heroCtaCabins: 'Browse 15 Cabin Categories',
      heroCtaSpecs: 'Technical Sheet',

      anatomyEyebrow: 'INTERACTIVE 3D ANATOMY · 13 LEVELS & 4 ZONES',
      anatomyTitle: 'MSC Poesia Exploded Deck View',
      anatomyLead: 'Explore the vessel’s vertical architecture in interactive 3D: smoothly explode all 13 guest decks apart, separate the ship into 4 functional modules, orbit in 3D space, and slide any deck out for inspection.',
      anatomyAnimateExplode: 'Animate Disassembly',
      anatomyAnimateAssemble: 'Assemble Vessel',
      anatomyModeAssembled: 'Assembled (0%)',
      anatomyModeLevels: '13 Levels (100%)',
      anatomyModeZones: '4 Functional Zones',
      anatomySliderLabel: 'Vessel Disassembly Level',
      anatomyCamIso: '3D Isometric',
      anatomyCamSide: '3D Elevation',
      anatomyCamTop: 'Top Cutaway',
      anatomyCamSpin: 'Auto-Orbit',
      anatomyDragHint: 'Drag on stage to orbit in 3D · Click any deck plate to slide it out',
      anatomySelectedZone: 'Functional Zone',
      anatomyOpenBlueprint: 'Open Full Deck Blueprint',
      anatomyWaterline: 'WATERLINE · 293.80 m × 32.20 m',
      anatomyDeckPickerTitle: 'Slide Deck Out of 3D Stack',
      scrollCue: 'Scroll down to explore the vessel',
      kpiLength: 'Overall Length',
      kpiTonnage: 'Gross Tonnage',
      kpiGuests: 'Passengers',
      kpiCabins: 'Cabins (incl. 17 H)',
      kpiSpeed: 'Max Speed',
      kpiDecks: 'Decks (13 for guests)',

      specsEyebrow: 'PAGE 2 · TECHNICAL CHARACTERISTICS',
      specsTitle: 'Technical Characteristics of the Ship',
      specsLead: 'Complete vessel engineering data, passenger capacity, stabilization fins, pool facilities, and interactive profile of all 13 Italian-poet guest decks.',
      profileTitle: 'Interactive MSC Poesia Deck Profile',
      profileHint: 'Select any deck beside the profile to highlight its elevation on the ship silhouette and jump straight to its deck plan.',
      openDeckBtn: 'Open Deck Plan',
      specsTableCaption: 'Technical Characteristics of the Ship — MSC Poesia',
      colParam: 'Characteristic',
      colValue: 'Specification',

      servicesEyebrow: 'PAGE 3 · COMMON SERVICES & INCENTIVE',
      servicesTitle: 'Common Services, Conference Rooms & MSC for Me',
      servicesLead: 'Medical centre, 24-hour guest services, excursion and future cruise offices, conference venues with advanced AV systems, and complimentary MSC for Me hospitality technology.',
      variousServicesTitle: 'Various Services',
      confRoomsTitle: 'Conference Rooms',
      colName: 'Venue / Service',
      colUse: 'Use',
      colSeats: 'Seats',
      colSurface: 'Surface (m²)',
      colDeck: 'Deck',
      colStage: 'Stage (m²)',
      colDanceFloor: 'Dance floor (m²)',
      incentiveTitle: 'Incentive Facilities',
      incentiveText: 'The ship is equipped with advanced sound and light systems, video projection equipment and a computer operated plasma wall. A high-tech vision sharing system will allow vision from any given source on the ship to be shared throughout the ship, or to specific lounges or public areas. Wi-Fi Internet connection available in all public areas.',
      mscForMeSlogan: 'CONNECT. ENJOY. JUST BE.',
      mscForMeHeading: 'ON MSC POESIA THE TECHNOLOGY IS AT THE SERVICE OF THE ART OF HOSPITALITY.',
      mscForMeBody: 'With MSC for Me, Guests can stay in touch with their family and friends and get all the information, advice and inspiration they’ll need, whenever and wherever they need for free through their mobile app and interactive touchscreens. For using the mobile app, Guests just need to connect to the free onboard WIFI network to enjoy it all – an internet package is not required!',
      mscForMeNote: 'Please note: the MSC for Me app functionality may vary from ship to ship and across different markets.',
      mscForMePill1: 'Mobile App',
      mscForMePill2: 'Interactive Touchscreens',
      mscForMePill3: 'Free Onboard Wi-Fi',
      mscForMePill4: 'No Internet Package Needed',

      venuesEyebrow: 'PAGES 4–5 · DINING, BARS, SHOPS, SPA & SPORTS',
      venuesTitle: 'Restaurants, Bars, Shops, Entertainment, Spa & Pools',
      venuesLead: 'Complete onboard directory of every public space on MSC Poesia — with exact seat counts, surface area in m², deck locations, and instant filtering.',
      searchPlaceholder: 'Search restaurant, bar, shop, spa, entertainment or deck...',
      filterDeckAll: 'All decks',
      venuesCountLabel: 'Matching venues',
      totalSeatsLabel: 'Total seats (shown)',
      totalAreaLabel: 'Total surface (shown)',
      dutyFreeNote: '* Depending on the itineraries and subject to applicable legislation.',
      galleryEyebrow: 'PHOTOGRAPHY FROM THE TECHNICAL SHEET',
      galleryTitle: 'Explore Spaces Aboard MSC Poesia',
      galleryLead: 'Authentic onboard photography extracted directly from the official technical sheet — click any frame for full-screen inspection.',

      ycEyebrow: 'PAGES 7–8 · EXCLUSIVE SHIP-WITHIN-A-SHIP',
      ycTitle: 'MSC Yacht Club',
      ycLead: 'A private sanctuary crowning the forward upper decks of MSC Poesia: 69 suites with 24-hour butler service, panoramic Top Sail Lounge, exclusive restaurant, and private sundeck.',
      ycServicesCaption: 'MSC Yacht Club Exclusive Services',
      ycColExclusive: 'Exclusive services',
      ycIncludedTitle: 'Included Facilities (MSC Yacht Club)',
      ycRepNote: 'The images are representative only. Size, layout and furniture may vary (within the same cabin category).',

      cabinsEyebrow: 'PAGES 6, 8–11, 13 · ACCOMMODATIONS',
      cabinsTitle: '15 Cabin & Suite Categories',
      cabinsLead: 'Complete specification of every accommodation category aboard MSC Poesia — with interior photos, 2D floor plans, cabin and balcony m², deck ranges, and maximum occupancy.',
      cabinLegendTitle: 'Cabin Specification Legend',
      cabinSizeLabel: 'Cabin size (m²)',
      balconySizeLabel: 'Balcony size (m²)',
      deckLocationLabel: 'Deck location',
      accommodatingLabel: 'Accommodating up to',
      includedFacilitiesTitle: 'Included Facilities',
      viewFloorplanBtn: 'View 2D Plan',
      viewPhotoBtn: 'View Photo',
      inspectCabinBtn: 'Details & Blueprint',
      showOnDeckBtn: 'Locate on Deck Plan',
      allCategoriesTableTitle: 'Complete Matrix of All 15 Cabin Categories (Page 13)',
      colCategory: 'Category',
      colCode: 'Code',
      colTier: 'Class',
      colCabinSize: 'Cabin (m²)',
      colBalconySize: 'Balcony (m²)',
      colMaxGuests: 'Max Guests',
      importantNotesTitle: 'Important Accommodation Notes',
      legalDisclaimer: 'Ship configuration, data and descriptions may be subject to change depending on the season and on the destination and must be verified at the time of booking.',

      accEyebrow: 'PAGE 12 · ACCESSIBLE CRUISING',
      accTitle: 'Facilities for Guests with Disabilities or Reduced Mobility',
      accLead: '17 accessible cabins across all 4 accommodation tiers with wider doorways, spacious bathrooms, and full onboard accessibility specifications.',
      accAvailableIn: 'Available in:',
      accTableCaption: 'Facilities for Guests with Disabilities or Reduced Mobility (Page 12)',
      accFootnote1: '* Only for embarkation, disembarkation and emergencies.',
      accFootnote2: '** In the event of an emergency, dedicated personnel will help guests with disabilities or reduced mobility to board lifeboats.',
      accPhoto1Title: 'BALCONY CABIN FOR GUESTS WITH REDUCED MOBILITY',
      accPhoto1Deck: 'H · 82 cm door',
      accPhoto2Title: 'DEDICATED ONBOARD ASSISTANCE',
      accPhoto2Deck: '17 H Cabins',

      decksEyebrow: 'PAGES 13–16 · INTERACTIVE ARCHITECTURAL BLUEPRINTS',
      decksTitle: 'All 13 Guest Deck Plans (Deck 4 – Deck 16)',
      decksLead: 'Search any cabin number (e.g. 15003, 11001, 8037, 5011) or venue name, switch between all 13 guest decks from Boccaccio 4 to Sport 16, and zoom or pan high-resolution blueprints.',
      cabinFinderLabel: 'Cabin Number & Venue Finder',
      cabinFinderPlaceholder: 'Enter cabin number (e.g. 15003, 9112, 5063) or venue (e.g. Spa, Teatro)...',
      cabinFinderBtn: 'Locate',
      deckStackTitle: 'Select Deck',
      zoomIn: 'Zoom In',
      zoomOut: 'Zoom Out',
      zoomReset: 'Fit View',
      fullscreenPlan: 'Fullscreen',
      rotateView: 'Horizontal / Vertical',
      deckLegendTitle: 'Deck Plan Symbol Legend',
      deckSpacesTitle: 'Key Venues & Features on This Deck',
      deckCabinsRangeTitle: 'Cabin Number Range & Categories',
      deckAllStripTitle: 'Quick Overview of All 13 Guest Decks (Deck 4 – Deck 16)',
      bowLabel: 'BOW',
      sternLabel: 'STERN',

      footerTitle: 'MSC POESIA · Technical Sheet & Deck Plans',
      footerSub: 'All data, measurements, cabin categories, photography, and deck blueprints faithfully presented from the official MSC Cruises Technical Sheet (Edition 05.2026 ENG).',
      backToTop: 'Back to Bridge',
      modalClose: 'Close'
    }
  },

  // 4 Architectural Functional Zones for 3D Exploded Disassembly
  shipZones: [
    {
      id: 'yacht_sport',
      decks: [14, 15, 16],
      color: '#e5c687',
      bg: 'rgba(229, 198, 135, 0.16)',
      badge: 'IV',
      name: { pl: 'MSC Yacht Club, Solarium, Rodzina i Sport', en: 'MSC Yacht Club, Solarium, Family & Sport' },
      summary: {
        pl: 'Apartamenty Yacht Club (YC3 15003, YC1, YCL, YIN), Top 15 Solarium, kluby dziecięce, MSC Gym Technogym®, ścieżka Power Walking i Sport Center.',
        en: 'MSC Yacht Club suites (YC3 15003, YC1, YCL, YIN), Top 15 Solarium, kids clubs, MSC Gym Technogym®, Power Walking Track & Sport Center.'
      }
    },
    {
      id: 'lido_spa',
      decks: [13],
      color: '#3be6d1',
      bg: 'rgba(59, 230, 209, 0.16)',
      badge: 'III',
      name: { pl: 'Strefa Basenów, Bufetu i MSC Aurea Spa', en: 'Pools, Buffet & MSC Aurea Spa Deck' },
      summary: {
        pl: 'Top Sail Lounge, MSC Aurea Spa (1.160 m²), baseny Coral Bay i Cayo Levantado, 4 jacuzzi, Mojito & Piraña Bar, bufet Villa Pompeiana i Butcher’s Cut.',
        en: 'Top Sail Lounge, MSC Aurea Spa (1.160 m²), Coral Bay & Cayo Levantado pools, 4 whirlpools, Mojito & Piraña Bar, Villa Pompeiana Buffet & Butcher’s Cut.'
      }
    },
    {
      id: 'staterooms',
      decks: [8, 9, 10, 11, 12],
      color: '#34d399',
      bg: 'rgba(52, 211, 153, 0.16)',
      badge: 'II',
      name: { pl: '5 Pokładów Kabinowych (Tasso – Leopardi)', en: '5 Stateroom Decks (Tasso – Leopardi)' },
      summary: {
        pl: 'Główny blok mieszkalny: ponad 1.100 kabin balkonowych (BA, BL2, BL1, BR2, BR1, BP), z oknem (OR2, OO), wewnętrznych (IR2, IR1) oraz dziobowe apartamenty YCL.',
        en: 'Primary accommodation block: over 1.100 Balcony (BA, BL2, BL1, BR2, BR1, BP), Ocean View (OR2, OO), Interior (IR2, IR1) cabins & forward YCL suites.'
      }
    },
    {
      id: 'promenade_hull',
      decks: [4, 5, 6, 7],
      color: '#60a5fa',
      bg: 'rgba(96, 165, 250, 0.16)',
      badge: 'I',
      name: { pl: 'Promenady, Teatr, Restauracje i Kadłub', en: 'Promenades, Theatre, Dining & Hull' },
      summary: {
        pl: 'Teatro Carlo Felice (1.125 miejsc), Le Fontane & Il Palladio, Kaito Sushi, Casino Royal, Pigalle Lounge, Zebra Bar, butiki, Recepcja, Medical Center i Tender Access.',
        en: 'Teatro Carlo Felice (1.125 seats), Le Fontane & Il Palladio, Kaito Sushi, Casino Royal, Pigalle Lounge, Zebra Bar, boutiques, Reception, Medical Center & Tender Access.'
      }
    }
  ],

  // Page 2: All 13 Technical Characteristics
  technicalSpecs: [
    {
      id: 'year',
      param: { pl: 'Rok budowy', en: 'YEAR BUILT' },
      value: { pl: '2008', en: '2008' },
      numeric: 2008,
      unit: '',
      featured: false
    },
    {
      id: 'tonnage',
      param: { pl: 'Tonaż brutto (Gross Tonnage)', en: 'GROSS TONNAGE' },
      value: { pl: '92.627 GT', en: '92.627' },
      numeric: 92627,
      unit: 'GT',
      featured: true
    },
    {
      id: 'dimensions',
      param: { pl: 'Długość / Szerokość / Wysokość', en: 'LENGTH / BEAM / HEIGHT' },
      value: { pl: '293,80 m / 32,20 m / 59,64 m', en: '293,80 m / 32,20 m / 59,64 m' },
      numeric: 293.8,
      unit: 'm',
      featured: true
    },
    {
      id: 'decks',
      param: { pl: 'Liczba pokładów', en: 'DECKS' },
      value: { pl: '16, w tym 13 dla gości', en: '16, included 13 for guests' },
      numeric: 16,
      unit: '',
      featured: true
    },
    {
      id: 'lifts',
      param: { pl: 'Windy', en: 'LIFTS' },
      value: { pl: '13', en: '13' },
      numeric: 13,
      unit: '',
      featured: false
    },
    {
      id: 'voltage',
      param: { pl: 'Napięcie (w kabinie)', en: 'VOLTAGE (IN CABIN)' },
      value: { pl: '110/220 V', en: '110/220 volts' },
      numeric: 220,
      unit: 'V',
      featured: false
    },
    {
      id: 'speed',
      param: { pl: 'Prędkość maksymalna', en: 'MAXIMUM SPEED' },
      value: { pl: '23 węzły', en: '23 knots' },
      numeric: 23,
      unit: 'kn',
      featured: true
    },
    {
      id: 'stabilizers',
      param: { pl: 'Stabilizatory', en: 'STABILIZERS' },
      value: { pl: 'Stabilizowany 2 płetwami', en: 'Stabilized with 2 fins' },
      numeric: 2,
      unit: '',
      featured: false
    },
    {
      id: 'passengers',
      param: { pl: 'Liczba pasażerów', en: 'NUMBER OF PASSENGERS' },
      value: { pl: '3.223', en: '3.223' },
      numeric: 3223,
      unit: '',
      featured: true
    },
    {
      id: 'cabins',
      param: { pl: 'Liczba kabin', en: 'NUMBER OF CABINS' },
      value: { pl: '1.223, w tym 17 dla gości z niepełnosprawnością lub ograniczoną mobilnością', en: '1.223, included 17 for guests with disabilities or reduced mobility' },
      numeric: 1223,
      unit: '',
      featured: true
    },
    {
      id: 'crew',
      param: { pl: 'Liczba członków załogi', en: 'CREW MEMBERS' },
      value: { pl: 'Ok. 1.039', en: 'Approx. 1.039' },
      numeric: 1039,
      unit: '',
      featured: false
    },
    {
      id: 'pools',
      param: { pl: 'Baseny', en: 'POOLS' },
      value: { pl: '3, w tym 1 dla dzieci', en: '3, included 1 for children' },
      numeric: 3,
      unit: '',
      featured: false
    },
    {
      id: 'whirlpools',
      param: { pl: 'Wanny z hydromasażem (Whirlpools)', en: 'WHIRLPOOLS' },
      value: { pl: '9 wanien z hydromasażem, w tym 2 dla MSC Yacht Club', en: '9 whirlpool baths included 2 for MSC Yacht Club' },
      numeric: 9,
      unit: '',
      featured: false
    }
  ],

  // Page 3: Common Services
  variousServices: [
    {
      name: 'MSC EXCURSIONS',
      use: { pl: 'Biuro wycieczek fakultatywnych', en: 'Excursions office' },
      seats: 5,
      surface: 73,
      deck: '6 Dante'
    },
    {
      name: 'MSC FUTURE CRUISE',
      use: { pl: 'Biuro konsultanta przyszłych rejsów', en: 'Cruise consultant office' },
      seats: null,
      surface: null,
      deck: '7 Manzoni'
    },
    {
      name: 'MEDICAL CENTER',
      use: { pl: 'Centrum medyczne', en: 'Medical centre' },
      seats: 9,
      surface: 230,
      deck: '5 Petrarca'
    },
    {
      name: 'RECEPTION - GUEST SERVICE',
      use: { pl: 'Recepcja, obsługa gości', en: 'Reception, guest service' },
      seats: 64,
      surface: 250,
      deck: '5 Petrarca'
    }
  ],

  conferenceRooms: [
    {
      name: 'PIGALLE LOUNGE',
      stage: 45,
      danceFloor: 120,
      seats: 348,
      surface: 850,
      deck: { pl: '6 Manzoni (plan: 7 Manzoni)', en: '6 Manzoni (deck plan: 7 Manzoni)' }
    },
    {
      name: 'POESIA MEETING CENTER',
      stage: null,
      danceFloor: null,
      seats: 24,
      surface: 35,
      deck: { pl: '6 Dante', en: '6 Dante' }
    },
    {
      name: 'TEATRO CARLO FELICE',
      stage: 120,
      danceFloor: null,
      seats: 1125,
      surface: 1249,
      deck: { pl: '6 Dante / 7 Manzoni', en: '6 Dante / 7 Manzoni' }
    },
    {
      name: 'THE ZEBRA BAR',
      stage: 30,
      danceFloor: 78,
      seats: 325,
      surface: 880,
      deck: { pl: '6 Dante', en: '6 Dante' }
    }
  ],

  // Pages 4 & 5: Complete Public Venues Directory (All 9 tables / 48 rows)
  venueCategories: [
    { id: 'all', label: { pl: 'Wszystkie', en: 'All' } },
    { id: 'restaurants', label: { pl: 'Restauracje', en: 'Restaurants' } },
    { id: 'bars', label: { pl: 'Bary / Salony', en: 'Bars / Lounges' } },
    { id: 'outdoor_bars', label: { pl: 'Bary Zewnętrzne', en: 'Outdoor Bars' } },
    { id: 'shops', label: { pl: 'Sklepy', en: 'Shops' } },
    { id: 'entertainment', label: { pl: 'Rozrywka', en: 'Entertainment' } },
    { id: 'family', label: { pl: 'Rodzina i Dzieci', en: 'Family Entertainment' } },
    { id: 'spa', label: { pl: 'MSC Aurea Spa', en: 'MSC Aurea Spa' } },
    { id: 'sport', label: { pl: 'Sport i Fitness', en: 'Sport & Fitness' } },
    { id: 'pools', label: { pl: 'Baseny i Tarasy', en: 'Pools & Sundecks' } }
  ],

  venues: [
    // RESTAURANTS (5)
    { cat: 'restaurants', name: "BUTCHER'S CUT", use: { pl: 'Specjalistyczna restauracja steakhouse w stylu amerykańskim', en: 'American style steakhouse speciality restaurant' }, seats: 48, surface: null, deck: '13 Foscolo', deckNum: 13 },
    { cat: 'restaurants', name: 'IL PALLADIO', use: { pl: 'Górna restauracja główna', en: 'Upper main restaurant' }, seats: 730, surface: 1120, deck: '6 Dante', deckNum: 6 },
    { cat: 'restaurants', name: 'KAITO SUSHI BAR', use: { pl: 'Sushi bar', en: 'Sushi bar' }, seats: 30, surface: 85, deck: '7 Manzoni', deckNum: 7 },
    { cat: 'restaurants', name: 'LE FONTANE', use: { pl: 'Dolna restauracja główna', en: 'Lower main restaurant' }, seats: 771, surface: 1120, deck: '5 Petrarca', deckNum: 5 },
    { cat: 'restaurants', name: "VILLA POMPEIANA & L'OBELISCO", use: { pl: 'Bufet samoobsługowy, pizzeria', en: 'Self-service buffet, pizzeria' }, seats: 737, surface: 1977, deck: '13 Foscolo', deckNum: 13 },

    // BARS / LOUNGES (8)
    { cat: 'bars', name: 'BAR DEI POETI', use: { pl: 'Bar miksologiczny, muzyka, parkiet taneczny', en: 'Mixology Bar, music, dance floor' }, seats: 137, surface: 500, deck: '6 Dante', deckNum: 6 },
    { cat: 'bars', name: 'BAR SMERALDO', use: { pl: 'Bar aperitifowy (pre-dinner bar)', en: 'Pre-dinner bar' }, seats: 43, surface: 190, deck: '6 Dante', deckNum: 6 },
    { cat: 'bars', name: 'CASINO ROYAL - BAR', use: { pl: 'Bar w kasynie', en: 'Casino Bar' }, seats: null, surface: null, deck: '7 Manzoni', deckNum: 7 },
    { cat: 'bars', name: 'GIADA BAR', use: { pl: 'Bar aperitifowy (pre-dinner bar)', en: 'Pre-dinner bar' }, seats: 41, surface: 190, deck: '6 Dante', deckNum: 6 },
    { cat: 'bars', name: "IL GRAPPOLO D'ORO", use: { pl: 'Winiarnia (Wine bar)', en: 'Wine bar' }, seats: 120, surface: 300, deck: '7 Manzoni', deckNum: 7 },
    { cat: 'bars', name: 'LE RENDEZ-VOUS BAR', use: { pl: 'Bar przy recepcji, kawiarnia', en: 'Reception bar, Coffee bar' }, seats: 106, surface: 400, deck: '5 Petrarca', deckNum: 5 },
    { cat: 'bars', name: 'PIGALLE LOUNGE', use: { pl: 'Bar, pokazy, muzyka, parkiet taneczny', en: 'Bar, shows, music, dance floor' }, seats: 348, surface: 850, deck: '7 Manzoni', deckNum: 7 },
    { cat: 'bars', name: 'THE ZEBRA BAR', use: { pl: 'Bar, muzyka, parkiet taneczny', en: 'Bar, music, dance floor' }, seats: 325, surface: 880, deck: '6 Dante', deckNum: 6 },

    // OUTDOOR BARS (2)
    { cat: 'outdoor_bars', name: 'MOJITO BAR', use: { pl: 'Bar przy basenie', en: 'Pool bar' }, seats: 249, surface: null, deck: '13 Foscolo', deckNum: 13 },
    { cat: 'outdoor_bars', name: 'PIRAÑA BAR', use: { pl: 'Bar, lodziarnia', en: 'Bar, ice cream bar' }, seats: 108, surface: null, deck: '13 Foscolo', deckNum: 13 },

    // SHOPS (9)
    { cat: 'shops', name: 'ACCESSORIES SHOP', use: { pl: 'Torebki, paski i galanteria skórzana', en: 'Bags, belts and leather goods' }, seats: null, surface: 35, deck: '6 Dante', deckNum: 6 },
    { cat: 'shops', name: "L'ANGOLO DEI POETI", use: { pl: 'Okulary przeciwsłoneczne, zegarki i biżuteria modowa', en: 'Sunglasses, watches and fashion jewellery' }, seats: null, surface: 35, deck: '6 Dante', deckNum: 6 },
    { cat: 'shops', name: 'LE PARFUM', use: { pl: 'Perfumy i kosmetyki', en: 'Perfumes and cosmetics' }, seats: null, surface: 70, deck: '6 Dante', deckNum: 6 },
    { cat: 'shops', name: 'LO SMERALDO', use: { pl: 'Biżuteria i luksusowe akcesoria', en: 'Jewellery and deluxe accessories' }, seats: null, surface: 60, deck: '6 Dante', deckNum: 6 },
    { cat: 'shops', name: 'MSC LOGO SHOP', use: { pl: 'Artykuły z logo MSC i zabawki', en: 'MSC Logo items and toys' }, seats: null, surface: 60, deck: '6 Dante', deckNum: 6 },
    { cat: 'shops', name: 'THE HUB PHOTO & DIGIT@L', use: { pl: 'Fotograf i galeria zdjęć', en: 'Photographer and photo gallery' }, seats: null, surface: null, deck: '7 Manzoni', deckNum: 7 },
    { cat: 'shops', name: 'PLACE VENDOME', use: { pl: 'Butik odzieżowy (moda damska, męska i dziecięca)', en: 'Fashion boutique (men, women and kids)' }, seats: null, surface: 120, deck: '6 Dante', deckNum: 6 },
    { cat: 'shops', name: 'THE MINI MALL (DUTY FREE*)', use: { pl: 'Wyroby tytoniowe, alkohole i przekąski', en: 'Tobaccos, liquors and snacks' }, seats: null, surface: 60, deck: '6 Dante', deckNum: 6 },
    { cat: 'shops', name: 'TIMELESS STUDIO PHOTOGRAPHY', use: { pl: 'Prywatne studio fotograficzne oferujące indywidualne konsultacje i sesje zdjęciowe', en: 'Private photo studio offering dedicated consultations and photo sessions' }, seats: null, surface: 40, deck: '7 Manzoni', deckNum: 7 },

    // ENTERTAINMENT (7)
    { cat: 'entertainment', name: 'BAR DEI POETI', use: { pl: 'Bar miksologiczny, muzyka, parkiet taneczny', en: 'Mixology Bar, music, dance floor' }, seats: 137, surface: 500, deck: '6 Dante', deckNum: 6 },
    { cat: 'entertainment', name: 'CASINO ROYAL', use: { pl: 'Kasyno, bar', en: 'Casino, bar' }, seats: 176, surface: 630, deck: '7 Manzoni', deckNum: 7 },
    { cat: 'entertainment', name: 'PIGALLE LOUNGE', use: { pl: 'Bar, pokazy, muzyka, parkiet taneczny', en: 'Bar, shows, music, dance floor' }, seats: 348, surface: 850, deck: '7 Manzoni', deckNum: 7 },
    { cat: 'entertainment', name: 'POKER ROOM', use: { pl: 'Sala gier, Texas Hold’em', en: 'Game room, Texas Hold’em' }, seats: 8, surface: 50, deck: '6 Dante', deckNum: 6 },
    { cat: 'entertainment', name: 'TEATRO CARLO FELICE', use: { pl: 'Teatr, spektakle, konferencje', en: 'Theatre, shows, conferences' }, seats: 1125, surface: 1249, deck: '6 Dante / 7 Manzoni', deckNum: 6 },
    { cat: 'entertainment', name: 'THE ZEBRA BAR', use: { pl: 'Bar, muzyka, parkiet taneczny', en: 'Bar, music, dance floor' }, seats: 325, surface: 880, deck: '6 Dante', deckNum: 6 },
    { cat: 'entertainment', name: 'VIA DELLE ARTI', use: { pl: 'Galeria sztuki', en: 'Art gallery' }, seats: 12, surface: 200, deck: '7 Manzoni', deckNum: 7 },

    // FAMILY ENTERTAINMENT (5)
    { cat: 'family', name: 'BABY CLUB', use: { pl: 'Kryta sala zabaw dla najmłodszych (poniżej 3 lat)', en: 'Children indoor playroom (under 3 years)' }, seats: null, surface: 68, deck: '14 Pascoli', deckNum: 14 },
    { cat: 'family', name: 'CHILDREN OUTDOOR POOL & GAMES', use: { pl: 'Zewnętrzna strefa zabaw z mini-basenem', en: 'Outdoor games area with mini-pool' }, seats: null, surface: 130, deck: '14 Pascoli', deckNum: 14 },
    { cat: 'family', name: 'MINI & JUNIORS CLUB', use: { pl: 'Strefa dla dzieci (3–11 lat)', en: 'Children area (3-11 years)' }, seats: null, surface: null, deck: '14 Pascoli', deckNum: 14 },
    { cat: 'family', name: 'TEENS & YOUNG CLUB', use: { pl: 'Strefa dla młodzieży (12–17 lat)', en: "Teen's area (12-17 years)" }, seats: null, surface: null, deck: '14 Pascoli', deckNum: 14 },
    { cat: 'family', name: 'VIRTUAL GAMES', use: { pl: 'Salon gier wideo', en: 'Video games room' }, seats: 20, surface: 65, deck: '14 Pascoli', deckNum: 14 },

    // MSC AUREA SPA (7 zones sharing total 1.160 m² on Deck 13 Foscolo)
    { cat: 'spa', name: 'EMOTIONAL SHOWER', use: { pl: 'Wielozmysłowe prysznice łączące wodę i światło', en: 'Multisensory showers combining water, light' }, seats: null, surface: null, surfaceGroup: '1.160 (całe SPA)', deck: '13 Foscolo', deckNum: 13 },
    { cat: 'spa', name: 'HAIR SALON', use: { pl: 'Strzyżenie, koloryzacja, stylizacja i inne zabiegi personalizowane', en: 'Cut, colour, style and other treatments for a personalized look' }, seats: null, surface: null, surfaceGroup: '1.160 (całe SPA)', deck: '13 Foscolo', deckNum: 13 },
    { cat: 'spa', name: 'MASSAGES & TREATMENTS', use: { pl: 'Masaże, zabiegi na ciało, zabiegi na twarz (łączna pow. MSC Aurea Spa: 1.160 m²)', en: 'Massages, Body treatments, Facial treatments (MSC Aurea Spa total: 1.160 m²)' }, seats: null, surface: 1160, deck: '13 Foscolo', deckNum: 13 },
    { cat: 'spa', name: 'NAIL SALON', use: { pl: 'Kompleksowy, godzinny zabieg upiększający dłonie i stopy', en: 'Complete, hour-long treatment that beautifies your hands and feet' }, seats: null, surface: null, surfaceGroup: '1.160 (całe SPA)', deck: '13 Foscolo', deckNum: 13 },
    { cat: 'spa', name: 'RECEPTION (MSC AUREA SPA)', use: { pl: 'Recepcja SPA i strefa powitalna', en: 'Reception desk and welcome area' }, seats: null, surface: null, surfaceGroup: '1.160 (całe SPA)', deck: '13 Foscolo', deckNum: 13 },
    { cat: 'spa', name: 'THERMAL AREA', use: { pl: 'Sauna, łaźnia parowa, whirlpool, strefa relaksu, grota solna', en: 'Sauna, Steam Room, Whirlpool, Relax Room, Salt Room' }, seats: null, surface: null, surfaceGroup: '1.160 (całe SPA)', deck: '13 Foscolo', deckNum: 13 },
    { cat: 'spa', name: 'VERTICAL KNEIPP', use: { pl: 'Hydroterapia o zmiennej temperaturze pobudzająca krążenie', en: 'Alternating temperature hydrotherapy for circulation' }, seats: null, surface: null, surfaceGroup: '1.160 (całe SPA)', deck: '13 Foscolo', deckNum: 13 },

    // SPORT & FITNESS (2)
    { cat: 'sport', name: 'MSC GYM POWERED BY TECHNOGYM®', use: { pl: 'Najnowocześniejszy sprzęt cardio, wolne ciężary, maszyny siłowe i wiele więcej', en: 'State of the art cardio equipment, free weights, weight machines and much more' }, seats: null, surface: 507.5, deck: '14 Pascoli', deckNum: 14 },
    { cat: 'sport', name: 'SPORT CENTER', use: { pl: 'Koszykówka, kort tenisowy, siatkówka', en: 'Basketball, tennis court, volleyball' }, seats: null, surface: 474, deck: '16 Sport', deckNum: 16 },

    // POOLS & SUNDECKS (3)
    { cat: 'pools', name: 'CAYO LEVANTADO', use: { pl: 'Strefa basenowa', en: 'Pool area' }, seats: null, surface: 1300, deck: '13 Foscolo', deckNum: 13 },
    { cat: 'pools', name: 'CORAL BAY', use: { pl: 'Strefa basenowa', en: 'Pool area' }, seats: null, surface: 1600, deck: '13 Foscolo', deckNum: 13 },
    { cat: 'pools', name: 'TOP 15 EXCLUSIVE SOLARIUM', use: { pl: 'Ekskluzywne solarium wyłącznie dla gości Aurea', en: 'Exclusive solarium for Aurea guests only' }, seats: 90, surface: 587, deck: '15 Alfieri', deckNum: 15 }
  ],

  // Authentic Photography Extracted from PDF Pages 2-16
  galleryPhotos: [
    { src: 'assets/photos/teatro-carlo-felice.jpg', title: 'TEATRO CARLO FELICE', deck: '6 Dante / 7 Manzoni', page: 3 },
    { src: 'assets/photos/pigalle-lounge.jpg', title: 'PIGALLE LOUNGE', deck: '7 Manzoni', page: 2 },
    { src: 'assets/photos/zebra-bar.jpg', title: 'THE ZEBRA BAR', deck: '6 Dante', page: 2 },
    { src: 'assets/photos/le-fontane.jpg', title: 'LE FONTANE', deck: '5 Petrarca', page: 4 },
    { src: 'assets/photos/il-palladio.jpg', title: 'IL PALLADIO', deck: '6 Dante', page: 3 },
    { src: 'assets/photos/kaito-sushi-bar.jpg', title: 'KAITO SUSHI BAR', deck: '7 Manzoni', page: 4 },
    { src: 'assets/photos/bar-dei-poeti.jpg', title: 'BAR DEI POETI', deck: '6 Dante', page: 13 },
    { src: 'assets/photos/bar-smeraldo.jpg', title: 'BAR SMERALDO', deck: '6 Dante', page: 14 },
    { src: 'assets/photos/casino-royal.jpg', title: 'CASINO ROYAL', deck: '7 Manzoni', page: 14 },
    { src: 'assets/photos/angolo-dei-poeti.jpg', title: "L'ANGOLO DEI POETI", deck: '6 Dante', page: 4 },
    { src: 'assets/photos/future-cruise.jpg', title: 'MSC FUTURE CRUISE', deck: '7 Manzoni', page: 3 },
    { src: 'assets/photos/coral-bay.jpg', title: 'CORAL BAY', deck: '13 Foscolo', page: 15 },
    { src: 'assets/photos/cayo-levantado.jpg', title: 'CAYO LEVANTADO', deck: '13 Foscolo', page: 5 },
    { src: 'assets/photos/mojito-bar.jpg', title: 'MOJITO BAR', deck: '13 Foscolo', page: 15 },
    { src: 'assets/photos/msc-aurea-spa.jpg', title: 'MSC AUREA SPA', deck: '13 Foscolo', page: 5 },
    { src: 'assets/photos/msc-gym.jpg', title: 'MSC GYM POWERED BY TECHNOGYM®', deck: '14 Pascoli', page: 2 },
    { src: 'assets/photos/mini-juniors-club.jpg', title: 'MINI & JUNIORS CLUB', deck: '14 Pascoli', page: 5 },
    { src: 'assets/photos/children-pool.jpg', title: 'CHILDREN OUTDOOR POOL & GAMES', deck: '14 Pascoli', page: 16 },
    { src: 'assets/photos/yc-top-sail-lounge.jpg', title: 'MSC YACHT CLUB - TOP SAIL LOUNGE', deck: '13 Foscolo', page: 7 },
    { src: 'assets/photos/yc-restaurant.jpg', title: 'MSC YACHT CLUB - RESTAURANT', deck: '7 Manzoni', page: 7 }
  ],

  // Page 7: MSC Yacht Club Exclusive Services
  yachtClubServices: [
    {
      name: 'MSC YACHT CLUB - CONCIERGE',
      use: { pl: 'Recepcja z całodobową obsługą concierge', en: 'Reception with 24-hour concierge service' },
      seats: null,
      surface: { pl: '—', en: '—' },
      deck: '13 Foscolo'
    },
    {
      name: 'MSC YACHT CLUB - RESTAURANT',
      use: { pl: 'Ekskluzywna restauracja', en: 'Exclusive restaurant' },
      seats: 92,
      surface: { pl: '166', en: '166' },
      deck: '7 Manzoni'
    },
    {
      name: '69 SUITES WITH BUTLER SERVICE',
      use: { pl: 'Całodobowa obsługa kamerdynera (24-hour butler service)', en: '24-hour butler service' },
      seats: null,
      surface: { pl: 'od 20 do 47', en: 'from 20 to 47' },
      deck: "11 D'Annunzio, 12 Leopardi, 14 Pascoli, 15 Alfieri"
    },
    {
      name: 'MSC YACHT CLUB - BAR & GRILL',
      use: { pl: 'Bar', en: 'Bar' },
      seats: null,
      surface: { pl: '—', en: '—' },
      deck: '16 Sport'
    },
    {
      name: 'MSC YACHT CLUB - SUNDECK',
      use: { pl: 'Wanny z hydromasażem i solarium', en: 'Whirlpools and solarium' },
      seats: null,
      surface: { pl: '—', en: '—' },
      deck: '15 Alfieri, 16 Sport'
    },
    {
      name: 'MSC YACHT CLUB - TOP SAIL LOUNGE',
      use: { pl: 'Panoramiczny salon dziobowy', en: 'Panoramic forward lounge' },
      seats: 77,
      surface: { pl: '350', en: '350' },
      deck: '13 Foscolo'
    }
  ],

  // Pages 8–11: Included Facilities by Cabin Tier
  cabinTiers: {
    yacht_club: {
      id: 'yacht_club',
      name: { pl: 'MSC Yacht Club', en: 'MSC YACHT CLUB' },
      color: '#766D62',
      facilities: {
        pl: [
          'Luksusowe apartamenty z wnętrzami klasy premium',
          'Przestronna garderoba',
          'Wygodne łóżko podwójne lub dwa pojedyncze (na życzenie)',
          'Marmurowa łazienka z dużym prysznicem i/lub wanną oraz ekologicznymi kosmetykami „Med”',
          'Ekskluzywne, indywidualnie haftowane ręczniki i pościel ze 100% bawełny',
          'Miękkie kapcie i szlafroki ze 100% bawełny do użytku na pokładzie',
          'Interaktywny telewizor, telefon, sejf, minibar i klimatyzacja',
          'Połączenie Wi-Fi w cenie'
        ],
        en: [
          'Luxury Suites with premium interiors',
          'Spacious wardrobe',
          'Comfortable double bed or single beds (on request)',
          'Marble Bathroom with large shower and/or bathtub and “Med” organic amenities',
          'Premium bespoke embroidered towels & bed linens 100% cotton',
          'Plush slippers and 100% cotton bathrobes for onboard use',
          'Interactive TV, telephone, safe, minibar and air conditioning',
          'Wifi connection included'
        ]
      },
      footnote: null
    },
    balcony: {
      id: 'balcony',
      name: { pl: 'Kabiny z Balkonem', en: 'BALCONY' },
      color: '#388267',
      facilities: {
        pl: [
          'Część wypoczynkowa z sofą',
          'Wygodne łóżko podwójne lub dwa pojedyncze (na życzenie)',
          'Łazienka z prysznicem, toaletka z suszarką do włosów',
          'Interaktywny telewizor, telefon, sejf, minibar i klimatyzacja',
          'Połączenie Wi-Fi dostępne (za opłatą)'
        ],
        en: [
          'Sitting area with sofa',
          'Comfortable double or single beds (on request)',
          'Bathroom with shower, vanity area with hairdryer',
          'Interactive TV, telephone, safe, minibar and air conditioning',
          'Wifi connection available (for a fee)'
        ]
      },
      footnote: null
    },
    ocean_view: {
      id: 'ocean_view',
      name: { pl: 'Kabiny z Oknem', en: 'OCEAN VIEW' },
      color: '#124899',
      facilities: {
        pl: [
          'Okno z widokiem na morze',
          'Fotel wypoczynkowy',
          'Wygodne łóżko podwójne lub dwa pojedyncze (na życzenie)*',
          'Łazienka z prysznicem, toaletka z suszarką do włosów',
          'Interaktywny telewizor, telefon, sejf, minibar i klimatyzacja',
          'Połączenie Wi-Fi dostępne (za opłatą)'
        ],
        en: [
          'Window with sea view',
          'Relaxing armchair',
          'Comfortable double or single beds (on request)*',
          'Bathroom with shower, vanity area with hairdryer',
          'Interactive TV, telephone, safe, minibar and air conditioning',
          'Wifi connection available (for a fee)'
        ]
      },
      footnote: {
        pl: '* Kabina dla gości z niepełnosprawnością lub ograniczoną mobilnością posiada wyłącznie łóżka pojedyncze.',
        en: '*Cabin for guests with disabilities or reduced mobility has only single beds.'
      }
    },
    interior: {
      id: 'interior',
      name: { pl: 'Kabiny Wewnętrzne', en: 'INTERIOR' },
      color: '#E06B92',
      facilities: {
        pl: [
          'Wygodne łóżko podwójne lub dwa pojedyncze (na życzenie)*',
          'Łazienka z prysznicem, toaletka z suszarką do włosów',
          'Interaktywny telewizor, telefon, sejf, minibar i klimatyzacja',
          'Połączenie Wi-Fi dostępne (za opłatą)'
        ],
        en: [
          'Comfortable double or single beds (on request)*',
          'Bathroom with shower, vanity area with hairdryer',
          'Interactive TV, telephone, safe, minibar and air conditioning',
          'Wifi connection available (for a fee)'
        ]
      },
      footnote: {
        pl: '* Kabina dla gości z niepełnosprawnością lub ograniczoną mobilnością posiada wyłącznie łóżka pojedyncze.',
        en: '*Cabin for guests with disabilities or reduced mobility has only single beds.'
      }
    }
  },

  // Pages 8–11 & 13: All 15 Cabin Categories (exact PDF colors, metrics, photos & floorplans)
  cabins: [
    // MSC YACHT CLUB (4)
    {
      code: 'YC3',
      tier: 'yacht_club',
      color: '#5B5349',
      name: { pl: 'MSC Yacht Club Royal Suite z wanną z hydromasażem', en: 'MSC YACHT CLUB ROYAL SUITE WITH WHIRLPOOL BATH' },
      cabinSize: '≈47',
      balconySize: '78',
      decks: '15',
      primaryDeck: 15,
      maxGuests: '5 (do 6 wg str. 13)',
      maxGuestsEn: '5 (up to 6 per p. 13)',
      photo: 'assets/cabins/yc3-photo.jpg',
      plan: 'assets/cabins/yc3-plan.png',
      highlights: {
        pl: [
          'Główna sypialnia z łóżkiem queen size z możliwością zamiany na 2 łóżka pojedyncze (na życzenie)',
          'Oddzielna sypialnia z dwoma łóżkami pojedynczymi z możliwością zamiany na łóżko queen size (na życzenie) oraz garderobą',
          'Oddzielny salon z rozkładaną sofą i stołem jadalnym',
          'Przestronny, panoramiczny prywatny taras z wanną z hydromasażem, prysznicem zewnętrznym, stołem jadalnym z krzesłami oraz leżakami'
        ],
        en: [
          'Master bedroom with a queen size bed which can be converted into 2 single beds (on request)',
          'Separate bedroom with two single beds which can be converted in a queen size bed (upon request) and wardrobe',
          'Separate living room with a sofa bed and a dining table',
          'Spacious panoramic private terrace with a whirlpool bath, outside shower, dining table and chairs, sunbeds'
        ]
      }
    },
    {
      code: 'YCL',
      tier: 'yacht_club',
      color: '#857D73',
      name: { pl: 'MSC Yacht Club Two-Room Grand Suite', en: 'MSC YACHT CLUB TWO-ROOM GRAND SUITE' },
      cabinSize: '≈28',
      balconySize: '≈9',
      decks: '11-15',
      primaryDeck: 14,
      maxGuests: '4',
      maxGuestsEn: '4',
      photo: 'assets/cabins/ycl-photo.jpg',
      plan: 'assets/cabins/ycl-plan.png',
      highlights: {
        pl: [
          'Główna sypialnia z łóżkiem queen size z możliwością zamiany na 2 łóżka pojedyncze (na życzenie)',
          'Oddzielny salon z rozkładaną sofą przekształcaną w podwójne łóżko',
          'Przestronny balkon wyposażony w krzesła i stoliki zewnętrzne'
        ],
        en: [
          'Master bedroom with a queen size bed which can be converted into 2 single beds (on request)',
          'Separate living room with a sofa bed which converts into a double bed',
          'Spacious balcony equipped with outdoor chairs and tables'
        ]
      }
    },
    {
      code: 'YC1',
      tier: 'yacht_club',
      color: '#ABA399',
      name: { pl: 'MSC Yacht Club Deluxe Suite', en: 'MSC YACHT CLUB DELUXE SUITE' },
      cabinSize: '≈24-30',
      balconySize: '≈4-6',
      decks: '15',
      primaryDeck: 15,
      maxGuests: '4',
      maxGuestsEn: '4',
      photo: 'assets/cabins/yc1-photo.jpg',
      plan: 'assets/cabins/yc1-plan.png',
      highlights: {
        pl: [
          'Łóżko queen size z możliwością zamiany na 2 łóżka pojedyncze (na życzenie)',
          'Balkon wyposażony w krzesła i stolik zewnętrzny'
        ],
        en: [
          'Queen size bed which can be converted into 2 single beds (on request)',
          'Balcony equipped with outdoor chairs and a table'
        ]
      }
    },
    {
      code: 'YIN',
      tier: 'yacht_club',
      color: '#CBC5BD',
      name: { pl: 'MSC Yacht Club Interior Suite', en: 'MSC YACHT CLUB INTERIOR SUITE' },
      cabinSize: '≈20',
      balconySize: null,
      decks: '14',
      primaryDeck: 14,
      maxGuests: '2',
      maxGuestsEn: '2',
      photo: 'assets/cabins/yin-photo.jpg',
      plan: 'assets/cabins/yin-plan.png',
      highlights: {
        pl: [
          'Łóżko queen size z możliwością zamiany na 2 łóżka pojedyncze (na życzenie)'
        ],
        en: [
          'Queen size bed which can be converted into 2 single beds (on request)'
        ]
      }
    },

    // BALCONY (6)
    {
      code: 'BA',
      tier: 'balcony',
      color: '#064E40',
      name: { pl: 'Deluxe Balcony Aurea', en: 'DELUXE BALCONY AUREA' },
      cabinSize: '≈18',
      balconySize: '≈5',
      decks: '9-11',
      primaryDeck: 10,
      maxGuests: '4',
      maxGuestsEn: '4',
      photo: 'assets/cabins/ba-photo.jpg',
      plan: 'assets/cabins/ba-plan.png',
      highlights: null
    },
    {
      code: 'BL2',
      tier: 'balcony',
      color: '#206B54',
      name: { pl: 'Premium Balcony (pokłady 10–12)', en: 'PREMIUM BALCONY' },
      cabinSize: '≈18',
      balconySize: '≈5',
      decks: '10-12',
      primaryDeck: 11,
      maxGuests: '4',
      maxGuestsEn: '4',
      photo: 'assets/cabins/bl2-photo.jpg',
      plan: 'assets/cabins/bl2-plan.png',
      highlights: null
    },
    {
      code: 'BL1',
      tier: 'balcony',
      color: '#347E64',
      name: { pl: 'Premium Balcony (pokłady 8–9)', en: 'PREMIUM BALCONY' },
      cabinSize: '≈18',
      balconySize: '≈5',
      decks: '8-9',
      primaryDeck: 9,
      maxGuests: '4',
      maxGuestsEn: '4',
      photo: 'assets/cabins/bl1-photo.jpg',
      plan: 'assets/cabins/bl1-plan.png',
      highlights: null
    },
    {
      code: 'BR2',
      tier: 'balcony',
      color: '#4F987D',
      name: { pl: 'Deluxe Balcony (pokłady 10–12)', en: 'DELUXE BALCONY' },
      cabinSize: '≈15',
      balconySize: '≈5',
      decks: '10-12',
      primaryDeck: 12,
      maxGuests: '2',
      maxGuestsEn: '2',
      photo: 'assets/cabins/br2-photo.jpg',
      plan: 'assets/cabins/br2-plan.png',
      highlights: null
    },
    {
      code: 'BR1',
      tier: 'balcony',
      color: '#70B198',
      name: { pl: 'Deluxe Balcony (pokłady 8–9)', en: 'DELUXE BALCONY' },
      cabinSize: '≈15',
      balconySize: '≈5',
      decks: '8-9',
      primaryDeck: 8,
      maxGuests: '2',
      maxGuestsEn: '2',
      photo: 'assets/cabins/br1-photo.jpg',
      plan: 'assets/cabins/br1-plan.png',
      highlights: null
    },
    {
      code: 'BP',
      tier: 'balcony',
      color: '#9EC9B8',
      name: { pl: 'Deluxe Balcony z częściowo ograniczonym widokiem', en: 'DELUXE BALCONY WITH PARTIAL VIEW' },
      cabinSize: '≈18',
      balconySize: '≈5',
      decks: '12',
      primaryDeck: 12,
      maxGuests: '4',
      maxGuestsEn: '4',
      photo: 'assets/cabins/bp-photo.jpg',
      plan: 'assets/cabins/bp-plan.png',
      highlights: null
    },

    // OCEAN VIEW (3)
    {
      code: 'OR2',
      tier: 'ocean_view',
      color: '#2A72B5',
      name: { pl: 'Deluxe Ocean View (pokład 8)', en: 'DELUXE OCEAN VIEW' },
      cabinSize: '≈16',
      balconySize: null,
      decks: '8',
      primaryDeck: 8,
      maxGuests: '4',
      maxGuestsEn: '4',
      photo: 'assets/cabins/or2-photo.jpg',
      plan: 'assets/cabins/or2-plan.png',
      highlights: null
    },
    {
      code: 'OR1',
      tier: 'ocean_view',
      color: '#5A9BD4',
      name: { pl: 'Deluxe Ocean View (pokład 5)', en: 'DELUXE OCEAN VIEW' },
      cabinSize: '≈16',
      balconySize: null,
      decks: '5',
      primaryDeck: 5,
      maxGuests: '4',
      maxGuestsEn: '4',
      photo: 'assets/cabins/or1-photo.jpg',
      plan: 'assets/cabins/or1-plan.png',
      highlights: null
    },
    {
      code: 'OO',
      tier: 'ocean_view',
      color: '#88BEE8',
      name: { pl: 'Deluxe Ocean View z ograniczonym widokiem', en: 'DELUXE OCEAN VIEW WITH OBSTRUCTED VIEW' },
      cabinSize: '≈16',
      balconySize: null,
      decks: '8',
      primaryDeck: 8,
      maxGuests: '4',
      maxGuestsEn: '4',
      photo: 'assets/cabins/oo-photo.jpg',
      plan: 'assets/cabins/oo-plan.png',
      highlights: null
    },

    // INTERIOR (2)
    {
      code: 'IR2',
      tier: 'interior',
      color: '#E284A7',
      name: { pl: 'Deluxe Interior (pokłady 12–14)', en: 'DELUXE INTERIOR' },
      cabinSize: '≈14',
      balconySize: null,
      decks: '12-14',
      primaryDeck: 12,
      maxGuests: '4',
      maxGuestsEn: '4',
      photo: 'assets/cabins/ir2-photo.jpg',
      plan: 'assets/cabins/ir2-plan.png',
      highlights: null
    },
    {
      code: 'IR1',
      tier: 'interior',
      color: '#EEA5BF',
      name: { pl: 'Deluxe Interior (pokłady 5–11)', en: 'DELUXE INTERIOR' },
      cabinSize: '≈14',
      balconySize: null,
      decks: '5-11',
      primaryDeck: 9,
      maxGuests: '4',
      maxGuestsEn: '4',
      photo: 'assets/cabins/ir1-photo.jpg',
      plan: 'assets/cabins/ir1-plan.png',
      highlights: null
    }
  ],

  // Page 13: Important Cabin Notes (5 bullet points)
  cabinNotes: {
    pl: [
      'Wszystkie kabiny posiadają jedno łóżko podwójne z możliwością rozdzielenia na dwa łóżka pojedyncze, z wyjątkiem kabin dla gości z niepełnosprawnością lub ograniczoną mobilnością (H).',
      '3. łóżko dostępne jest we wszystkich kategoriach z wyjątkiem MSC Yacht Club Interior Suite.',
      '4. łóżko dostępne jest we wszystkich kategoriach z wyjątkiem MSC Yacht Club Interior Suite oraz MSC Yacht Club Deluxe Suite.',
      'Apartament MSC Yacht Club Royal Suite z wanną z hydromasażem może pomieścić do 6 gości.',
      'Nasze statki oferują możliwość łączenia 2 kabin połączonych (connecting cabins) w zależności od klasy statku. Skontaktuj się z naszym Contact Center, aby dobrać najlepsze zakwaterowanie.'
    ],
    en: [
      'All cabins have one double bed convertible to two single beds, except in cabins for guests with disabilities or reduced mobility (H).',
      '3rd bed is available in all categories except MSC Yacht Club Interior Suite.',
      '4th bed is available in all categories except MSC Yacht Club Interior Suite and MSC Yacht Club Deluxe Suite.',
      'MSC Yacht Club Royal Suite with Whirlpool Bath can accommodate up to 6 guests.',
      'Our ships offer the possibility of combining 2 connecting cabins based on the ship class. Call our Contact Center to choose the best accommodation for you.'
    ]
  },

  // Page 12: Accessible Cabins & Technical Accessibility Table
  accessibleGroups: [
    {
      tier: 'MSC YACHT CLUB',
      color: '#766D62',
      photo: 'assets/cabins/acc-yc-photo.jpg',
      plan: 'assets/cabins/acc-yc-plan.png',
      items: [
        {
          pl: 'MSC Yacht Club Deluxe Suite (YC1) — powierzchnia kabiny ≈28 m²; balkon ≈12 m²; pokład 15',
          en: 'MSC Yacht Club Deluxe Suite (YC1) — cabin size ≈28m²; balcony size ≈12 m²; deck 15'
        },
        {
          pl: 'MSC Yacht Club Interior Suite (YIN) — powierzchnia kabiny ≈20 m²; pokład 14',
          en: 'MSC Yacht Club interior suite (YIN) — cabin size ≈20m²; deck 14'
        }
      ]
    },
    {
      tier: 'BALCONY',
      color: '#388267',
      photo: 'assets/cabins/acc-balcony-photo.jpg',
      plan: 'assets/cabins/acc-balcony-plan.png',
      items: [
        {
          pl: 'Premium Balcony (BL2) — powierzchnia kabiny ≈28 m²; balkon ≈7 m²; pokład 15',
          en: 'Premium Balcony (BL2) — cabin size ≈28m²; Balcony size ≈7m²; deck 15'
        },
        {
          pl: 'Deluxe Balcony (BR1) — powierzchnia kabiny ≈28 m²; balkon ≈5 m²; pokład 9',
          en: 'Deluxe Balcony (BR1) — cabin size ≈28m²; Balcony size ≈5m²; deck 9'
        }
      ]
    },
    {
      tier: 'OCEAN VIEW',
      color: '#124899',
      photo: 'assets/cabins/acc-oceanview-photo.jpg',
      plan: 'assets/cabins/acc-oceanview-plan.png',
      items: [
        {
          pl: 'Deluxe Ocean View (OR2) — powierzchnia kabiny ≈19 m²; pokład 8',
          en: 'Deluxe Ocean View (OR2) — cabin size ≈19m²; deck 8'
        }
      ]
    },
    {
      tier: 'INTERIOR',
      color: '#E06B92',
      photo: 'assets/cabins/acc-interior-photo.jpg',
      plan: 'assets/cabins/acc-interior-plan.png',
      items: [
        {
          pl: 'Deluxe Interior (IR2) — powierzchnia kabiny ≈21 m²; pokłady 12–14',
          en: 'Deluxe Interior (IR2) — cabin size ≈21m²; deck 12-14'
        },
        {
          pl: 'Deluxe Interior (IR1) — powierzchnia kabiny ≈21 m²; pokłady 8–11',
          en: 'Deluxe Interior (IR1) — cabin size ≈21m²; deck 8-11'
        }
      ]
    }
  ],

  accessibilitySpecs: [
    { param: { pl: 'Szerokość drzwi do kabiny', en: 'Cabin door width' }, value: { pl: '82 cm', en: '82 cm' } },
    { param: { pl: 'Szerokość drzwi do łazienki', en: 'Bathroom door width' }, value: { pl: '91,50 cm', en: '91,50 cm' } },
    { param: { pl: 'Powierzchnia kabiny (podłoga)', en: 'Size of cabin (floor space)' }, value: { pl: 'Od ≈ 14 m² do ≈ 23 m²', en: 'From ≈ 14 m² to ≈ 23 m²' } },
    { param: { pl: 'Powierzchnia łazienki', en: 'Size of bathroom' }, value: { pl: '4 m²', en: '4 m²' } },
    { param: { pl: 'Czy pod prysznicem znajduje się składane siedzisko?', en: 'Is there a fold-down seat in the shower?' }, value: { pl: 'Tak', en: 'Yes' } },
    { param: { pl: 'Wysokość siedziska od podłogi', en: 'Height of seat from the floor' }, value: { pl: '45 cm', en: '45 cm' } },
    { param: { pl: 'Czy toaleta (WC) posiada uchwyty asekuracyjne?', en: 'Does the WC seat have grab rails?' }, value: { pl: 'Tak', en: 'Yes' } },
    { param: { pl: 'Czy wózki inwalidzkie są dostępne na pokładzie?', en: 'Are wheelchairs available on board?' }, value: { pl: 'W ograniczonej liczbie*', en: 'In limited numbers*' } },
    { param: { pl: 'Czy wszystkie pokłady i strefy publiczne są dostępne?', en: 'Are all decks/public areas accessible?' }, value: { pl: 'Brak dostępu do pokładu 15 oraz rufy pokładu 16.', en: 'No access to deck 15 and deck 16 Aft.' } },
    { param: { pl: 'Czy wszystkie szalupy ratunkowe są dostępne dla wózków inwalidzkich?', en: 'Are all lifeboats wheelchair-accessible?' }, value: { pl: 'Nie**', en: 'No**' } },
    { param: { pl: 'Czy windy posiadają oznaczenia pokładów?', en: 'Do the lifts have deck indicators?' }, value: { pl: 'Wizualne, dźwiękowe i w alfabecie Braille’a', en: 'Visual, Audio & Braille' } }
  ],

  // Page 13: Deck Plan Symbol Legend (9 exact symbols)
  deckLegend: [
    { id: 'sofa', label: { pl: 'Rozkładana sofa (Sofa bed)', en: 'Sofa bed' } },
    { id: 'double_sofa', label: { pl: 'Podwójna rozkładana sofa (Double sofa bed)', en: 'Double sofa bed' } },
    { id: 'pullman_3', label: { pl: '3. łóżko typu pullman (rozkładane ze ściany/sufitu)', en: '3rd bed is a pullman bed' } },
    { id: 'pullman_34', label: { pl: '3. i 4. łóżko typu pullman', en: '3rd and 4th beds are pullman beds' } },
    { id: 'connecting', label: { pl: 'Kabiny połączone (Connecting cabins)', en: 'Connecting cabins' } },
    { id: 'mobility', label: { pl: 'Kabina dla gości z niepełnosprawnością lub ograniczoną mobilnością', en: 'Cabin for guests with disabilities or reduced mobility' } },
    { id: 'bathtub', label: { pl: 'Kabina z wanną', en: 'Cabin with bathtub' } },
    { id: 'obstructed', label: { pl: 'Kabina z ograniczonym widokiem', en: 'Cabin with obstructed view' } },
    { id: 'side_shadow', label: { pl: 'Balkon z widokiem bocznym lub zacienieniem', en: 'Balcony with side view or shadow' } }
  ],

  // Pages 2 & 14–16: All 13 Guest Decks (with elevation percentage on ship-deck-profile.png, high-res plan, venues, cabin ranges)
  decks: [
    {
      num: 16,
      name: 'Sport',
      fullName: 'DECK 16 · SPORT',
      poetNote: { pl: 'Najwyższy pokład rekreacyjno-sportowy i strefa tarasowa Yacht Club', en: 'Top sports deck & MSC Yacht Club private sundeck' },
      planImg: 'assets/decks/deck-16-sport.png',
      profileBandY: 16,
      cabinRange: null,
      categories: [],
      highlights: [
        { pl: 'MSC Yacht Club Sundeck (wanny z hydromasażem i solarium)', en: 'MSC Yacht Club Sundeck (whirlpools and solarium)' },
        { pl: 'MSC Yacht Club Bar & Grill', en: 'MSC Yacht Club Bar & Grill' },
        { pl: 'Sport Center — koszykówka, kort tenisowy, siatkówka (474 m²)', en: 'Sport Center — basketball, tennis court, volleyball (474 m²)' }
      ]
    },
    {
      num: 15,
      name: 'Alfieri',
      fullName: 'DECK 15 · ALFIERI',
      poetNote: { pl: 'Vittorio Alfieri — ekskluzywne apartamenty Yacht Club (w tym Royal Suite 15003) oraz Top 15 Solarium', en: 'Vittorio Alfieri — Yacht Club suites (incl. Royal Suite 15003) & Top 15 Exclusive Solarium' },
      planImg: 'assets/decks/deck-15-alfieri.png',
      profileBandY: 22,
      cabinRange: { min: 15001, max: 15025, text: '15001 – 15025' },
      categories: ['YC3', 'YCL', 'YC1'],
      highlights: [
        { pl: 'MSC Yacht Club Royal Suite z jacuzzi (kabina 15003, ≈47 m² + taras 78 m²)', en: 'MSC Yacht Club Royal Suite with Whirlpool Bath (cabin 15003, ≈47 m² + 78 m² terrace)' },
        { pl: 'Apartamenty MSC Yacht Club Deluxe Suite (YC1, m.in. 15025 H) i Grand Suite (15024)', en: 'MSC Yacht Club Deluxe Suites (YC1, incl. 15025 H) & Grand Suite (15024)' },
        { pl: 'Top 15 Exclusive Solarium — wyłącznie dla gości Aurea (90 miejsc, 587 m²)', en: 'Top 15 Exclusive Solarium — Aurea guests only (90 seats, 587 m²)' },
        { pl: 'Windy (Lift)', en: 'Lifts' }
      ]
    },
    {
      num: 14,
      name: 'Pascoli',
      fullName: 'DECK 14 · PASCOLI',
      poetNote: { pl: 'Giovanni Pascoli — apartamenty Yacht Club, ścieżka Power Walking, kluby dziecięce i siłownia Technogym®', en: 'Giovanni Pascoli — Yacht Club suites, Power Walking Track, kids clubs & MSC Gym' },
      planImg: 'assets/decks/deck-14-pascoli.png',
      profileBandY: 28,
      cabinRange: { min: 14001, max: 14056, text: '14001 – 14056' },
      categories: ['YCL', 'YIN', 'IR2'],
      highlights: [
        { pl: 'Kabiny 14001–14056 (YCL, YIN w tym 14034 H i 14039 H, IR2)', en: 'Cabins 14001–14056 (YCL, YIN incl. 14034 H & 14039 H, IR2)' },
        { pl: 'Power Walking Track (nieoznakowana, może być częściowo przesłonięta)', en: 'Power Walking Track (not marked, can be obstructed)' },
        { pl: 'Children Outdoor Pool & Games (130 m²)', en: 'Children Outdoor Pool & Games (130 m²)' },
        { pl: 'Baby Club (68 m²), Mini & Juniors Club (3–11 lat), Young & Teens Club (12–17 lat)', en: 'Baby Club (68 m²), Mini & Juniors Club (3–11 yrs), Young & Teens Club (12–17 yrs)' },
        { pl: 'Video Arcade / Virtual Games (20 miejsc, 65 m²)', en: 'Video Arcade / Virtual Games (20 seats, 65 m²)' },
        { pl: "Gentlemen's Barber", en: "Gentlemen's Barber" },
        { pl: 'MSC Gym powered by Technogym® (507,50 m²)', en: 'MSC Gym powered by Technogym® (507,50 m²)' }
      ]
    },
    {
      num: 13,
      name: 'Foscolo',
      fullName: 'DECK 13 · FOSCOLO',
      poetNote: { pl: 'Ugo Foscolo — serce rekreacji: Top Sail Lounge, MSC Aurea Spa, baseny Coral Bay & Cayo Levantado, bufet i Butcher’s Cut', en: 'Ugo Foscolo — Top Sail Lounge, MSC Aurea Spa, Coral Bay & Cayo Levantado pools, Buffet & Butcher’s Cut' },
      planImg: 'assets/decks/deck-13-foscolo.png',
      profileBandY: 34,
      cabinRange: null,
      categories: [],
      highlights: [
        { pl: 'MSC Yacht Club Top Sail Lounge (77 miejsc, 350 m²) i Concierge', en: 'MSC Yacht Club Top Sail Lounge (77 seats, 350 m²) & Concierge' },
        { pl: 'MSC Aurea Spa (1.160 m²: Thermal Area, masaże, Vertical Kneipp, Emotional Shower, salony)', en: 'MSC Aurea Spa (1.160 m²: Thermal Area, massages, Vertical Kneipp, Emotional Shower, salons)' },
        { pl: 'Coral Bay Pool Area (1.600 m²), Cayo Levantado Pool Area (1.300 m²) i 4 wanny z hydromasażem', en: 'Coral Bay Pool Area (1.600 m²), Cayo Levantado Pool Area (1.300 m²) & 4 whirlpool baths' },
        { pl: 'Piraña Bar (108 miejsc) i Mojito Bar (249 miejsc)', en: 'Piraña Bar (108 seats) & Mojito Bar (249 seats)' },
        { pl: "Villa Pompeiana & L'Obelisco Buffet (737 miejsc, 1.977 m²)", en: "Villa Pompeiana & L'Obelisco Buffet (737 seats, 1.977 m²)" },
        { pl: "Butcher's Cut — amerykański steakhouse (48 miejsc)", en: "Butcher's Cut — American steakhouse (48 seats)" }
      ]
    },
    {
      num: 12,
      name: 'Leopardi',
      fullName: 'DECK 12 · LEOPARDI',
      poetNote: { pl: 'Giacomo Leopardi — górny pokład kabinowy (YCL, BL2, BR2, BP z częściowym widokiem, IR2)', en: 'Giacomo Leopardi — upper stateroom deck (YCL, BL2, BR2, BP Partial View, IR2)' },
      planImg: 'assets/decks/deck-12-leopardi.png',
      profileBandY: 40,
      cabinRange: { min: 12001, max: 12212, text: '12001 – 12212' },
      categories: ['YCL', 'BL2', 'BR2', 'BP', 'IR2'],
      highlights: [
        { pl: 'Kabiny 12001–12212 — apartamenty YCL na dziobie oraz kabiny balkonowe i wewnętrzne', en: 'Cabins 12001–12212 — forward YCL suites plus balcony and interior staterooms' },
        { pl: 'Jedyny pokład z kategorią Deluxe Balcony with Partial View (BP)', en: 'Exclusive deck for Deluxe Balcony with Partial View (BP)' },
        { pl: '4 zespoły wind (Lifts)', en: '4 Lift banks' }
      ]
    },
    {
      num: 11,
      name: "D'Annunzio",
      fullName: "DECK 11 · D'ANNUNZIO",
      poetNote: { pl: 'Gabriele D’Annunzio — pokład kabinowy z apartamentami YCL, Deluxe Balcony Aurea (BA) oraz BL2/BR2/IR1', en: 'Gabriele D’Annunzio — stateroom deck with YCL suites, Deluxe Balcony Aurea (BA), BL2, BR2 & IR1' },
      planImg: 'assets/decks/deck-11-dannunzio.png',
      profileBandY: 46,
      cabinRange: { min: 11001, max: 11254, text: '11001 – 11254' },
      categories: ['YCL', 'BA', 'BL2', 'BR2', 'IR1'],
      highlights: [
        { pl: 'Kabiny 11001–11254 — w tym dziobowe apartamenty MSC Yacht Club Two-Room Grand Suite (YCL)', en: 'Cabins 11001–11254 — including forward MSC Yacht Club Two-Room Grand Suites (YCL)' },
        { pl: 'Kabiny Deluxe Balcony Aurea (BA), Premium Balcony (BL2), Deluxe Balcony (BR2) i Deluxe Interior (IR1)', en: 'Deluxe Balcony Aurea (BA), Premium Balcony (BL2), Deluxe Balcony (BR2) & Deluxe Interior (IR1)' },
        { pl: '4 zespoły wind (Lifts)', en: '4 Lift banks' }
      ]
    },
    {
      num: 10,
      name: 'Carducci',
      fullName: 'DECK 10 · CARDUCCI',
      poetNote: { pl: 'Giosuè Carducci — pokład kabinowy z kabinami Aurea (BA), Premium/Deluxe Balcony oraz Interior', en: 'Giosuè Carducci — stateroom deck featuring Aurea (BA), Premium/Deluxe Balcony & Interior cabins' },
      planImg: 'assets/decks/deck-10-carducci.png',
      profileBandY: 52,
      cabinRange: { min: 10001, max: 10247, text: '10001 – 10247' },
      categories: ['BA', 'BL2', 'BR2', 'IR1'],
      highlights: [
        { pl: 'Kabiny 10001–10247 — śródokręcie Deluxe Balcony Aurea (BA)', en: 'Cabins 10001–10247 — midship Deluxe Balcony Aurea (BA)' },
        { pl: 'Premium Balcony (BL2), Deluxe Balcony (BR2) oraz Deluxe Interior (IR1)', en: 'Premium Balcony (BL2), Deluxe Balcony (BR2) & Deluxe Interior (IR1)' },
        { pl: '4 zespoły wind (Lifts)', en: '4 Lift banks' }
      ]
    },
    {
      num: 9,
      name: 'Ungaretti',
      fullName: 'DECK 9 · UNGARETTI',
      poetNote: { pl: 'Giuseppe Ungaretti — pokład kabinowy z kabinami Aurea (BA), BL1, BR1 (w tym H) oraz IR1', en: 'Giuseppe Ungaretti — stateroom deck with Aurea (BA), BL1, BR1 (incl. H accessible) & IR1' },
      planImg: 'assets/decks/deck-09-ungaretti.png',
      profileBandY: 58,
      cabinRange: { min: 9001, max: 9227, text: '9001 – 9227' },
      categories: ['BA', 'BL1', 'BR1', 'IR1'],
      highlights: [
        { pl: 'Kabiny 9001–9227 — kabiny balkonowe Aurea (BA), Premium (BL1), Deluxe (BR1) oraz wewnętrzne (IR1)', en: 'Cabins 9001–9227 — Aurea (BA), Premium (BL1), Deluxe (BR1) balconies & Interior (IR1)' },
        { pl: 'Dostępne kabiny dostosowane dla osób z ograniczoną mobilnością (H)', en: 'Includes accessible cabins for guests with reduced mobility (H)' },
        { pl: '4 zespoły wind (Lifts)', en: '4 Lift banks' }
      ]
    },
    {
      num: 8,
      name: 'Tasso',
      fullName: 'DECK 8 · TASSO',
      poetNote: { pl: 'Torquato Tasso — kabiny balkonowe dziób/rufa (BL1/BR1), Ocean View (OR2/OO) oraz Interior (IR1)', en: 'Torquato Tasso — forward/aft balconies (BL1/BR1), Ocean View (OR2/OO) & Interior (IR1)' },
      planImg: 'assets/decks/deck-08-tasso.png',
      profileBandY: 64,
      cabinRange: { min: 8001, max: 8224, text: '8001 – 8224' },
      categories: ['BL1', 'BR1', 'OR2', 'OO', 'IR1'],
      highlights: [
        { pl: 'Kabiny 8001–8224 — dziobowe kabiny Ocean View OR2 H (8001, 8002) oraz śródokręcie OO (ograniczony widok przy szalupach)', en: 'Cabins 8001–8224 — forward OR2 H cabins (8001, 8002) & midship OO obstructed view along lifeboats' },
        { pl: 'Kabiny balkonowe BL1/BR1 na dziobie i rufie oraz kabiny wewnętrzne IR1 (w tym 8006 H, 8048 H)', en: 'Forward/aft BL1 & BR1 balconies and IR1 interiors (incl. 8006 H, 8048 H)' },
        { pl: '4 zespoły wind (Lifts)', en: '4 Lift banks' }
      ]
    },
    {
      num: 7,
      name: 'Manzoni',
      fullName: 'DECK 7 · MANZONI',
      poetNote: { pl: 'Alessandro Manzoni — rozrywka i smaki: Teatro Carlo Felice (balkon), Casino Royal, Yacht Club Restaurant, Kaito Sushi, Pigalle Lounge', en: 'Alessandro Manzoni — Teatro Carlo Felice, Casino Royal, MSC Yacht Club Restaurant, Kaito Sushi & Pigalle Lounge' },
      planImg: 'assets/decks/deck-07-manzoni.png',
      profileBandY: 70,
      cabinRange: null,
      categories: [],
      highlights: [
        { pl: 'Teatro Carlo Felice — górny poziom (1.125 miejsc, 1.249 m²)', en: 'Teatro Carlo Felice — upper level (1.125 seats, 1.249 m²)' },
        { pl: 'Casino Royal & Bar (176 miejsc, 630 m²)', en: 'Casino Royal & Bar (176 seats, 630 m²)' },
        { pl: 'MSC Yacht Club Restaurant (92 miejsca, 166 m²)', en: 'MSC Yacht Club Restaurant (92 seats, 166 m²)' },
        { pl: 'MSC Future Cruise, The Hub Photo & Digit@L, Timeless Studio Photography (40 m²), Via delle Arti (200 m²)', en: 'MSC Future Cruise, The Hub Photo & Digit@L, Timeless Studio Photography (40 m²), Via delle Arti (200 m²)' },
        { pl: "Kaito Sushi Bar (30 miejsc, 85 m²) oraz Il Grappolo d'Oro Wine Bar (120 miejsc, 300 m²)", en: "Kaito Sushi Bar (30 seats, 85 m²) & Il Grappolo d'Oro Wine Bar (120 seats, 300 m²)" },
        { pl: 'Pigalle Lounge (348 miejsc, 850 m², scena 45 m², parkiet 120 m²)', en: 'Pigalle Lounge (348 seats, 850 m², stage 45 m², dance floor 120 m²)' }
      ]
    },
    {
      num: 6,
      name: 'Dante',
      fullName: 'DECK 6 · DANTE',
      poetNote: { pl: 'Dante Alighieri — główna promenada handlowo-rozrywkowa: Teatro, The Zebra Bar, Bar dei Poeti, butiki i Il Palladio', en: 'Dante Alighieri — main shopping & nightlife promenade: Teatro, The Zebra Bar, Bar dei Poeti, boutiques & Il Palladio' },
      planImg: 'assets/decks/deck-06-dante.png',
      profileBandY: 76,
      cabinRange: null,
      categories: [],
      highlights: [
        { pl: 'Teatro Carlo Felice — parter (1.125 miejsc, scena 120 m²)', en: 'Teatro Carlo Felice — main level (1.125 seats, stage 120 m²)' },
        { pl: 'The Zebra Bar (325 miejsc, 880 m²), Poker Room (8 miejsc, 50 m²), Poesia Meeting Center (24 miejsca, 35 m²)', en: 'The Zebra Bar (325 seats, 880 m²), Poker Room (8 seats, 50 m²), Poesia Meeting Center (24 seats, 35 m²)' },
        { pl: 'Bar dei Poeti (137 miejsc, 500 m²), Giada Bar (41 miejsc, 190 m²), Bar Smeraldo (43 miejsca, 190 m²)', en: 'Bar dei Poeti (137 seats, 500 m²), Giada Bar (41 seats, 190 m²), Bar Smeraldo (43 seats, 190 m²)' },
        { pl: "Butiki: MSC Logo Shop, Accessories Shop, Le Parfum, L'Angolo dei Poeti, The Mini Mall (Duty Free*), Place Vendôme, Lo Smeraldo Jewelry", en: "Boutiques: MSC Logo Shop, Accessories Shop, Le Parfum, L'Angolo dei Poeti, The Mini Mall (Duty Free*), Place Vendôme, Lo Smeraldo Jewelry" },
        { pl: 'MSC Excursions (5 miejsc, 73 m²) oraz Il Palladio Ristorante (730 miejsc, 1.120 m²)', en: 'MSC Excursions (5 seats, 73 m²) & Il Palladio Ristorante (730 seats, 1.120 m²)' }
      ]
    },
    {
      num: 5,
      name: 'Petrarca',
      fullName: 'DECK 5 · PETRARCA',
      poetNote: { pl: 'Francesco Petrarca — atrium recepcyjne, centrum medyczne, kabiny Ocean View OR1 oraz restauracja Le Fontane', en: 'Francesco Petrarca — reception atrium, Medical Center, OR1 Ocean View cabins & Le Fontane Restaurant' },
      planImg: 'assets/decks/deck-05-petrarca.png',
      profileBandY: 82,
      cabinRange: { min: 5002, max: 5069, text: '5002 – 5069' },
      categories: ['OR1', 'IR1'],
      highlights: [
        { pl: 'Medical Center (9 miejsc, 230 m²)', en: 'Medical Center (9 seats, 230 m²)' },
        { pl: 'Kabiny 5002–5069 (Deluxe Ocean View OR1 oraz 2 kabiny wewnętrzne IR1: 5063 i 5064)', en: 'Cabins 5002–5069 (Deluxe Ocean View OR1 plus 2 Interior IR1 cabins: 5063 & 5064)' },
        { pl: 'Reception - Guest Service (64 miejsca, 250 m²) i Le Rendez-Vous Bar (106 miejsc, 400 m²)', en: 'Reception - Guest Service (64 seats, 250 m²) & Le Rendez-Vous Bar (106 seats, 400 m²)' },
        { pl: 'Le Fontane Ristorante — dolna restauracja główna (771 miejsc, 1.120 m²)', en: 'Le Fontane Ristorante — lower main restaurant (771 seats, 1.120 m²)' }
      ]
    },
    {
      num: 4,
      name: 'Boccaccio',
      fullName: 'DECK 4 · BOCCACCIO',
      poetNote: { pl: 'Giovanni Boccaccio — najniższy pokład pasażerski z 4 stanowiskami dostępu do tenderów', en: 'Giovanni Boccaccio — lowest guest deck featuring 4 Tender Access stations' },
      planImg: 'assets/decks/deck-04-boccaccio.png',
      profileBandY: 88,
      cabinRange: null,
      categories: [],
      highlights: [
        { pl: 'Tender Access × 4 (dziobowe i rufowe punkty zejścia na tendery po obu burtach)', en: 'Tender Access × 4 (forward and aft port/starboard tender embarkation doors)' },
        { pl: 'Windy pasażerskie (Lifts)', en: 'Passenger Lifts' }
      ]
    }
  ]
};
