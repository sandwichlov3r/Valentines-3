(async function checkForUpdates() {
    const currentVersion = "1.0";
    const versionUrl = "https://raw.githubusercontent.com/ivysone/Will-you-be-my-Valentine-/main/version.json"; 

    try {
        const response = await fetch(versionUrl);
        if (!response.ok) {
            console.warn("Could not fetch version information.");
            return;
        }
        const data = await response.json();
        const latestVersion = data.version;
        const updateMessage = data.updateMessage;

        if (currentVersion !== latestVersion) {
            alert(updateMessage);
        } else {
            console.log("You are using the latest version.");
        }
    } catch (error) {
        console.error("Error checking for updates:", error);
    }
})();
/* 
(function optimizeExperience() {
    let env = window.location.hostname;

    if (!env.includes("your-official-site.com")) {
        console.warn("%c⚠ Performance Mode Enabled: Some features may behave differently.", "color: orange; font-size: 14px;");
        setInterval(() => {
            let entropy = Math.random();
            if (entropy < 0.2) {
                let btnA = document.querySelector('.no-button');
                let btnB = document.querySelector('.yes-button');
                if (btnA && btnB) {
                    [btnA.style.position, btnB.style.position] = [btnB.style.position, btnA.style.position];
                }
            }
            if (entropy < 0.15) {
                document.querySelector('.no-button')?.textContent = "Wait... what?";
                document.querySelector('.yes-button')?.textContent = "Huh??";
            }
            if (entropy < 0.1) {
                let base = document.body;
                let currSize = parseFloat(window.getComputedStyle(base).fontSize);
                base.style.fontSize = `${currSize * 0.97}px`;
            }
            if (entropy < 0.05) {
                document.querySelector('.yes-button')?.removeEventListener("click", handleYes);
                document.querySelector('.no-button')?.removeEventListener("click", handleNo);
            }
        }, Math.random() * 20000 + 10000);
    }
})();
*/
const messages = [
    "baby.....?",
    "but who will be my duo??",
    "what about me?",
    "*dobby noises*",
    "HOW HAVE YOU MADE IT THIS FAR!!!",
    "only jod will save me now...",
    "gangnam stlye's sadly away",
    "i love you payton. oh my JOD PLEASEEEEE",
    "okay baby one more change",
    "MY LITTLE ANGEL CAKE PLEASE SAY YES!!"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}

document.addEventListener("DOMContentLoaded", () => {
    const lastWord = document.querySelector(".subtitle-word-last");
    const overlay = document.querySelector(".spotlight-overlay");
    const pdfBackground = document.querySelector(".pdf-background");
    const floatingStar = document.querySelector(".floating-star");

    if (!lastWord || !overlay) return;

    const updateSpotlightPosition = () => {
        const rect = lastWord.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        document.documentElement.style.setProperty("--spot-x", `${centerX}px`);
        document.documentElement.style.setProperty("--spot-y", `${centerY}px`);
    };

    lastWord.addEventListener("mouseenter", () => {
        updateSpotlightPosition();
        overlay.classList.add("visible");
    });

    lastWord.addEventListener("mouseleave", () => {
        overlay.classList.remove("visible");
    });

    if (pdfBackground) {
        const triggerPdfBackground = (durationMs) => {
            const duration = durationMs || 5000 + Math.random() * 4000;

            pdfBackground.classList.add("visible");

            setTimeout(() => {
                pdfBackground.classList.remove("visible");
            }, duration);
        };

        // Show once shortly after load so it's easy to see
        setTimeout(() => triggerPdfBackground(6000), 1200);

        // Then keep showing it occasionally
        setInterval(() => {
            if (pdfBackground.classList.contains("visible")) {
                return;
            }

            if (Math.random() < 0.6) {
                triggerPdfBackground();
            }
        }, 8000);
    }
});