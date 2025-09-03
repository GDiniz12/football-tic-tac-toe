"use strict";
var _a;
// my logic is: 0 represents the little ball and 1 represents the x
const row = 3;
const column = 3;
let played = [0];
let gameBoard = [
    [2, 2, 2],
    [2, 2, 2],
    [2, 2, 2]
];
function won(table) {
    //first, the simple verification
    for (let r = 0; r < row; r++) {
        if (table[r][0] === 0 && table[r][1] === 0 && table[r][2] === 0) {
            return 0;
        }
        if (table[r][0] === 1 && table[r][1] === 1 && table[r][2] === 1) {
            return 1;
        }
    }
    // second verification
    const storageValues = [];
    for (let i = 0; i < 3; i++) {
        storageValues.push(table[i][i]);
    }
    if (storageValues[0] === 1 && storageValues[1] === 1 && storageValues[2] === 1) {
        return 1;
    }
    if (storageValues[0] === 0 && storageValues[1] === 0 && storageValues[2] === 0) {
        return 0;
    }
    //third verification
    const storageValues_ = [];
    for (let i = 3; i >= 0; i--) {
        storageValues_.push(table[i][i]);
    }
    if (storageValues_[0] === 1 && storageValues_[1] === 1 && storageValues_[2] === 1) {
        return 1;
    }
    if (storageValues_[0] === 0 && storageValues_[1] === 0 && storageValues_[2] === 0) {
        return 0;
    }
    // four verification
    for (let c = 0; c < column; c++) {
        if (table[0][c] === 1 && table[1][c] === 1 && table[2][c] === 1) {
            return 1;
        }
        if (table[0][c] === 0 && table[1][c] === 0 && table[2][c] === 0) {
            return 0;
        }
    }
    for (let r = 0; r < row; r++) {
        for (let c = 0; c < column; c++) {
            if (gameBoard[r][c] === 2) {
                return 4; // game continue;
            }
        }
    }
    // if nothing
    return 3; // 3 will be in case of a tie;
}
function fillGameBoard() {
    var _a;
    for (let r = 0; r < row; r++) {
        for (let c = 0; c < column; c++) {
            const nDiv = document.createElement("div");
            nDiv.id = `${r}-${c}`;
            nDiv.className = "square";
            (_a = document.getElementById("gameBoard")) === null || _a === void 0 ? void 0 : _a.appendChild(nDiv);
        }
    }
}
function updateTurn(turn) {
    var _a, _b;
    if (turn === 1) {
        (_a = document.getElementById("turnOf")) === null || _a === void 0 ? void 0 : _a.innerText = "O";
    }
    else {
        (_b = document.getElementById("turnOf")) === null || _b === void 0 ? void 0 : _b.innerText = "X";
    }
}
function defineTurn() {
    const lastElement = played[played.length - 1];
    if (lastElement === 0) {
        played.push(1);
        return 1;
    }
    else {
        played.push(0);
        return 0;
    }
}
fillGameBoard();
for (let r = 0; r < row; r++) {
    for (let c = 0; c < column; c++) {
        const result = `${r.toString()}-${c.toString()}`;
        (_a = document.getElementById(result)) === null || _a === void 0 ? void 0 : _a.addEventListener("click", (ev) => {
            var _a, _b, _c;
            const turn = defineTurn();
            const target = ev.target;
            const squareID = target.id;
            if (turn === 1) {
                target.innerText = "X";
                const r = parseInt(squareID[0]);
                const c = parseInt(squareID[2]);
                gameBoard[r][c] = 1;
                updateTurn(1);
                const whoWon = won(gameBoard);
                switch (whoWon) {
                    case 1:
                        (_a = document.getElementById("titleH3")) === null || _a === void 0 ? void 0 : _a.innerText = "O X venceu!";
                        break;
                    case 0:
                        (_b = document.getElementById("titleH3")) === null || _b === void 0 ? void 0 : _b.innerText = "O bolinha venceu!";
                        break;
                    case 3:
                        (_c = document.getElementById("titleH3")) === null || _c === void 0 ? void 0 : _c.innerText = "Deu empate!";
                        break;
                    case 4:
                        console.log("Continua");
                        break;
                    default:
                        console.log("Vish, deu erro");
                }
            }
            else {
                target.innerText = "O";
                const r = parseInt(squareID[0]);
                const c = parseInt(squareID[2]);
                gameBoard[r][c] = 0;
                updateTurn(0);
                const whoWon = won(gameBoard);
                switch (whoWon) {
                    case 1:
                        console.log("O X venceu");
                        break;
                    case 0:
                        console.log("O bolinha venceu");
                        break;
                    case 3:
                        console.log("Deu empate");
                        break;
                    case 4:
                        console.log("Continua");
                        break;
                    default:
                        console.log("Vish, deu erro");
                }
            }
            console.log(gameBoard);
        });
    }
}
