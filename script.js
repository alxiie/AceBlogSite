/* =========================================
   ANONYMOUS MESSAGE
========================================= */

function sendAnonymousMessage() {

    const textarea = document.getElementById("anonymousMessage");
    const message = textarea.value.trim();

    if (message === "") {
        alert("Write something first! 🌸");
        return;
    }

    // Get existing messages
    let messages = JSON.parse(localStorage.getItem("anonymousMessages")) || [];

    // Add the new message
    messages.push({
        text: message,
        date: new Date().toLocaleString()
    });

    // Save messages
    localStorage.setItem("anonymousMessages", JSON.stringify(messages));

    alert(
        "Your anonymous message has been sent! 💌\n\n" +
        "Message:\n" +
        message
    );

    // Clear textarea
    textarea.value = "";

    // Refresh displayed messages
    displayAnonymousMessages();
}

function displayAnonymousMessages() {

    const container = document.getElementById("messages-container");

    if (!container) return;

    const messages =
        JSON.parse(localStorage.getItem("anonymousMessages")) || [];

    container.innerHTML = "";

    if (messages.length === 0) {
        container.innerHTML =
            '<p class="no-messages">No anonymous messages yet... 💌</p>';

        return;
    }

    messages.forEach((message) => {

        const messageElement = document.createElement("div");

        messageElement.className = "anonymous-message";

        messageElement.innerHTML = `
            <p>${escapeHTML(message.text)}</p>
            <small>${message.date}</small>
        `;

        container.appendChild(messageElement);
    });
}

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


/* =========================================
   UNDO
========================================= */

function undoMessage() {

    const textarea =
        document.getElementById("anonymousMessage");

    textarea.value = "";

    textarea.focus();
}


/* =========================================
   TEXT COLOR
========================================= */

function changeColor() {

    const textarea =
        document.getElementById("anonymousMessage");

    const colors = [
        "#705849",
        "#9b5d73",
        "#805b4b",
        "#6b6b8d",
        "#806050"
    ];

    const randomColor =
        colors[Math.floor(Math.random() * colors.length)];

    textarea.style.color = randomColor;
}


/* =========================================
   TEXT SIZE
========================================= */

const slider =
    document.getElementById("sizeSlider");

slider.addEventListener("input", function () {

    const size =
        12 + (this.value / 100) * 10;

    document.getElementById(
        "anonymousMessage"
    ).style.fontSize = size + "px";

});


/* =========================================
MUSIC PLAYER
========================================= */

/* =========================================
BGM PLAYER
========================================= */

const bgm = document.getElementById("bgm");
const bgmButton = document.getElementById("bgmButton");

// Set BGM volume
bgm.volume = 0.10;

function toggleBGM(event) {

    event.preventDefault();
    event.stopPropagation();

    if (bgm.paused) {

        bgm.play()
            .then(() => {
                bgmButton.textContent = "❚❚";
            })
            .catch((error) => {
                console.error("BGM could not play:", error);
            });

    } else {

        bgm.pause();
        bgmButton.textContent = "▶";

    }
}

// Try to autoplay the BGM
window.addEventListener("load", () => {

    bgm.play()
        .then(() => {
            bgmButton.textContent = "❚❚";
        })
        .catch(() => {
            console.log("Autoplay was blocked. Click the BGM button to start.");
        });

});

/* =========================================
   SMALL MESSAGE
========================================= */

function showMessage(message) {

    alert(message);

}

/*==========================================
   DISCORD LINK MESSAGE
========================================= */

function copyDiscord(event) {
    event.preventDefault();

    navigator.clipboard.writeText("Alxcii_e");

    alert("Discord username copied! ♡");
}

window.addEventListener("DOMContentLoaded", () => {
    displayAnonymousMessages();
});