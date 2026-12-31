
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const openButton = document.getElementById("openButton");
const intro = document.getElementById("intro");
const bottomText = document.getElementById("bottomText");

let isOpened = false;

function openLetter() {
    if (isOpened) return;

    isOpened = true;

    document.body.appendChild(letter);
    envelope.classList.add("open");
    letter.classList.add("letter-open");

    intro.querySelector("h1").textContent = "Для тебя, Лёха ❤️";
    intro.querySelector(".hint").textContent =
        "Одно маленькое послание от меня";

    bottomText.textContent =
        "Надеюсь, это письмо подарит тебе улыбку ✨";

    openButton.textContent = "Письмо открыто ❤️";
    openButton.style.opacity = "0";
    openButton.style.pointerEvents = "none";

    setTimeout(() => {
        openButton.style.display = "none";
    }, 400);
}

openButton.addEventListener("click", openLetter);
envelope.addEventListener("click", openLetter);

