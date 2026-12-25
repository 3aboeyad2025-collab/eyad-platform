document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainDropdown = document.getElementById("mainDropdown");
  const langToggle = document.getElementById("langToggle");
  const langLabel = document.getElementById("langLabel");

  let currentLang = localStorage.getItem("eyad_lang") || "ar";
  let currentGradeId = localStorage.getItem("eyad_grade") || "prep1";
  let currentSlideIdx = 0;

  const SOCIAL_ICONS = {
    youtube: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M19.6 6.8a4.8 4.8 0 0 1-2.9-1 4.8 4.8 0 0 1-1.9-3.1h-3.1v13.2a2.9 2.9 0 0 1-2.9 2.9 2.9 2.9 0 0 1-2.9-2.9 2.9 2.9 0 0 1 3.5-2.8V9.9a6 6 0 0 0-.6 0A6 6 0 0 0 0 15.9a6 6 0 0 0 6 6 6 6 0 0 0 6-6V9.7a7.9 7.9 0 0 0 4.6 1.5V8.1c-.4 0-.7 0-1-.1v-1.2Z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.5H7.9v3.2h2.7V22h2.9Z"/></svg>`,
    info: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`
  };

  // دالة فتح وإغلاق نافذة المعلومات المختصرة في الفوتر
  function openInfoModal(data) {
    let modal = document.getElementById("eyadInfoModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "eyadInfoModal";
      modal.className = "info-modal-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      document.body.appendChild(modal);

      modal.addEventListener("click", (e) => {
        if (e.target === modal || e.target.closest("[data-close-info]")) {
          modal.classList.remove("open");
        }
      });
    }

      Modal.innerHTML = `
      <div class="info-modal-card">
        <h3>${data.infoModalTitle || ""}</h3>
        <p>${data.infoModalBody || ""}</p>
        <button type="button" class="info-close-btn" data-close-info="true">${data.infoModalClose || ""}</button>
      </div>
    `;
    modal.classList.add("open");
  }

  if (menuToggle && mainDropdown) {
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = mainDropdown.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!mainDropdown.contains(e.target) && !menuToggle.contains(e.target)) {
        mainDropdown.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // دالة توحيد صيغة إجابات الرياضيات (تحويل الأرقام العربية وإزالة المسافات)
  function normalizeMathAnswer(val) {
    const arabicDigits = "0123456789";
    return String(val || "")
      .trim()
      .replace(/[0-9]/g, (d) => String(arabicDigits.indexOf(d)))
      .replace(/\s+/g, "")
      .toLowerCase();
  }

  // دالة عرض مسار الرياضيات وتبويبات الصفوف والتجارب التفاعلية
  function renderMathCourse(data) {
    const container = document.getElementById("mathPartsContainer");
    if (!container || !data.mathCourse || !Array.isArray(data.mathCourse.grades)) return;

    const course = data.mathCourse;
    const grades = course.grades;
    if (grades.length === 0) return;

    let activeGrade = grades.find((g) => g.id === currentGradeId);
    if (!activeGrade) {
      activeGrade = grades[0];
      currentGradeId = activeGrade.id;
    }

    const tabsHtml = `
      <div class="grade-tabs-wrapper">
        <span class="grade-tabs-label">${course.gradesLabel || ""}</span>
        <div class="grade-tabs-bar" role="tablist">
          ${grades
            .map(
              (g) => `
              <button
                type="button"
                role="tab"
                class="grade-tab-btn ${g.id === activeGrade.id ? "active" : ""}"
                aria-selected="${g.id === activeGrade.id}"
                data-select-grade="${g.id}"
              >
                ${g.shortTitle || g.title}
              </button>
            `
            )
            .join("")}
        </div>
      </div>
    `;

    container.innerHTML = `
      <section class="math-grade-block">
        ${tabsHtml}

        <div class="math-grade-header">
          <span class="math-badge">${course.badge || ""}</span>
          <h2>${activeGrade.title || ""}</h2>
          <p>${activeGrade.subtitle || ""}</p>
        </div>

        <div class="math-labs-list">
          ${activeGrade.lessons
            .map(
              (lesson, idx) => `
              <article class="math-lab-card" data-lesson-idx="${idx}">
                <div class="lab-top">
                  <span class="lab-level">${lesson.level || ""}</span>
                  <h3>${lesson.title || ""}</h3>
                </div>

                <div class="lab-rule-box">
                  <p>${lesson.rule || ""}</p>
                </div>

                <div class="lab-controls">
                  <button type="button" class="lab-btn-secondary" data-toggle-hint="${idx}">
                    ${course.hintBtn || "Hint"}
                  </button>
                  <button type="button" class="lab-btn-secondary" data-next-step="${idx}">
                    ${course.stepsBtn || "Next Step"}
                  </button>
                </div>

                <div class="lab-hint-box" id="hint-${idx}" hidden>
                  ${lesson.hint || ""}
                </div>

                <ol class="lab-steps-list" id="steps-${idx}">
                  ${(lesson.steps || [])
                    .map((st, sIdx) => `<li class="lab-step-item" data-step="${sIdx}" hidden>${st}</li>`)
                    .join("")}
                </ol>

                <div class="lab-practice-box">
                  <p class="lab-question">${lesson.question || ""}</p>
                  <div class="lab-answer-row">
                    ${
                      Array.isArray(lesson.options) && lesson.options.length > 0
                        ? `
                          <div class="lab-options-grid" id="options-${idx}" role="radiogroup">
                            ${lesson.options
                              .map((opt, oIdx) => {
                                const text = typeof opt === "string" ? opt : (opt.text || "");
                                return `
                                  <button
                                    type="button"
                                    class="lab-option-btn"
                                    data-option-idx="${oIdx}"
                                    aria-pressed="false"
                                  >
                                    ${text}
                                  </button>
                                `;
                              })
                              .join("")}
                          </div>
                          <button type="button" class="lab-btn-primary" data-check-answer="${idx}">
                            ${course.checkBtn || "Check"}
                          </button>
                        `
                        : `
                          <input type="text" class="lab-input" id="input-${idx}" placeholder="${course.inputPlaceholder || ""}" autocomplete="off">
                          <button type="button" class="lab-btn-primary" data-check-answer="${idx}">
                            ${course.checkBtn || "Check"}
                          </button>
                        `
                    }
                  </div>
                  <p class="lab-feedback" id="feedback-${idx}" aria-live="polite"></p>
                </div>
              </article>
            `
            )
            .join("")}
        </div>
      </section>
    `;

    // تفعيل أزرار التنقل بين الصفوف الثلاثة
    container.querySelectorAll("[data-select-grade]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const selectedId = btn.getAttribute("data-select-grade");
        if (selectedId && selectedId !== currentGradeId) {
          currentGradeId = selectedId;
          localStorage.setItem("eyad_grade", currentGradeId);
          renderMathCourse(data);
        }
      });
    });

    // تفعيل التلميحات والخطوات والتحقق من الإجابة لكل درس
    activeGrade.lessons.forEach((lesson, idx) => {
      const hintBtn = container.querySelector(`[data-toggle-hint="${idx}"]`);
      const hintBox = document.getElementById(`hint-${idx}`);
      if (hintBtn && hintBox) {
        hintBtn.addEventListener("click", () => {
          hintBox.hidden = !hintBox.hidden;
        });
      }

      const stepBtn = container.querySelector(`[data-next-step="${idx}"]`);
      const stepsList = document.getElementById(`steps-${idx}`);
      if (stepBtn && stepsList) {
        let revealed = 0;
        const stepItems = stepsList.querySelectorAll(".lab-step-item");
        stepBtn.addEventListener("click", () => {
          if (revealed < stepItems.length) {
            stepItems[revealed].hidden = false;
            revealed += 1;
          }
          if (revealed >= stepItems.length) {
            stepBtn.disabled = true;
          }
        });
      }

      const checkBtn = container.querySelector(`[data-check-answer="${idx}"]`);
      const inputEl = document.getElementById(`input-${idx}`);
      const optionsBox = document.getElementById(`options-${idx}`);
      const feedbackEl = document.getElementById(`feedback-${idx}`);
      let selectedOptionIndex = null;

      if (optionsBox && Array.isArray(lesson.options)) {
        const optionButtons = optionsBox.querySelectorAll(".lab-option-btn");
        optionButtons.forEach((btn) => {
          btn.addEventListener("click", () => {
            selectedOptionIndex = Number(btn.getAttribute("data-option-idx"));
            optionButtons.forEach((b) => {
              b.classList.remove("is-selected");
              b.setAttribute("aria-pressed", "false");
            });
            btn.classList.add("is-selected");
            btn.setAttribute("aria-pressed", "true");
          });
        });
      }

      if (checkBtn && feedbackEl) {
        const validate = () => {
          let isCorrect = false;

          if (optionsBox && Array.isArray(lesson.options) && lesson.options.length > 0) {
            if (selectedOptionIndex === null) return;
            const chosen = lesson.options[selectedOptionIndex];
            const chosenText = typeof chosen === "string" ? chosen : (chosen.text || "");
            isCorrect =
              typeof chosen === "object" && chosen !== null && "isCorrect" in chosen
                ? Boolean(chosen.isCorrect)
                : normalizeMathAnswer(chosenText) === normalizeMathAnswer(lesson.answer);
          } else if (inputEl) {
            const userVal = normalizeMathAnswer(inputEl.value);
            const expectedVal = normalizeMathAnswer(lesson.answer);
            if (!userVal) return;
            isCorrect = userVal === expectedVal;
          }

          if (isCorrect) {
            feedbackEl.textContent = course.correctMsg || "Correct!";
            feedbackEl.className = "lab-feedback is-correct";
          } else {
            feedbackEl.textContent = course.wrongMsg || "Try again.";
            feedbackEl.className = "lab-feedback is-wrong";
          }
        };

        checkBtn.addEventListener("click", validate);
        if (inputEl) {
          inputEl.addEventListener("keydown", (e) => {
            if (e.key === "Enter") validate();
          });
        }
      }
    });
  }

  // دالة عرض الشرائح التقديمية الدينية من ملف pages/slides-data.js
  function renderReligiousSlides(lang) {
    const container = document.getElementById("religiousSlidesContainer");
    const slidesRoot =
      typeof EYAD_SLIDES_DATA !== "undefined" && EYAD_SLIDES_DATA[lang]
        ? EYAD_SLIDES_DATA[lang]
        : null;

    if (!container || !slidesRoot || !Array.isArray(slidesRoot.slides) || slidesRoot.slides.length === 0) {
      return;
    }

    const slides = slidesRoot.slides;
    currentSlideIdx = ((currentSlideIdx % slides.length) + slides.length) % slides.length;
    const current = slides[currentSlideIdx];

    container.innerHTML = `
      <div class="slides-header">
        <h2>${slidesRoot.sectionTitle || ""}</h2>
        <p>${slidesRoot.sectionSubtitle || ""}</p>
      </div>

      <div class="slide-stage" id="slideStage">
        <img src="${current.src}" alt="${current.title || ""}" class="slide-image">
      </div>

      <div class="slide-toolbar">
        <button type="button" class="slide-nav-btn" id="prevSlideBtn">${slidesRoot.prevBtn || "Prev"}</button>
        <span class="slide-counter" id="slideCounter">${slidesRoot.slideCounterPrefix || ""} ${currentSlideIdx + 1} / ${slides.length}</span>
        <button type="button" class="slide-nav-btn" id="nextSlideBtn">${slidesRoot.nextBtn || "Next"}</button>
      </div>
    `;

    const prevBtn = document.getElementById("prevSlideBtn");
    const nextBtn = document.getElementById("nextSlideBtn");
    const stage = document.getElementById("slideStage");

    const goNext = () => {
      currentSlideIdx = (currentSlideIdx + 1) % slides.length;
      renderReligiousSlides(lang);
    };

    const goPrev = () => {
      currentSlideIdx = (currentSlideIdx - 1 + slides.length) % slides.length;
      renderReligiousSlides(lang);
    };

    if (prevBtn) prevBtn.addEventListener("click", goPrev);
    if (nextBtn) nextBtn.addEventListener("click", goNext);
    if (stage) stage.addEventListener("click", goNext);
  }

  // دالة تحديث لغة واتجاه الصفحة والقوائم والروابط الاجتماعية والشرائح
  function renderLanguage(lang) {
    const data = typeof EYAD_DATA !== "undefined" ? EYAD_DATA[lang] : null;
    if (!data) return;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    if (langLabel) {
      langLabel.textContent = data.nextLangLabel;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && data[key] !== undefined) {
        el.textContent = data[key];
      }
    });

    // تحديث بطاقة الصفحة الرئيسية الثابتة في حال عدم وجود data-i18n عليها
    const heroCard = document.querySelector(".hero-card, .home-card, main .card");
    if (heroCard) {
      const h1 = heroCard.querySelector("h1, h2");
      const sub = heroCard.querySelector("p");
      const btn = heroCard.querySelector("a.btn, a.hero-btn, a, button");
      if (h1 && !h1.hasAttribute("data-i18n") && data.heroTitle) {
        h1.textContent = data.heroTitle;
      }
      if (sub && !sub.hasAttribute("data-i18n") && data.heroSubtitle) {
        sub.textContent = data.heroSubtitle;
      }
      if (btn && !btn.hasAttribute("data-i18n") && data.heroMathBtn) {
        btn.textContent = data.heroMathBtn;
      }
    }

    const navContainer = document.getElementById("navLinksContainer");
    if (navContainer && Array.isArray(data.navLinks)) {
      const currentPath = window.location.pathname.toLowerCase();
      const isInsidePages =
        currentPath.includes("pages/") ||
        currentPath.endsWith("/math.html") ||
        currentPath.endsWith("math.html");

      navContainer.innerHTML = data.navLinks
        .map((item) => {
          let targetHref = item.href;
          if (isInsidePages && targetHref.startsWith("pages/")) {
            targetHref = targetHref.replace(/^pages\//, "");
          }
          return `
            <li>
              <a href="${targetHref}">
                <span>${item.icon || ""}</span>
                <span>${item.label || ""}</span>
              </a>
            </li>
          `;
        })
        .join("");

      navContainer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          if (mainDropdown && menuToggle) {
            mainDropdown.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
          }
        });
      });
    }

    renderMathCourse(data);
    renderReligiousSlides(lang);

    const socialContainer = document.getElementById("socialLinks");
    if (socialContainer && Array.isArray(data.socialLinks)) {
      socialContainer.innerHTML = data.socialLinks
        .map((item) => {
          const iconSvg = SOCIAL_ICONS[item.id] || "";
          const isExternal = item.type !== "info" && item.href && item.href.startsWith("http");
          const extraAttrs =
            item.type === "info"
              ? ` data-info-trigger="true"`
              : isExternal
                ? ` target="_blank" rel="noopener noreferrer"`
                : "";
          return `
            <a href="${item.href || "#"}" class="social-link social-${item.id}" aria-label="${item.name}" title="${item.name}"${extraAttrs}>
              ${iconSvg}
            </a>
          `;
        })
        .join("");

      const infoBtn = socialContainer.querySelector('[data-info-trigger="true"]');
      if (infoBtn) {
        infoBtn.addEventListener("click", (e) => {
          e.preventDefault();
          openInfoModal(data);
        });
      }
    }
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      currentLang = currentLang === "ar" ? "en" : "ar";
      localStorage.setItem("eyad_lang", currentLang);
      renderLanguage(currentLang);
    });
  }

  renderLanguage(currentLang);
});
ment.getElementById(`options-${idx}`);
      const feedbackEl = document.getElementById(`feedback-${idx}`);
      let selectedOptionIndex = null;

      if (optionsBox && Array.isArray(lesson.options)) {
        const optionButtons = optionsBox.querySelectorAll(".lab-option-btn");
        optionButtons.forEach((btn) => {
          btn.addEventListener("click", () => {
            selectedOptionIndex = Number(btn.getAttribute("data-option-idx"));
            optionButtons.forEach((b) => {
              b.classList.remove("is-selected");
              b.setAttribute("aria-pressed", "false");
            });
            btn.classList.add("is-selected");
            btn.setAttribute("aria-pressed", "true");
          });
        });
      }

      if (checkBtn && feedbackEl) {
        const validate = () => {
          let isCorrect = false;

          if (optionsBox && Array.isArray(lesson.options) && lesson.options.length > 0) {
            if (selectedOptionIndex === null) return;
            const chosen = lesson.options[selectedOptionIndex];
            const chosenText = typeof chosen === "string" ? chosen : (chosen.text || "");
            isCorrect =
              typeof chosen === "object" && chosen !== null && "isCorrect" in chosen
                ? Boolean(chosen.isCorrect)
                : normalizeMathAnswer(chosenText) === normalizeMathAnswer(lesson.answer);
          } else if (inputEl) {
            const userVal = normalizeMathAnswer(inputEl.value);
            const expectedVal = normalizeMathAnswer(lesson.answer);
            if (!userVal) return;
            isCorrect = userVal === expectedVal;
          }

          if (isCorrect) {
            feedbackEl.textContent = course.correctMsg || "Correct!";
            feedbackEl.className = "lab-feedback is-correct";
          } else {
            feedbackEl.textContent = course.wrongMsg || "Try again.";
            feedbackEl.className = "lab-feedback is-wrong";
          }
        };

        checkBtn.addEventListener("click", validate);
        if (inputEl) {
          inputEl.addEventListener("keydown", (e) => {
            if (e.key === "Enter") validate();
          });
        }
      }
    });
  }

  // دالة عرض الشرائح التقديمية الدينية من ملف pages/slides-data.js
  function renderReligiousSlides(lang) {
    const container = document.getElementById("religiousSlidesContainer");
    const slidesRoot =
      typeof EYAD_SLIDES_DATA !== "undefined" && EYAD_SLIDES_DATA[lang]
        ? EYAD_SLIDES_DATA[lang]
        : null;

    if (!container || !slidesRoot || !Array.isArray(slidesRoot.slides) || slidesRoot.slides.length === 0) {
      return;
    }

    const slides = slidesRoot.slides;
    currentSlideIdx = ((currentSlideIdx % slides.length) + slides.length) % slides.length;
    const current = slides[currentSlideIdx];

    container.innerHTML = `
      <div class="slides-header">
        <h2>${slidesRoot.sectionTitle || ""}</h2>
        <p>${slidesRoot.sectionSubtitle || ""}</p>
      </div>

      <div class="slide-stage" id="slideStage">
        <img src="${current.src}" alt="${current.title || ""}" class="slide-image">
      </div>

      <div class="slide-toolbar">
        <button type="button" class="slide-nav-btn" id="prevSlideBtn">${slidesRoot.prevBtn || "Prev"}</button>
        <span class="slide-counter" id="slideCounter">${slidesRoot.slideCounterPrefix || ""} ${currentSlideIdx + 1} / ${slides.length}</span>
        <button type="button" class="slide-nav-btn" id="nextSlideBtn">${slidesRoot.nextBtn || "Next"}</button>
      </div>
    `;

    const prevBtn = document.getElementById("prevSlideBtn");
    const nextBtn = document.getElementById("nextSlideBtn");
    const stage = document.getElementById("slideStage");

    const goNext = () => {
      currentSlideIdx = (currentSlideIdx + 1) % slides.length;
      renderReligiousSlides(lang);
    };

    const goPrev = () => {
      currentSlideIdx = (currentSlideIdx - 1 + slides.length) % slides.length;
      renderReligiousSlides(lang);
    };

    if (prevBtn) prevBtn.addEventListener("click", goPrev);
    if (nextBtn) nextBtn.addEventListener("click", goNext);
    if (stage) stage.addEventListener("click", goNext);
  }

  // دالة تحديث لغة واتجاه الصفحة والقوائم والروابط الاجتماعية والشرائح
  function renderLanguage(lang) {
    const data = typeof EYAD_DATA !== "undefined" ? EYAD_DATA[lang] : null;
    if (!data) return;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    if (langLabel) {
      langLabel.textContent = data.nextLangLabel;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && data[key] !== undefined) {
        el.textContent = data[key];
      }
    });

    // تحديث بطاقة الصفحة الرئيسية الثابتة في حال عدم وجود data-i18n عليها
    const heroCard = document.querySelector(".hero-card, .home-card, main .card");
    if (heroCard) {
      const h1 = heroCard.querySelector("h1, h2");
      const sub = heroCard.querySelector("p");
      const btn = heroCard.querySelector("a.btn, a.hero-btn, a, button");
      if (h1 && !h1.hasAttribute("data-i18n") && data.heroTitle) {
        h1.textContent = data.heroTitle;
      }
      if (sub && !sub.hasAttribute("data-i18n") && data.heroSubtitle) {
        sub.textContent = data.heroSubtitle;
      }
      if (btn && !btn.hasAttribute("data-i18n") && data.heroMathBtn) {
        btn.textContent = data.heroMathBtn;
      }
    }

    const navContainer = document.getElementById("navLinksContainer");
    if (navContainer && Array.isArray(data.navLinks)) {
      const currentPath = window.location.pathname.toLowerCase();
      const isInsidePages =
        currentPath.includes("pages/") ||
        currentPath.endsWith("/math.html") ||
        currentPath.endsWith("math.html");

      navContainer.innerHTML = data.navLinks
        .map((item) => {
          let targetHref = item.href;
          if (isInsidePages && targetHref.startsWith("pages/")) {
            targetHref = targetHref.replace(/^pages\//, "");
          }
          return `
            <li>
              <a href="${targetHref}">
                <span>${item.icon || ""}</span>
                <span>${item.label || ""}</span>
              </a>
            </li>
          `;
        })
        .join("");

      navContainer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          if (mainDropdown && menuToggle) {
            mainDropdown.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
          }
        });
      });
    }

    renderMathCourse(data);
    renderReligiousSlides(lang);

    const socialContainer = document.getElementById("socialLinks");
    if (socialContainer && Array.isArray(data.socialLinks)) {
      socialContainer.innerHTML = data.socialLinks
        .map((item) => {
          const iconSvg = SOCIAL_ICONS[item.id] || "";
          const isExternal = item.type !== "info" && item.href && item.href.startsWith("http");
          const extraAttrs =
            item.type === "info"
              ? ` data-info-trigger="true"`
              : isExternal
                ? ` target="_blank" rel="noopener noreferrer"`
                : "";
          return `
            <a href="${item.href || "#"}" class="social-link social-${item.id}" aria-label="${item.name}" title="${item.name}"${extraAttrs}>
              ${iconSvg}
            </a>
          `;
        })
        .join("");

      const infoBtn = socialContainer.querySelector('[data-info-trigger="true"]');
      if (infoBtn) {
        infoBtn.addEventListener("click", (e) => {
          e.preventDefault();
          openInfoModal(data);
        });
      }
    }
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      currentLang = currentLang === "ar" ? "en" : "ar";
      localStorage.setItem("eyad_lang", currentLang);
      renderLanguage(currentLang);
    });
  }

  renderLanguage(currentLang);
});
