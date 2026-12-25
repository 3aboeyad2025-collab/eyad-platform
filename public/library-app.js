document.addEventListener("DOMContentLoaded", () => {
  const booksCard = document.getElementById("openBooksModal");
  const bookletsCard = document.getElementById("openBookletsModal");
  const booksTitleEl = document.getElementById("booksCardTitle");
  const bookletsTitleEl = document.getElementById("bookletsCardTitle");

  const modalBackdrop = document.getElementById("libModalBackdrop");
  const modalTitle = document.getElementById("libModalTitle");
  const modalBody = document.getElementById("libModalBody");
  const modalClose = document.getElementById("libModalClose");

  const langToggle = document.getElementById("langToggle");

  function getCurrentLang() {
    return localStorage.getItem("eyad_lang") || document.documentElement.lang || "ar";
  }

  function updateCardTitles() {
    const lang = getCurrentLang();
    const lib = typeof LIBRARY_DATA !== "undefined" ? LIBRARY_DATA[lang] : null;
    if (!lib) return;

    if (booksTitleEl) booksTitleEl.textContent = lib.booksTitle;
    if (bookletsTitleEl) bookletsTitleEl.textContent = lib.bookletsTitle;
  }

  function openCategory(type) {
    const lang = getCurrentLang();
    const lib = typeof LIBRARY_DATA !== "undefined" ? LIBRARY_DATA[lang] : null;
    if (!lib || !modalBackdrop || !modalTitle || !modalBody) return;

    const isBooks = type === "books";
    const items = isBooks ? lib.books : lib.booklets;
    modalTitle.textContent = isBooks ? lib.booksTitle : lib.bookletsTitle;

    if (!Array.isArray(items) || items.length === 0) {
      modalBody.innerHTML = `<p class="lib-empty-msg">${lib.emptyText}</p>`;
    } else {
      modalBody.innerHTML = `
        <ul class="lib-links-list">
          ${items
            .map(
              (item) => `
              <li>
                <a href="${item.url}" target="_blank" rel="noopener noreferrer">
                  <span class="lib-item-title">${item.title}</span>
                  <span class="lib-item-btn">${lib.openFileText}</span>
                </a>
              </li>
            `
            )
            .join("")}
        </ul>
      `;
    }

    modalBackdrop.hidden = false;
  }

  function closeModal() {
    if (modalBackdrop) modalBackdrop.hidden = true;
  }

  if (booksCard) {
    booksCard.addEventListener("click", () => openCategory("books"));
  }

  if (bookletsCard) {
    bookletsCard.addEventListener("click", () => openCategory("booklets"));
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      setTimeout(updateCardTitles, 50);
    });
  }

  updateCardTitles();
});

