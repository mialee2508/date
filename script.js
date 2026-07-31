const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const container = document.querySelector(".container");

const calendarSection = document.getElementById("calendarSection");
const successMessage = document.getElementById("successMessage");

const confirmBtn = document.getElementById("confirmBtn");

const appointment = document.getElementById("appointment");


// El botón "No" se escapa
noBtn.addEventListener("mouseenter", moveButton);

function moveButton() {

    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}


// Si acepta ❤️
yesBtn.addEventListener("click", () => {

    container.style.display = "none";

    calendarSection.classList.remove("hidden");

});


// Confirmar
confirmBtn.addEventListener("click", () => {

    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    if (!date || !time) {
        alert("Escoge una fecha y una hora 😊");
        return;
    }

    calendarSection.style.display = "none";

    appointment.innerHTML =
        `Nos vemos el <strong>${date}</strong><br><br>a las <strong>${time}</strong> 💚`;

    successMessage.classList.remove("hidden");

});