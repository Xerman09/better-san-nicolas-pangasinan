/**
 * BetterSanNicolas — EN / FIL / ILO Language Switcher
 * Supports English (en), Filipino (fil), and Ilocano (ilo) — widely spoken in San Nicolas, Pangasinan.
 */
(function () {
  'use strict';

  var TRANSLATIONS = {
    en: {
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.transparency': 'Transparency',
      'nav.barangays': '33 Barangays',
      'nav.gis': 'GIS Map',
      'nav.landmarks': 'Landmarks',
      'nav.news': 'News',
      'nav.hotlines': 'Hotlines',
      'hero.badge': 'My Home, My Pride · Easternmost Gateway of Pangasinan',
      'hero.title': 'Welcome to San Nicolas, Pangasinan',
      'hero.subtitle': 'Your independent, volunteer-built open civic portal at the foot of the Caraballo Mountains and historic Villa Verde Trail — verified public services, 33-barangay data, transparency records, and 24/7 emergency hotlines.',
      'hero.ctaServices': 'Explore Citizen Services',
      'hero.ctaBarangays': 'Explore 33 Barangays',
      'about.kicker': 'Municipal Profile',
      'about.title': 'About the Municipality of San Nicolas, Pangasinan',
      'mayors.kicker': 'Civic Heritage',
      'mayors.title': 'Municipal Mayors Historical Timeline',
      'services.kicker': 'Citizen Guides',
      'services.title': 'Municipal Services & Frontline Offices',
      'transparency.kicker': 'Open Data & Accountability',
      'transparency.title': 'Municipal Transparency Dashboard',
      'barangays.kicker': 'Interactive 33-Barangay Map',
      'barangays.title': 'Explore San Nicolas by Barangay',
      'gis.kicker': 'Geospatial Directory',
      'gis.title': 'Municipal GIS & Points of Interest',
      'weather.kicker': 'Live Conditions & Radar',
      'weather.title': 'San Nicolas Weather & Interactive Map',
      'history.kicker': 'Through the Centuries',
      'history.title': 'Brief History of San Nicolas, Pangasinan',
      'landmarks.kicker': 'Heritage & Eco-Tourism',
      'landmarks.title': 'Verified Landmarks & Points of Interest',
      'news.kicker': 'Verified Local Coverage',
      'news.title': 'San Nicolas, Pangasinan News Headlines',
      'leadership.kicker': '2025–2028 Term · COMELEC Verified',
      'leadership.title': 'Municipal Government Leadership',
      'hotlines.kicker': 'Who to Call',
      'hotlines.title': 'San Nicolas Emergency & Utility Hotlines',
      'history.m1Title': 'Early Settlement & Founding',
      'history.m1Body': 'Settlers led by Nicolas Patricio y Mejia and Isidra Sangalang arrived alongside Indigenous Igorot communities. The town was formally established in 1810, with Nicolas Patricio appointed Kapitan in 1818.',
      'history.m2Title': 'Parish Separation from Tayug',
      'history.m2Body': 'A Spanish Royal Decree by Governor Narciso Claveria granted spiritual separation from Tayug and established the Parish of San Nicolas de Tolentino, elevated to a vicariate in 1849.',
      'history.m3Title': 'Battle of Villa Verde Trail',
      'history.m3Body': 'The 32nd Infantry ("Red Arrow") Division fought alongside Filipino guerrillas and Igorot porters across Salacsac Pass and the Villa Verde Trail, liberating eastern Pangasinan during WWII.',
      'history.m4Title': '1st Class Municipality & 40,144 Residents',
      'history.m4Body': 'Classified as a 1st Municipal Income Class under RA 11964 / DOF DO 074-2024 (issued November 5, 2024; effective January 1, 2025), with 40,144 residents recorded in the PSA 2024 POPCEN.'
    },
    fil: {
      'nav.about': 'Tungkol',
      'nav.services': 'Serbisyo',
      'nav.transparency': 'Transparensiya',
      'nav.barangays': '33 Barangay',
      'nav.gis': 'Mapa ng GIS',
      'nav.landmarks': 'Pasyalan',
      'nav.news': 'Balita',
      'nav.hotlines': 'Hotline',
      'hero.badge': 'My Home, My Pride · Pinakasilangang Bayan ng Pangasinan',
      'hero.title': 'Maligayang Pagdating sa San Nicolas, Pangasinan',
      'hero.subtitle': 'Ang bukas at boluntaryong civic portal sa paanan ng Kabundukan ng Caraballo at makasaysayang Villa Verde Trail — beripikadong serbisyong pampubliko, datos ng 33 barangay, badyet, at 24/7 emergency hotlines.',
      'hero.ctaServices': 'Tingnan ang mga Serbisyo',
      'hero.ctaBarangays': 'Galugarin ang 33 Barangay',
      'about.kicker': 'Profile ng Bayan',
      'about.title': 'Tungkol sa Bayan ng San Nicolas, Pangasinan',
      'mayors.kicker': 'Kasaysayan ng Pamumuno',
      'mayors.title': 'Timeline ng mga Punong Bayan',
      'services.kicker': 'Gabay ng Mamamayan',
      'services.title': 'Mga Serbisyong Munisipal at Tanggapan',
      'transparency.kicker': 'Bukas na Datos at Pananagutan',
      'transparency.title': 'Dashboard ng Transparensiya at Badyet',
      'barangays.kicker': 'Interaktibong Mapa ng 33 Barangay',
      'barangays.title': 'Tuklasin ang San Nicolas ayon sa Barangay',
      'gis.kicker': 'Direktoryong Geospatial',
      'gis.title': 'Munisipal na GIS at mga Pasilidad',
      'weather.kicker': 'Lagay ng Panahon at Radar',
      'weather.title': 'Panahon at Interaktibong Mapa ng San Nicolas',
      'history.kicker': 'Sa Paglipas ng Panahon',
      'history.title': 'Maikling Kasaysayan ng San Nicolas, Pangasinan',
      'landmarks.kicker': 'Pamana at Eco-Turismo',
      'landmarks.title': 'Mga Beripikadong Pasyalan at Palatandaan',
      'news.kicker': 'Beripikadong Balita',
      'news.title': 'Mga Balita sa San Nicolas, Pangasinan',
      'leadership.kicker': 'Terminong 2025–2028 · COMELEC',
      'leadership.title': 'Mga Pinuno ng Pamahalaang Bayan',
      'hotlines.kicker': 'Sino ang Tatawagan',
      'hotlines.title': 'Mga Emergency at Utility Hotline ng San Nicolas',
      'history.m1Title': 'Unang Paninirahan at Pagkatatag',
      'history.m1Body': 'Dumating ang mga nanirahan sa pangunguna nina Nicolas Patricio y Mejia at Isidra Sangalang kasama ang mga katutubong Igorot. Itinatag ang bayan noong 1810 at naging Kapitan si Nicolas Patricio noong 1818.',
      'history.m2Title': 'Paghiwalay ng Parokya mula sa Tayug',
      'history.m2Body': 'Sa bisa ng Dekreto ng Hari ni Gob. Narciso Claveria noong Hunyo 18, 1846, itinatag ang Parokya ng San Nicolas de Tolentino at itinaas bilang bikaryato noong 1849.',
      'history.m3Title': 'Labanan sa Villa Verde Trail (WWII)',
      'history.m3Body': 'Lumaban ang 32nd Infantry ("Red Arrow") Division kasama ang mga gerilyang Pilipino at katutubong Igorot sa Salacsac Pass at Villa Verde Trail upang palayain ang silangang Pangasinan.',
      'history.m4Title': '1st Class na Bayan at 40,144 na Residente',
      'history.m4Body': 'Kinilalang 1st Municipal Income Class sa ilalim ng RA 11964 / DOF DO 074-2024 (inilabas Nobyembre 5, 2024; epektibo Enero 1, 2025), na may 40,144 residente sa PSA 2024 POPCEN.'
    },
    ilo: {
      'nav.about': 'Maipapan',
      'nav.services': 'Serbisio',
      'nav.transparency': 'Transparensia',
      'nav.barangays': '33 a Baranggay',
      'nav.gis': 'Mapa ti GIS',
      'nav.landmarks': 'Pasiaran',
      'nav.news': 'Damag',
      'nav.hotlines': 'Hotline',
      'hero.badge': 'My Home, My Pride · Daya a Ruangan ti Pangasinan',
      'hero.title': 'Naragsak nga Isasangbay iti San Nicolas, Pangasinan',
      'hero.subtitle': 'Ti nawaya ken boluntario a civic portal iti sakaanan ti Bantay Caraballo ken Villa Verde Trail — beripikado a serbisio publiko, datos dagiti 33 a baranggay, badyet, ken 24/7 emergency hotlines.',
      'hero.ctaServices': 'Kitaen dagiti Serbisio',
      'hero.ctaBarangays': 'Sukimaten dagiti 33 a Baranggay',
      'about.kicker': 'Pakabuklan ti Ili',
      'about.title': 'Maipapan iti Ili ti San Nicolas, Pangasinan',
      'mayors.kicker': 'Pakasaritaan ti Panangidaulo',
      'mayors.title': 'Timeline dagiti Mayor ti Ili',
      'services.kicker': 'Giya dagiti Umili',
      'services.title': 'Serbisio ti Munisipio ken Opisina',
      'transparency.kicker': 'Nawaya a Datos ken Panagbalin a Silulukat',
      'transparency.title': 'Dashboard ti Transparensia ken Badyet',
      'barangays.kicker': 'Interaktibo a Mapa ti 33 a Baranggay',
      'barangays.title': 'Sukimaten ti San Nicolas babaen ti Baranggay',
      'gis.kicker': 'Direktorio ti GIS',
      'gis.title': 'Mapa ti GIS ken Pasilidad ti Ili',
      'weather.kicker': 'Kasaad ti Panawen ken Radar',
      'weather.title': 'Panawen ken Interaktibo a Mapa ti San Nicolas',
      'history.kicker': 'Iti Panaglabas ti Panawen',
      'history.title': 'Ababa a Pakasaritaan ti San Nicolas, Pangasinan',
      'landmarks.kicker': 'Tawid ken Eco-Turismo',
      'landmarks.title': 'Beripikado a Pasiaran ken Pakaammoan',
      'news.kicker': 'Beripikado a Damag',
      'news.title': 'Damdamag iti San Nicolas, Pangasinan',
      'leadership.kicker': 'Termino 2025–2028 · COMELEC',
      'leadership.title': 'Dagiti Mangidaulo iti Gobierno ti Ili',
      'hotlines.kicker': 'Sino ti Awagan',
      'hotlines.title': 'Emergency ken Utility Hotlines ti San Nicolas',
      'history.m1Title': 'Immuna a Panagnaed ken Panakabangon',
      'history.m1Body': 'Dimteng dagiti umili nga indauluan da Nicolas Patricio y Mejia ken Isidra Sangalang agraman dagiti katutubo nga Igorot. Nabangon ti ili idi 1810 ket nadutokan ni Nicolas Patricio kas Kapitan idi 1818.',
      'history.m2Title': 'Panagsina ti Parokia manipud Tayug',
      'history.m2Body': 'Babaen ti Royal Decree ni Gob. Narciso Claveria idi Hunio 18, 1846, naipasdek ti Parokia ni San Nicolas de Tolentino ket nagbalin a bikariato idi 1849.',
      'history.m3Title': 'Gubat iti Villa Verde Trail (WWII)',
      'history.m3Body': 'Nakilaban ti 32nd Infantry ("Red Arrow") Division agraman dagiti gerilia a Pilipino ken Igorot idiay Salacsac Pass ken Villa Verde Trail tapno malukatan ti daya a Pangasinan.',
      'history.m4Title': '1st Class nga Ili ken 40,144 nga Umili',
      'history.m4Body': 'Naideklara a 1st Municipal Income Class babaen ti RA 11964 / DOF DO 074-2024 (naipablaak Nobiembre 5, 2024; epektibo Enero 1, 2025), nga addaan 40,144 nga umili iti PSA 2024 POPCEN.'
    }
  };

  function applyLang(lang) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.lang = lang === 'fil' ? 'tl' : lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
    try {
      localStorage.setItem('bsn_lang', lang);
    } catch (_e) {}
  }

  function initTranslations() {
    var saved = 'en';
    try {
      saved = localStorage.getItem('bsn_lang') || 'en';
    } catch (_e) {}
    if (!TRANSLATIONS[saved]) saved = 'en';

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang') || 'en');
      });
    });

    applyLang(saved);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTranslations);
  } else {
    initTranslations();
  }
})();
