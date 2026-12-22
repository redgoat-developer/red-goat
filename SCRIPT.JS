const registrationForm = document.querySelector("#registrationForm");

if (registrationForm) {
  const formStatus = document.querySelector("#formStatus");

  registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent =
      "This demo form is not connected to a submission service. Please contact the school to complete your application.";
  });
}

const musicList = document.querySelector("#musicList");

if (musicList) {
  const musicCards = [...musicList.querySelectorAll(".music-card")];
  const searchInput = document.querySelector("#musicSearch");
  const categoryButtons = document.querySelectorAll("[data-category-filter]");
  const mainAudio = document.querySelector("#mainAudio");
  const nowPlaying = document.querySelector("#nowPlaying");
  const musicStatus = document.querySelector("#musicStatus");
  let selectedCategory = "All";
  let searchTerm = "";

  function filterMusic() {
    musicCards.forEach((card) => {
      const matchesCategory =
        selectedCategory === "All" ||
        card.dataset.category === selectedCategory;
      const matchesSearch = card.textContent.toLowerCase().includes(searchTerm);

      card.hidden = !matchesCategory || !matchesSearch;
    });
  }

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.categoryFilter;

      categoryButtons.forEach((categoryButton) => {
        categoryButton.setAttribute(
          "aria-pressed",
          String(categoryButton === button),
        );
      });

      filterMusic();
    });
  });

  searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value.trim().toLowerCase();
    filterMusic();
  });

  musicList.addEventListener("click", (event) => {
    const playButton = event.target.closest("[data-play-song]");

    if (!playButton) {
      return;
    }

    const card = playButton.closest(".music-card");
    const songAudio = card.querySelector("audio");
    const source = songAudio.getAttribute("src");

    if (!source) {
      musicStatus.textContent =
        "Add an MP3 file for this track before playing it.";
      return;
    }

    mainAudio.src = source;
    nowPlaying.textContent = card.querySelector("h3").textContent;
    musicStatus.textContent = "";
    mainAudio.play().catch(() => {
      musicStatus.textContent =
        "This track is not available yet. Add the MP3 file to the music folder.";
    });
  });
}
