
document.querySelectorAll(".audio-player").forEach(player => {

    const audio = player.querySelector("audio");
    const playButton = player.querySelector(".audio-play");
    const progress = player.querySelector(".audio-progress");
    const currentTime = player.querySelector(".audio-current");
    const duration = player.querySelector(".audio-duration");

    function formatTime(seconds) {
        if (!Number.isFinite(seconds)) return "0:00";

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
    }

    function updateProgress() {
        if (!Number.isFinite(audio.duration)) return;

        progress.value = (audio.currentTime / audio.duration) * 1000;

        currentTime.textContent = formatTime(audio.currentTime);
    }

    function updatePlayButton() {
        playButton.textContent = audio.paused ? "▶" : "Ⅱ";
        playButton.setAttribute(
            "aria-label",
            audio.paused ? "Play audio" : "Pause audio"
        );
    }

    playButton.addEventListener("click", () => {
        if (audio.paused) {
            audio.play().catch(error => {
                console.error("Audio playback failed:", error);
            });
        } else {
            audio.pause();
        }
    });

    audio.addEventListener("loadedmetadata", () => {
        duration.textContent = formatTime(audio.duration);
    });

    audio.addEventListener("timeupdate", updateProgress);

    audio.addEventListener("play", updatePlayButton);
    audio.addEventListener("pause", updatePlayButton);

    audio.addEventListener("ended", () => {
        progress.value = 0;
        currentTime.textContent = "0:00";
        updatePlayButton();
    });

    progress.addEventListener("input", () => {
        if (Number.isFinite(audio.duration)) {
            audio.currentTime =
                (progress.value / 1000) * audio.duration;
        }
    });

});
