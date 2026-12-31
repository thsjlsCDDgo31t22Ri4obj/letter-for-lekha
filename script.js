
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const openButton = document.getElementById("openButton");
const intro = document.getElementById("intro");
const bottomText = document.getElementById("bottomText");

let isOpened = false;

function openLetter() {
    if (isOpened) return;

    isOpened = true;

    // Открываем клапан конверта
    envelope.classList.add("open");

    // Сначала приподнимаем письмо
    letter.classList.add("letter-lift");

    // Даём анимации подъёма начаться
    setTimeout(() => {

        // Переносим письмо в body
        document.body.appendChild(letter);

        // Запускаем плавное увеличение
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                letter.classList.add("letter-open");
            });
        });

    }, 700);

    // Меняем заголовок
    intro.querySelector("h1").textContent = "Для тебя, Лёха ❤️";

    intro.querySelector(".hint").textContent =
        "Одно маленькое послание от меня";

    // Меняем нижнюю надпись
    bottomText.textContent =
        "Надеюсь, это письмо подарит тебе улыбку ✨";

    // Скрываем кнопку
    openButton.textContent = "Письмо открыто ❤️";
    openButton.style.opacity = "0";
    openButton.style.pointerEvents = "none";

    setTimeout(() => {
        openButton.style.display = "none";
    }, 400);
}

// Открытие кнопкой
openButton.addEventListener("click", openLetter);

// Открытие нажатием на конверт
envelope.addEventListener("click", openLetter);
