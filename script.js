(() => {
  "use strict";

  const categories = ["Mystery", "Thriller", "Fantasy", "Adventure", "Poetry"];
  const chapter = {
    title: "The 13th Door",
    genre: "Mystery",
    chapterTitle: "Chapter 1: The House That Remembered",
    description: "At 11:47 p.m., the bell rang beneath Blackthorn House. A letter in Eli's handwriting brings Mara back to the place where her brother disappeared.",
    hindi: "रात 11:47 बजे Blackthorn House के नीचे घंटी बजी। Eli की लिखावट में आया एक पत्र Mara को उस जगह वापस बुलाता है जहाँ उसका भाई गायब हुआ था।",
    pages: "10 PAGES",
    pdf: "downloads/The_13th_Door_Chapter_1.pdf"
  };

  const shelves = document.getElementById("shelves");
  const search = document.getElementById("searchInput");
  const filter = document.getElementById("genreFilter");
  const modal = document.getElementById("modalBackdrop");
  const description = document.getElementById("modalDescription");

  if (!shelves || !search || !filter || !modal || !description) {
    console.error("Website setup error: one or more required HTML elements are missing.");
    return;
  }

  function openBook() {
    document.getElementById("modalTitle").textContent = chapter.title;
    document.getElementById("modalGenre").textContent = chapter.genre.toUpperCase();
    document.getElementById("modalAuthor").textContent = "THE IND BOOK PUBLICATIONS";
    document.getElementById("modalMeta").textContent = `CHAPTER 1  ·  ${chapter.pages}`;
    description.textContent = chapter.description;

    const downloadButton = document.getElementById("downloadBtn");
    downloadButton.href = chapter.pdf;
    downloadButton.setAttribute("download", "The_13th_Door_Chapter_1.pdf");
    downloadButton.innerHTML = 'DOWNLOAD CHAPTER 1 <span>↓</span>';
    downloadButton.classList.remove("disabled");
    downloadButton.setAttribute("aria-label", "Download The 13th Door Chapter 1 PDF");

    document.getElementById("downloadNote").textContent = "Chapter 1 · PDF edition";
    document.querySelectorAll(".lang").forEach(button => {
      button.classList.toggle("active", button.dataset.lang === "en");
    });

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  }

  function render() {
    const query = search.value.trim().toLowerCase();
    const selected = filter.value;
    shelves.innerHTML = "";

    categories.forEach(genre => {
      if (selected !== "all" && selected !== genre) return;

      const shelf = document.createElement("section");
      shelf.className = "shelf";
      shelf.innerHTML = `
        <div class="shelf-title">
          <h3>${genre}</h3>
          <span>${genre === "Mystery" ? "01 TITLE" : "COMING SOON"}</span>
        </div>
        <div class="book-grid"></div>
      `;

      const grid = shelf.querySelector(".book-grid");
      const searchableText = `${chapter.title} ${chapter.genre} ${chapter.chapterTitle}`.toLowerCase();

      if (genre === "Mystery" && searchableText.includes(query)) {
        const card = document.createElement("article");
        card.className = "book-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", "Open The 13th Door book details");
        card.innerHTML = `
          <div class="cover c3">
            <small>THE IND BOOK PUBLICATIONS</small>
            <span>THE<br>13TH<br>DOOR</span>
          </div>
          <h4>The 13th Door</h4>
          <p>${chapter.chapterTitle}</p>
          <span class="tag">MYSTERY · ${chapter.pages}</span>
          <button type="button" class="chapter-option">CHAPTER 1 <span>→</span></button>
        `;

        card.addEventListener("click", openBook);
        card.addEventListener("keydown", event => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openBook();
          }
        });
        card.querySelector(".chapter-option").addEventListener("click", event => {
          event.stopPropagation();
          openBook();
        });
        grid.appendChild(card);
      } else {
        const empty = document.createElement("p");
        empty.className = "empty-shelf";
        empty.textContent = genre === "Mystery"
          ? "No matching title found."
          : "No books published in this section yet.";
        shelf.appendChild(empty);
      }

      shelves.appendChild(shelf);
    });
  }

  document.querySelectorAll(".lang").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".lang").forEach(item => {
        item.classList.toggle("active", item === button);
      });
      description.textContent = button.dataset.lang === "hi"
        ? chapter.hindi
        : chapter.description;
    });
  });

  document.getElementById("closeModal")?.addEventListener("click", closeModal);
  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });
  search.addEventListener("input", render);
  filter.addEventListener("change", render);
  document.getElementById("menuBtn")?.addEventListener("click", () => {
    document.querySelector("nav")?.classList.toggle("open");
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });

  render();
})();
