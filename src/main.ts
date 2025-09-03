// my logic is: 0 represents the little ball and 1 represents the x
const row = 3;
const column = 3;
let played: number[] = [0];
let gameBoard: number[][] = [
    [2, 2, 2],
    [2, 2, 2],
    [2, 2, 2]
]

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
                return 4 // game continue;
            }
        }
    }
    // if nothing
    return 3; // 3 will be in case of a tie;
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
                    break;
                case 0:
                    document.getElementById("titleH3")?.innerText = "O bolinha venceu!";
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
        } else {
            target.innerText = "O";

            const r = parseInt(squareID[0]);
            const c = parseInt(squareID[2]);

            gameBoard[r][c] = 0;

            updateTurn(0);

            const whoWon = won(gameBoard);

            switch(whoWon) {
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

        console.log(gameBoard)
        })
    }
}