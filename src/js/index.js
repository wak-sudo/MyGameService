// MyGameService - Wojciech Kieloch 02/2025

function sendNickname() {
    const nickname = document.getElementById("nickname").value.trim();

    if (!nickname) {
        alert("Provide your nickname!");
        return;
    }

    // We pass the nickname in the URL as a GET parameter
    window.location.href = `roomList.html?nick=${encodeURIComponent(nickname)}`;
}

window.addEventListener('load', function () {
    const input = document.getElementById("nickname");
    input.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
          event.preventDefault();
          document.getElementById("acceptBtn").click();
        }
    });
})