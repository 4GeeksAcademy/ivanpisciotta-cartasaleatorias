import "bootstrap";
import "./style.css";

window.onload = function() {
    let suits = ["heart", "diamond", "spade", "club"];
    let values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
    let symbols = { heart: "♥", diamond: "♦", spade: "♠", club: "♣" };

    let randomSuit = suits[Math.floor(Math.random() * suits.length)];
    let randomValue = values[Math.floor(Math.random() * values.length)];
    let symbol = symbols[randomSuit];

    document.getElementById("card-container").innerHTML = `
        <div class="card ${randomSuit}">
            <div class="top-left">${randomValue}</div>
            <div class="symbol">${symbol}</div>
            <div class="bottom-right">${randomValue}</div>
        </div>
    `;
};
