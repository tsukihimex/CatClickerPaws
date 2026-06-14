'use strict';

let paws = 0;
let pawsPerClick = 1;
let upgradeCost = 10;

const pawsDisplay = document.getElementById("cookies");
const catBtn = document.getElementById("cookieBtn");
const upgradeBtn = document.getElementById("upgradeBtn");
const upgradeTxt = document.getElementById("upgradeTxt");

const normalCat =
    "https://www.pngmart.com/files/23/Bongo-Cat-PNG-Pic.png";

const clickedCat =
    "https://www.pngmart.com/files/23/Bongo-Cat-PNG-Transparent.png";

upgradeBtn.textContent =
    `Buy Upgrade (${upgradeCost} Paws)`;

// ======================
// CAT CLICK
// ======================

catBtn.addEventListener("click", function () {

    // Bild wechseln
    catBtn.src = clickedCat;

    setTimeout(() => {
        catBtn.src = normalCat;
    }, 100);

    // Paws hinzufügen
    paws += pawsPerClick;
    pawsDisplay.textContent = paws;

    // +Paws Animation
    const plusOne = document.createElement("div");

    plusOne.textContent = "+" + pawsPerClick;
    plusOne.classList.add("plusOne");

    plusOne.style.left =
        (catBtn.offsetLeft + 100 + Math.random() * 50) + "px";

    plusOne.style.top =
        (catBtn.offsetTop + 50) + "px";

    document.body.appendChild(plusOne);

    setTimeout(() => {
        plusOne.remove();
    }, 1000);

});

// ======================
// UPGRADE
// ======================

upgradeBtn.addEventListener("click", function () {

    if (paws >= upgradeCost) {

        paws -= upgradeCost;
        pawsPerClick++;

        pawsDisplay.textContent = paws;

        upgradeTxt.textContent =
            `Upgrade bought! You now earn ${pawsPerClick} paws per click!`;

        upgradeCost += 10;

        upgradeBtn.textContent =
            `Buy Upgrade (${upgradeCost} Paws)`;

    } else {

        upgradeTxt.textContent =
            `You need ${upgradeCost} paws!`;

    }

});