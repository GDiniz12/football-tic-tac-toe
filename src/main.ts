// my logic is: 0 represents the little ball and 1 represents the x
const row = 3;
const column = 3;
const btnRestart = document.getElementById("restart");
let played: number[] = [0];
let gameBoard: number[][] = [
    [2, 2, 2],
    [2, 2, 2],
    [2, 2, 2]
]

function includesNumber(arr: number[], element: number): boolean {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === element) {
            return true;
        }
    }
    return false;
}

function won(table: number[][]): number {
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
    const storageValues: number[] = [];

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
    const storageValues_: number[] = [];

    for (let r = table.length - 1; r >= 0; r--) {
        for (let c = 0; c < column; c++) {
            if (includesNumber(storageValues_, table[r][c])) {
                continue;
            }
            storageValues.push(table[r][c]);
        }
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
                return 4 // game continue;
            }
        }
    }

    return 3;
}

function fillGameBoard(): void {
    for (let r = 0; r < row; r++) {
        for (let c = 0; c < column; c++) {
            const nDiv: HTMLDivElement = document.createElement("div");
            nDiv.id = `${r}-${c}`;
            nDiv.className = "square";
            document.getElementById("gameBoard")?.appendChild(nDiv);
        }
    }
}

function disableSquares(): void {
    for (let r = 0; r < row; r++) {
        for (let c = 0; c < column; c++) {
            let theDiv = document.getElementById(`${r}-${c}`);
            theDiv?.style.pointerEvents = "none";
        }
    }
}

function updateTurn(turn: number): void {
    if (turn === 1) {
        document.getElementById("turnOf")?.innerText = "O";
    } else {
        document.getElementById("turnOf")?.innerText = "X";
    }
}

function defineTurn(): number {
    const lastElement: number = played[played.length - 1];
    if (lastElement === 0) {
        played.push(1);
        return 1;
    } else {
        played.push(0);
        return 0;
    }
}

fillGameBoard();

for (let r = 0; r < row; r++) {
    for (let c = 0; c < column; c++) {
        const result = `${r.toString()}-${c.toString()}`;
        document.getElementById(result)?.addEventListener("click", (ev) => {
        const turn: number = defineTurn();
        const target = ev.target as HTMLElement;
        const squareID = target.id;
        if (turn === 1) {
            target.innerText = "X";

            const r = parseInt(squareID[0]);
            const c = parseInt(squareID[2]);

            gameBoard[r][c] = 1;

            updateTurn(1);

            const whoWon = won(gameBoard);
    
            switch(whoWon) {
                case 1:
                    document.getElementById("titleH3")?.innerText = "O X venceu!";
                    disableSquares();
                    break;
                case 0:
                    document.getElementById("titleH3")?.innerText = "O bolinha venceu!";
                    disableSquares();
                    break;
                case 3:
                    document.getElementById("titleH3")?.innerText = "Deu empate!";
                    break;
                case 4:
                    console.log("Continua");
                    break;
                default:
                    console.log("Vish, deu erro");
            }

            target.style.pointerEvents = "none";
        } else {
            target.innerText = "O";

            const r = parseInt(squareID[0]);
            const c = parseInt(squareID[2]);

            gameBoard[r][c] = 0;

            updateTurn(0);

            const whoWon = won(gameBoard);

            switch(whoWon) {
                case 1:
                    document.getElementById("titleH3")?.innerText = "O X venceu!";
                    disableSquares();
                    break;
                case 0:
                    document.getElementById("titleH3")?.innerText = "O bolinha venceu!";
                    disableSquares();
                    break;
                case 3:
                    document.getElementById("titleH3")?.innerText = "Deu empate!";
                    break;
                case 4:
                    console.log("Continua");
                    break;
                default:
                    console.log("Vish, deu erro");
            }
            target.style.pointerEvents = "none";
        }

        console.log(gameBoard)
        })
    }
}

btnRestart?.addEventListener("click", () => {
    gameBoard = [
        [2, 2, 2],
        [2, 2, 2],
        [2, 2, 2]
    ]

    for (let r = 0; r < row; r++) {
        for (let c = 0; c < column; c++) {
            const square = document.getElementById(`${r}-${c}`);
            square?.innerText = "";
            square?.style.pointerEvents = "auto";
        }
    }

    played = [0];
    document.getElementById("turnOf")?.innerText = "Vez de X";
})

updateTurn(0);