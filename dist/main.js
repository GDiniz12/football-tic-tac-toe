"use strict";
var _a;
// my logic is: 0 represents the little ball and 1 represents the x
const row = 3;
const column = 3;
const btnRestart = document.getElementById("restart");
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
    for (let i = table.length - 1; i >= 0; i--) {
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
    return 3;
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
function disableSquares() {
    for (let r = 0; r < row; r++) {
        for (let c = 0; c < column; c++) {
            let theDiv = document.getElementById(`${r}-${c}`);
            theDiv === null || theDiv === void 0 ? void 0 : theDiv.style.pointerEvents = "none";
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
            var _a, _b, _c, _d, _e, _f;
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
                        disableSquares();
                        break;
                    case 0:
                        (_b = document.getElementById("titleH3")) === null || _b === void 0 ? void 0 : _b.innerText = "O bolinha venceu!";
                        disableSquares();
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
                target.style.pointerEvents = "none";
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
                        (_d = document.getElementById("titleH3")) === null || _d === void 0 ? void 0 : _d.innerText = "O X venceu!";
                        disableSquares();
                        break;
                    case 0:
                        (_e = document.getElementById("titleH3")) === null || _e === void 0 ? void 0 : _e.innerText = "O bolinha venceu!";
                        disableSquares();
                        break;
                    case 3:
                        (_f = document.getElementById("titleH3")) === null || _f === void 0 ? void 0 : _f.innerText = "Deu empate!";
                        break;
                    case 4:
                        console.log("Continua");
                        break;
                    default:
                        console.log("Vish, deu erro");
                }
                target.style.pointerEvents = "none";
            }
            console.log(gameBoard);
        });
    }
}
btnRestart === null || btnRestart === void 0 ? void 0 : btnRestart.addEventListener("click", () => {
    var _a;
    gameBoard = [
        [2, 2, 2],
        [2, 2, 2],
        [2, 2, 2]
    ];
    for (let r = 0; r < row; r++) {
        for (let c = 0; c < column; c++) {
            const square = document.getElementById(`${r}-${c}`);
            square === null || square === void 0 ? void 0 : square.innerText = "";
            square === null || square === void 0 ? void 0 : square.style.pointerEvents = "auto";
        }
    }
    played = [0];
    (_a = document.getElementById("turnOf")) === null || _a === void 0 ? void 0 : _a.innerText = "Vez de X";
});
updateTurn(0);
