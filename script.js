
const RESPONSE_URL = "https://script.google.com/macros/s/AKfycbxMJW9gps7NxnNPoVuJCRE-Vv3U32mWZN-ZhJuokKLg0-lCZnqn5wbh14Z_r_L0XQ/exec";

document.addEventListener("DOMContentLoaded", () => {
  createGallery();
  setupLetter();
  setupRejectButton();
  setupAcceptButton();
});

/* ارسال پاسخ‌ها به Google Sheets */
function sendResponse(response, date = "انتخاب نشده") {
  const data = {
    response: response,
    date: date
  };

  fetch(RESPONSE_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(data)
  }).catch((error) => {
    console.error("خطا در ارسال پاسخ:", error);
  });
}

/* ساخت گالری عکس‌ها */
function createGallery() {
  const gallery = document.getElementById("galleryGrid");
  const status = document.getElementById("galleryStatus");

  if (!gallery) return;

  gallery.innerHTML = "";

  const captions = [
    "اولین نگاه هامون❤️",
    "اولین بوسه هامون🌷",
    "اولین تولد💕",
    "دومین تولد ❤️",
    "جبه قند من🌹",
    "به وقت شیطونی کردن💕",
    "حتی تو سرد ترین هوا ❤️",
    "بچه های آینده مون💗",
    "همه ی زندگیم❤️"
  ];

  for (let number = 1; number <= 9; number++) {
    const card = document.createElement("article");
    card.className = "photo-card";

    const frame = document.createElement("div");
    frame.className = "photo-frame";

    const placeholder = document.createElement("div");
    placeholder.className = "photo-placeholder";
    placeholder.innerHTML = `
      <span>❤️</span>
      <strong>خاطره‌ی شماره ${number}</strong>
      <small>عکس ${number} رو داخل پوشه images قرار بده</small>
    `;

    const image = document.createElement("img");
    image.src = `images/photo-${String(number).padStart(2, "0")}.jpg`;
    image.alt = `خاطره شماره ${number}`;
    image.loading = "lazy";

    image.addEventListener("load", () => {
      placeholder.style.display = "none";
    });

    image.addEventListener("error", () => {
      image.style.display = "none";
      placeholder.style.display = "flex";
    });

    frame.appendChild(image);
    frame.appendChild(placeholder);

    const caption = document.createElement("p");
    caption.className = "photo-caption";
    caption.textContent = captions[number - 1];

    card.appendChild(frame);
    card.appendChild(caption);
    gallery.appendChild(card);
  }

  if (status) {
    status.textContent = "۹ قاب از خاطره‌های ما ❤️";
  }
}

/* باز و بسته کردن نامه */
function setupLetter() {
  const button = document.getElementById("letterButton");
  const content = document.getElementById("letterContent");

  if (!button || !content) return;

  button.addEventListener("click", () => {
    const isOpening = content.hidden;

    content.hidden = !isOpening;
    button.textContent = isOpening
      ? "بستن نامه ❤️"
      : "باز کردن نامه ❤️";

    button.setAttribute("aria-expanded", String(isOpening));

    if (isOpening) {
      window.setTimeout(() => {
        content.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }, 100);
    }
  });
}

/* دکمه رد کردن */
function setupRejectButton() {
  const button = document.getElementById("rejectButton");

  if (!button) return;

  const messages = [
    "یعنی دیگه منو دوست نداری؟ 🥺",
    "مطمئنی نمی‌خوای یه شانس دیگه بهمون بدی؟ ❤️",
    "نههه! 🥹❤️ هنوز کلی خاطره مونده که باید با هم بسازیم! من که دلم نمیاد داستان قشنگمون همین‌جا تموم بشه... سهند هنوز کلی حرف عاشقانه برای آیلین داره ❤️"
  ];

  let clickCount = 0;
  let responseSent = false;

  button.addEventListener("click", () => {
    if (!responseSent) {
      sendResponse("رد کرد");
      responseSent = true;
    }

    if (clickCount < messages.length) {
      button.textContent = messages[clickCount];
      clickCount++;
    } else {
      button.textContent = "پس یه بار دیگه به عشق‌مون فکر کن 🥺❤️";
    }
  });
}

/* مسیر قبول کردن و انتخاب روز قرار */
function setupAcceptButton() {
  const acceptButton = document.getElementById("acceptButton");
  const choiceButtons = document.getElementById("choiceButtons");
  const acceptFlow = document.getElementById("acceptFlow");
  const loveButton = document.getElementById("loveButton");
  const dateArea = document.getElementById("dateArea");
  const finalMessage = document.getElementById("finalMessage");
  const dateButtons = document.querySelectorAll(".date-button");

  if (
    !acceptButton ||
    !choiceButtons ||
    !acceptFlow ||
    !loveButton ||
    !dateArea ||
    !finalMessage
  ) {
    return;
  }

  acceptButton.addEventListener("click", () => {
    sendResponse("قبول کرد");

    choiceButtons.hidden = true;
    acceptFlow.hidden = false;

    loveButton.textContent = "آره سهند خیلی دوست دارمممم ❤️🥹";
    loveButton.hidden = false;
    dateArea.hidden = true;
    finalMessage.hidden = true;

    loveButton.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });

  const loveMessages = [
    "آره سهند خیلی دوست دارمممم ❤️🥹",
    "عاااشقتمممم 😍❤️",
    "فقط تورو می‌خوامممممم 🥹💗"
  ];

  let loveClickCount = 0;

  loveButton.addEventListener("click", () => {
    loveClickCount++;

    if (loveClickCount < loveMessages.length) {
      loveButton.textContent = loveMessages[loveClickCount];

      loveButton.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.06)" },
          { transform: "scale(1)" }
        ],
        {
          duration: 300,
          easing: "ease-out"
        }
      );

      return;
    }

    loveButton.hidden = true;
    dateArea.hidden = false;

    dateArea.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });

  dateButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedDate = button.dataset.date;

      sendResponse("قبول کرد", selectedDate);

      dateArea.hidden = true;
      finalMessage.textContent =
        `پس قرارمون شد! 🥰 ${selectedDate} منتظرتم نینی قشنگم ❤️ قراره یه خاطره‌ی قشنگ دیگه با هم بسازیم.`;

      finalMessage.hidden = false;

      finalMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    });
  });
}
