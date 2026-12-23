const params = new URLSearchParams(window.location.search);
const player = new URLSearchParams(window.location.search).get("player");

if (player) {
    document.querySelectorAll(".player-name").forEach((el) => {
        el.textContent = el.closest("h1") ? `${player}'s` : player;
    });
    document.title = `${player}'s KatLibz`;
}


document.querySelector(`[data-player="${player}"]`).hidden = false;
