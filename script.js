(() => {
  "use strict";

  const config = window.EVENT_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const translations = {
    hy: {
      navStory: "Հրավերը", navProgram: "Ծրագիր", navFilm: "Տեսանյութ", navGallery: "Պահեր", navRsvp: "RSVP",
      heroEyebrow: "ՄԵԿ ԳԻՇԵՐ • ՀԱՏՈՒԿ ՊԱՀԵՐ", heroTag: "A NIGHT TO REMEMBER", heroCopy: "Սիրով հրավիրում եմ քեզ՝ միասին նշելու իմ ծննդյան երեկոն։", heroButton: "ԲԱՑԵԼ ՀՐԱՎԵՐԸ", musicLabel: "Միացնել երաժշտությունը", musicOff: "SOUND OFF", musicOn: "NOW PLAYING", scroll: "ՍԿՐՈԼԼ ԱՆԵԼ",
      storyIndex: "ՀՐԱՎԵՐ", storyEyebrow: "SAVE THE EVENING", storyLine1: "Մի երեկո,", storyLine2: "հազար հիշողություն։", storyText: "Լավագույն պահերը ստեղծվում են միասին։ Եկ կիսենք այս օրը երաժշտությամբ, ջերմությամբ, սիրելի մարդկանցով ու մինչև ուշ գիշեր ձգվող ժպիտներով։", storyPhotoCaption: "ԼՈՒՅՍԵՐ • ԵՐԱԺՇՏՈՒԹՅՈՒՆ • ՄԵՐ ՄԱՐԴԻԿ",
      countIndex: "ՄԻՆՉԵՎ ՀԱՆԴԻՊՈՒՄԸ", countEyebrow: "THE NIGHT IS GETTING CLOSER", countTitle: "Հաշվում ենք օրերը", days: "ՕՐ", hours: "ԺԱՄ", minutes: "ՐՈՊԵ", seconds: "ՎԱՅՐԿՅԱՆ", countNote: "17 ՀՈՒԼԻՍԻ 2027 • 19:00 • ԵՐԵՎԱՆ",
      programIndex: "ԵՐԵԿՈՅԻ ԸՆԹԱՑՔԸ", programEyebrow: "A LITTLE PLAN FOR A BIG NIGHT", programTitle: "Երեկոյի ծրագիրը", time1Title: "Ժամանում և ողջույն", time1Desc: "Առաջին բաժակները, լուսանկարները և ջերմ գրկախառնությունները։", time2Title: "Ընթրիք և զրույցներ", time2Desc: "Համեղ ուտեստներ, սիրելի մարդիկ և երկար զրույցներ։", time3Title: "Տորթի պահը", time3Desc: "Մոմեր, ցանկություններ և մի փոքր կախարդանք։", time4Title: "Երաժշտություն և պարեր", time4Desc: "Գիշերը դեռ նոր է սկսվում։", dressLabel: "DRESS CODE", dressCode: "BLACK • GOLD • YOUR BEST LOOK", dressNote: "Հագնվիր այնպես, որ քեզ հիանալի զգաս։",
      filmIndex: "ՓՈՔՐԻԿ ՏԵՍԱՆՅՈՒԹ", filmEyebrow: "A FEW SECONDS OF THE MOOD", filmTitle: "Մինչ կհանդիպենք…", filmCopy: "Մի փոքր նախադիտում այն տրամադրությունից, որը սպասում է մեզ։",
      galleryIndex: "ՏՐԱՄԱԴՐՈՒԹՅՈՒՆ", galleryEyebrow: "THE DETAILS MATTER", galleryTitle: "Երեկոյի տրամադրությունը", galleryCopy: "Լույսեր, ծաղիկներ, տորթ ու այն փոքրիկ դետալները, որոնք երեկոն դարձնում են հիշարժան։",
      locationIndex: "ՈՐՏԵՂ ԵՆՔ ՀԱՆԴԻՊՈՒՄ", locationEyebrow: "THE PLACE", locationTitle: "Հանդիպում ենք Երևանում", mapButton: "ԲԱՑԵԼ ՔԱՐՏԵԶԸ", copyAddress: "Պատճենել հասցեն", calendarButton: "ՊԱՀՊԱՆԵԼ ՕՐԸ", locationNote: "Վայրը ցուցադրական է․ վերջնական հասցեն փոխիր event.config.js ֆայլում։",
      rsvpIndex: "ՔՈ ՊԱՏԱՍԽԱՆԸ", rsvpEyebrow: "KINDLY REPLY BY", rsvpTitleLine1: "Կլինե՞ս", rsvpTitleLine2: "մեզ հետ։", rsvpCopy: "Քո ներկայությունը այս երեկոյի ամենալավ նվերն է։ Խնդրում եմ նախապես հաստատիր մասնակցությունդ։", formName: "ՔՈ ԱՆՈՒՆԸ", formPhone: "ՀԵՌԱԽՈՍ (ԸՍՏ ՑԱՆԿՈՒԹՅԱՆ)", formAttendance: "ԿՄԻԱՆԱ՞Ս ՄԵԶ", formYes: "Այո, անպայման։", formNo: "Ցավոք, չեմ կարողանա։", formGuests: "ՀՅՈՒՐԵՐԻ ՔԱՆԱԿԸ", formNote: "ՓՈՔՐԻԿ ՆՇՈՒՄ (ԸՍՏ ՑԱՆԿՈՒԹՅԱՆ)", formSubmit: "ՈՒՂԱՐԿԵԼ ՊԱՏԱՍԽԱՆԸ", formFootnote: "Դեմո տարբերակում պատասխանը պահվում է միայն այս սարքի բրաուզերում։",
      footerText: "Կհանդիպենք այնտեղ, որտեղ գիշերը նոր է սկսվում։", backTop: "ՎԵՐԵՎ ↑",
      success: "Շնորհակալություն։ Պատասխանը պահպանվեց այս սարքում։", errorName: "Խնդրում եմ գրիր անունդ։", copied: "Հասցեն պատճենված է։", copyFailed: "Չհաջողվեց պատճենել հասցեն։", calendarDone: "Օրը ներբեռնվեց օրացույցի համար։", shareCopied: "Հրավերի հղումը պատճենված է։", shareFailed: "Հղումը չհաջողվեց պատճենել։"
    },
    ru: {
      navStory: "Приглашение", navProgram: "Программа", navFilm: "Видео", navGallery: "Моменты", navRsvp: "RSVP",
      heroEyebrow: "ОДИН ВЕЧЕР • ОСОБЕННЫЕ МОМЕНТЫ", heroTag: "A NIGHT TO REMEMBER", heroCopy: "С любовью приглашаю тебя отметить мой день рождения вместе со мной.", heroButton: "ОТКРЫТЬ ПРИГЛАШЕНИЕ", musicLabel: "Включить музыку", musicOff: "ЗВУК ВЫКЛЮЧЕН", musicOn: "МУЗЫКА ИГРАЕТ", scroll: "ЛИСТАЙ ВНИЗ",
      storyIndex: "ПРИГЛАШЕНИЕ", storyEyebrow: "SAVE THE EVENING", storyLine1: "Один вечер,", storyLine2: "тысяча воспоминаний.", storyText: "Самые лучшие моменты случаются вместе. Давай разделим этот день под музыку, в тёплой компании близких людей, с улыбками и разговорами до поздней ночи.", storyPhotoCaption: "ОГНИ • МУЗЫКА • НАШИ ЛЮДИ",
      countIndex: "ДО НАШЕЙ ВСТРЕЧИ", countEyebrow: "THE NIGHT IS GETTING CLOSER", countTitle: "Считаем дни", days: "ДНЕЙ", hours: "ЧАСОВ", minutes: "МИНУТ", seconds: "СЕКУНД", countNote: "17 ИЮЛЯ 2027 • 19:00 • ЕРЕВАН",
      programIndex: "ПЛАН ВЕЧЕРА", programEyebrow: "A LITTLE PLAN FOR A BIG NIGHT", programTitle: "Программа вечера", time1Title: "Встреча гостей", time1Desc: "Первые бокалы, фотографии и тёплые объятия.", time2Title: "Ужин и разговоры", time2Desc: "Вкусная еда, близкие люди и долгие беседы.", time3Title: "Момент торта", time3Desc: "Свечи, желания и немного волшебства.", time4Title: "Музыка и танцы", time4Desc: "Ночь только начинается.", dressLabel: "ДРЕСС-КОД", dressCode: "BLACK • GOLD • YOUR BEST LOOK", dressNote: "Выбирай образ, в котором чувствуешь себя великолепно.",
      filmIndex: "НЕБОЛЬШОЕ ВИДЕО", filmEyebrow: "A FEW SECONDS OF THE MOOD", filmTitle: "До скорой встречи…", filmCopy: "Небольшой тизер настроения, которое нас ждёт.",
      galleryIndex: "АТМОСФЕРА", galleryEyebrow: "THE DETAILS MATTER", galleryTitle: "Настроение вечера", galleryCopy: "Огни, цветы, торт и маленькие детали, которые делают вечер особенным.",
      locationIndex: "ГДЕ ВСТРЕЧАЕМСЯ", locationEyebrow: "THE PLACE", locationTitle: "Встречаемся в Ереване", mapButton: "ОТКРЫТЬ КАРТУ", copyAddress: "Скопировать адрес", calendarButton: "ДОБАВИТЬ В КАЛЕНДАРЬ", locationNote: "Место указано для примера. Перед публикацией замени адрес в event.config.js.",
      rsvpIndex: "ТВОЙ ОТВЕТ", rsvpEyebrow: "ПОЖАЛУЙСТА, ОТВЕТЬ ДО", rsvpTitleLine1: "Ты будешь", rsvpTitleLine2: "с нами?", rsvpCopy: "Твоё присутствие — лучший подарок этому вечеру. Пожалуйста, подтверди участие заранее.", formName: "ТВОЁ ИМЯ", formPhone: "ТЕЛЕФОН (НЕОБЯЗАТЕЛЬНО)", formAttendance: "ПРИСОЕДИНИШЬСЯ К НАМ?", formYes: "Да, обязательно!", formNo: "К сожалению, не смогу.", formGuests: "КОЛИЧЕСТВО ГОСТЕЙ", formNote: "КОММЕНТАРИЙ (НЕОБЯЗАТЕЛЬНО)", formSubmit: "ОТПРАВИТЬ ОТВЕТ", formFootnote: "В демо-версии ответ сохраняется только в браузере этого устройства.",
      footerText: "Увидимся там, где ночь только начинается.", backTop: "НАВЕРХ ↑",
      success: "Спасибо! Ответ сохранён на этом устройстве.", errorName: "Пожалуйста, укажи своё имя.", copied: "Адрес скопирован.", copyFailed: "Не удалось скопировать адрес.", calendarDone: "Файл для календаря скачан.", shareCopied: "Ссылка на приглашение скопирована.", shareFailed: "Не удалось скопировать ссылку."
    }
  };

  let currentLanguage = "hy";
  const music = $("#bgMusic");
  const musicToggle = $("#musicToggle");
  const toast = $("#toast");
  let toastTimer;

  function t(key) {
    return (translations[currentLanguage] && translations[currentLanguage][key]) || translations.hy[key] || key;
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
  }

  function applyLanguage(language) {
    if (!translations[language]) return;
    currentLanguage = language;
    document.documentElement.lang = language;
    $$('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (translations[language][key]) element.textContent = translations[language][key];
    });
    $$('[data-lang-choice]').forEach((button) => {
      const active = button.dataset.langChoice === language;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (document.title) document.title = language === "ru" ? `AFTERGLOW — ${config.name || "ARPI"} · ${config.age || "25"}` : `AFTERGLOW — ${config.name || "ARPI"} turns ${config.age || "25"}`;
    if (musicToggle && musicToggle.classList.contains("is-playing")) $("#musicState").textContent = t("musicOn");
    else if ($("#musicState")) $("#musicState").textContent = t("musicOff");
    refreshDynamicDateLabels();
  }

  function hydrateEventDetails() {
    const name = config.name || "ARPI";
    const age = config.age || "25";
    $("#eventName").textContent = name;
    $("#eventAge").textContent = age;
    $("#signatureName").textContent = name;
    $("#eventDateLabel").textContent = config.dateLabel || "17 / 07 / 2027";
    $("#eventTimeLabel").textContent = config.timeLabel || "19:00";
    $("#venueName").textContent = config.venue || "The Garden · Yerevan";
    $("#venueAddress").textContent = config.address || "Yerevan, Armenia";
    $("#mapLink").href = config.mapUrl || "https://www.google.com/maps/search/?api=1&query=Yerevan%2C%20Armenia";
    const eventDate = new Date(config.dateISO || "2027-07-17T19:00:00+04:00");
    const replyDate = new Date(`${config.replyBy || "2027-07-10"}T12:00:00+04:00`);
    const locale = currentLanguage === "ru" ? "ru-RU" : "hy-AM";
    const longDate = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }).format(eventDate);
    const replyDateLabel = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long" }).format(replyDate);
    $("#countNote").textContent = `${longDate.toLocaleUpperCase()} • ${config.timeLabel || "19:00"} • ${currentLanguage === "ru" ? "ЕРЕВАН" : "ԵՐԵՎԱՆ"}`;
    $("#replyByLabel").textContent = replyDateLabel.toLocaleUpperCase();
  }


  function refreshDynamicDateLabels() {
    const eventDate = new Date(config.dateISO || "2027-07-17T19:00:00+04:00");
    const replyDate = new Date(`${config.replyBy || "2027-07-10"}T12:00:00+04:00`);
    const locale = currentLanguage === "ru" ? "ru-RU" : "hy-AM";
    const longDate = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }).format(eventDate);
    const replyDateLabel = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long" }).format(replyDate);
    $("#countNote").textContent = `${longDate.toLocaleUpperCase()} • ${config.timeLabel || "19:00"} • ${currentLanguage === "ru" ? "ЕРЕВАН" : "ԵՐԵՎԱՆ"}`;
    $("#replyByLabel").textContent = replyDateLabel.toLocaleUpperCase();
  }

  function updateCountdown() {
    const target = new Date(config.dateISO || "2027-07-17T19:00:00+04:00").getTime();
    const diff = Math.max(0, target - Date.now());
    const totalSeconds = Math.floor(diff / 1000);
    const values = {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60
    };
    Object.entries(values).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) element.textContent = id === "days" ? String(value).padStart(3, "0") : String(value).padStart(2, "0");
    });
  }

  function setupReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    items.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
      observer.observe(item);
    });
  }

  function setupScrollProgress() {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      $("#scrollProgress").style.width = `${Math.min(100, Math.max(0, progress))}%`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  async function toggleMusic() {
    if (!music || !musicToggle) return;
    if (music.paused) {
      try {
        await music.play();
        musicToggle.classList.add("is-playing");
        musicToggle.setAttribute("aria-pressed", "true");
        $("#musicState").textContent = t("musicOn");
      } catch (error) {
        showToast(currentLanguage === "ru" ? "Не удалось включить аудио. Проверь файл музыки." : "Չհաջողվեց միացնել երաժշտությունը։ Ստուգիր աուդիո ֆայլը։");
      }
    } else {
      music.pause();
      musicToggle.classList.remove("is-playing");
      musicToggle.setAttribute("aria-pressed", "false");
      $("#musicState").textContent = t("musicOff");
    }
  }

  function makeCalendarFile() {
    const start = new Date(config.dateISO || "2027-07-17T19:00:00+04:00");
    const end = new Date(start.getTime() + 5 * 60 * 60 * 1000);
    const toICS = (date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const esc = (value) => String(value).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
    const lines = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//AFTERGLOW//Birthday Invitation//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
      `UID:afterglow-${Date.now()}@invitation`, `DTSTAMP:${toICS(new Date())}`, `DTSTART:${toICS(start)}`, `DTEND:${toICS(end)}`,
      `SUMMARY:${esc(`${config.name || "ARPI"} turns ${config.age || "25"} · AFTERGLOW`)}`,
      `LOCATION:${esc(config.venue || "The Garden · Yerevan")}, ${esc(config.address || "Yerevan, Armenia")}`,
      `DESCRIPTION:${esc("Birthday celebration invitation · AFTERGLOW")}`,
      "END:VEVENT", "END:VCALENDAR"
    ];
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "afterglow-invitation.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(t("calendarDone"));
  }

  async function shareInvitation() {
    const shareData = { title: document.title, text: currentLanguage === "ru" ? "Приглашение на день рождения AFTERGLOW" : "AFTERGLOW ծննդյան հրավեր", url: window.location.href };
    if (navigator.share) {
      try { await navigator.share(shareData); return; } catch (error) { if (error && error.name === "AbortError") return; }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(t("shareCopied"));
    } catch (error) {
      showToast(t("shareFailed"));
    }
  }

  async function copyAddress() {
    const address = `${config.venue || "The Garden · Yerevan"}, ${config.address || "Yerevan, Armenia"}`;
    try {
      await navigator.clipboard.writeText(address);
      showToast(t("copied"));
    } catch (error) {
      showToast(t("copyFailed"));
    }
  }

  function setupRSVP() {
    const form = $("#rsvpForm");
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      if (!name) {
        $("#formStatus").textContent = t("errorName");
        $("#formStatus").classList.add("is-error");
        return;
      }
      const response = {
        name,
        phone: String(data.get("phone") || "").trim(),
        attendance: String(data.get("attendance") || "yes"),
        guests: Number(data.get("guests") || 1),
        note: String(data.get("note") || "").trim(),
        submittedAt: new Date().toISOString()
      };
      try {
        const key = config.localStorageKey || "afterglow_rsvp";
        const entries = JSON.parse(localStorage.getItem(key) || "[]");
        entries.push(response);
        localStorage.setItem(key, JSON.stringify(entries));
        $("#formStatus").textContent = t("success");
        $("#formStatus").classList.remove("is-error");
        form.reset();
      } catch (error) {
        $("#formStatus").textContent = currentLanguage === "ru" ? "Браузер не разрешил сохранить ответ." : "Բրաուզերը չթույլատրեց պահպանել պատասխանը։";
        $("#formStatus").classList.add("is-error");
      }
    });
  }

  function setupGallery() {
    const dialog = $("#lightbox");
    const image = $("#lightboxImage");
    $$("[data-gallery]").forEach((card) => card.addEventListener("click", () => {
      image.src = card.dataset.gallery;
      image.alt = card.querySelector("img")?.alt || "Gallery image";
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }));
    $("#lightboxClose").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => { image.src = ""; });
  }

  function setupMobileMenu() {
    const toggle = $("#menuToggle");
    const nav = $(".main-nav");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$(".main-nav a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  function init() {
    hydrateEventDetails();
    applyLanguage("hy");
    updateCountdown();
    window.setInterval(updateCountdown, 1000);
    setupReveal();
    setupScrollProgress();
    setupRSVP();
    setupGallery();
    setupMobileMenu();
    musicToggle.addEventListener("click", toggleMusic);
    $("#shareButton").addEventListener("click", shareInvitation);
    $("#copyAddress").addEventListener("click", copyAddress);
    $("#calendarButton").addEventListener("click", makeCalendarFile);
    $$('[data-lang-choice]').forEach((button) => button.addEventListener("click", () => applyLanguage(button.dataset.langChoice)));
    music.addEventListener("ended", () => {
      musicToggle.classList.remove("is-playing");
      musicToggle.setAttribute("aria-pressed", "false");
      $("#musicState").textContent = t("musicOff");
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
