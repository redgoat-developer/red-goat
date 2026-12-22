
const mainAudio = document.getElementById("mainAudio");
const nowPlaying = document.getElementById("nowPlaying");

function playSong(button) {
    const card = button.closest(".music-card");
    const audio = card.querySelector("audio");

    mainAudio.src = audio.getAttribute("src");
    nowPlaying.textContent = card.querySelector("h3").textContent;

    mainAudio.load();

    mainAudio.play().catch(() => {
        alert("Music file not found. Please check the MP3 file.");
    });
}

function filterMusic(category) {
    document.querySelectorAll(".music-card").forEach(card => {
        card.style.display =
            category === "All" ||
            card.dataset.category === category
            ? "block" : "none";
    });
}

document.getElementById("musicSearch").addEventListener("input", function() {
    const search = this.value.toLowerCase();

    document.querySelectorAll(".music-card").forEach(card => {
        card.style.display =
            card.textContent.toLowerCase().includes(search)
            ? "block" : "none";
    });
});

function searchMusic() {
    const searchInput = document.getElementById("musicSearch");
    const message = document.getElementById("searchMessage");

    const songName = searchInput.value.trim();

    if (songName === "") {
        message.textContent = "Please enter a song name.";
        return;
    }

    const youtubeSearch =
        "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(songName);

    window.open(youtubeSearch, "_blank");

    message.textContent = "Opening YouTube search...";
}

function openGenre(genre) {
    const youtubeSearch =
        "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(genre + " music");

    window.open(youtubeSearch, "_blank");
}

function searchArtist(artist) {
    const youtubeSearch =
        "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(artist + " official songs");

    window.open(youtubeSearch, "_blank");
}
