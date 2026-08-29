console.log("the script is running");

function tab(event, tabName) {
    const tabContents = document.querySelectorAll(".tabcontent");
    for (const tabContent of tabContents) {
        tabContent.style.display = "none";
    }

    const tabButtons = document.querySelectorAll(".tablinks");
    for (const tabButton of tabButtons) {
        tabButton.classList.remove("active");
    }

    const targetTab = document.getElementById(tabName);
    if (targetTab) {
        targetTab.style.display = "block";
    }

    if (event && event.currentTarget) {
        event.currentTarget.classList.add("active");
    }
}

const button = document.querySelector("#slap");
const count = document.querySelector("#count");

let slaps = 0;

count.textContent = "0 slaps";

button.addEventListener("click", () => {
    slaps = slaps + 1;
    count.textContent = slaps + " slaps";
});

const niceButton = document.querySelector("#nice");
const count2 = document.querySelector("#count2");

let mercies = 0;

count2.textContent = "0 mercies";

niceButton.addEventListener("click", () => {
    mercies = mercies + 1;
    count2.textContent = mercies + " mercies";
});

const firstTabButton = document.querySelector(".tablinks");
const firstTabContent = document.getElementById("about");
if (firstTabButton && firstTabContent) {
    firstTabButton.classList.add("active");
    firstTabContent.style.display = "block";
}

for (const tabContent of document.querySelectorAll(".tabcontent")) {
    if (tabContent.id !== "about") {
        tabContent.style.display = "none";
    }
}
