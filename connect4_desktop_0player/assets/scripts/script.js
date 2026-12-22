

class Circle {
    constructor(color, number) {
        this.color = color;
        this.number = number;
    }
}

const redCircle = new Circle('red', 1);
const yellowCircle = new Circle('yellow', 2);
const boardContainer = document.getElementById('board-container');
const scoreContainer = document.getElementById('score-container');
const player1ScoreContainer = document.getElementById('player1-score');
const player2ScoreContainer = document.getElementById('player2-score');

let scores = loadScores();

player1ScoreContainer.textContent = `Red: ${scores.red}`;
player2ScoreContainer.textContent = `Yellow: ${scores.yellow}`;

const redImage = document.createElement('img');
redImage.src = 'assets/images/red.png';

const yellowImage = document.createElement('img');
yellowImage.src = 'assets/images/yellow.png';

const board = document.getElementById("board-image")

const boardWidth = board.clientWidth;
//array for the game board
const gameBoard = [
    [0, 0, 0, 0, 0, 0], // column 1
    [0, 0, 0, 0, 0, 0], // column 2
    [0, 0, 0, 0, 0, 0], // column 3
    [0, 0, 0, 0, 0, 0], // column 4
    [0, 0, 0, 0, 0, 0], // column 5
    [0, 0, 0, 0, 0, 0],  // column 6
    [0, 0, 0, 0, 0, 0]   // column 7
];



let currentPlayer = redCircle; // Start with the red player



//get all stips
const strips = document.querySelectorAll('.strip');

strips.forEach((strip, index,) => {
    strip.style.left = `${index * (100 / 7)}%`;

    // strip.addEventListener('mouseenter', function() {
    //     console.log("hovered strip " + strip.dataset.column);
    //     strip.style.opacity = "0.5";
    // });

    // strip.addEventListener('mouseleave', function() {
    //     console.log("left strip " + strip.dataset.column);
    //     strip.style.opacity = "0";
    // });

    // strip.addEventListener('click', function() {
    //     //see is spot is vacant
    //     let col = strip.dataset.column - 1;
    //     let row = getOpenRow(col);
    //     if (row === -1) {
    //         console.log("Column is full");
    //         return;
    //     }

    //      let result = placeCircle(col, row);

    //     if (result.win) {
    //         resetGame();
    //         return;
    //     }
    //             robot();

    //             console.log(gameBoard);
            
    //     console.log("clicked strip " + strip.dataset.column);
    // });
});

setInterval(() => {
    robot();
}, 100);

//get the stipe images from html
const strip1 = document.getElementById("strip1");
const strip2 = document.getElementById("strip2");
const strip3 = document.getElementById("strip3");
const strip4 = document.getElementById("strip4");
const strip5 = document.getElementById("strip5");
const strip6 = document.getElementById("strip6");
const strip7 = document.getElementById("strip7");                                                                                               

// strip1.onHover = function() {
//     console.log("hovered stripe 1");
// }

// strip2.onHover = function() {
//     console.log("hovered stripe 2");
// }


// class Game {
//     const board = [];
// }

function getOpenRow(col) {
    for (let row = 0; row < 6; row++) {
        if (gameBoard[col][row] === 0) {
            return row;
        }
    }
    return -1;
}

//place circle function
function placeCircle(col, row) {
    //add circle to the game board
    gameBoard[col][row] = currentPlayer.number;

    //add circle to the UI
    const circle = document.createElement('img');
    
    if (currentPlayer === redCircle) {
        circle.src = redImage.src;
    } else {
        circle.src = yellowImage.src;
    }

    circle.classList.add("circle");

    circle.style.position = "absolute";
    circle.style.left = `${col * (100 / 7) + 2}%`;
    circle.style.bottom = `${row * (100 / 6)}%`;
    circle.style.width = "30px";
    circle.style.zIndex = "10";

    boardContainer.appendChild(circle);
    
        const result = checkWin(col, row, true, false);

    if (!result.win) {
        // Switch players
        currentPlayer = currentPlayer === redCircle ? yellowCircle : redCircle;
    }

    return result;
}

//robot turn
function robot() {
    let col;
    let row;

    console.log("robot turn");

    const blockIt = blockCheck(false);
    const winIt = blockCheck(true);

    if (winIt.block && Math.random() < 0.9) {
        col = winIt.blockCol;
        row = winIt.blockRow;
       // let result = placeCircle(col, row);
    }
    else if (blockIt.block && Math.random() < 0.9) {
        col = blockIt.blockCol;
        row = blockIt.blockRow;
       // let result = placeCircle(col, row);
    }
    else {
        do {
            col = Math.floor(Math.random() * 7);
            row = getOpenRow(col);
        } while (row === -1);
    }

    let result = placeCircle(col, row);

    if (result.win || result.tie) {
        //add score
        if (result.win) {
    if (currentPlayer === redCircle) {
        scores.red++;
        player1ScoreContainer.textContent = `Red: ${scores.red}`;
    } else {
        scores.yellow++;
        player2ScoreContainer.textContent = `Yellow: ${scores.yellow}`;
    }

    saveScores(scores);
}
    
        resetGame();
    }
}

function resetGame() {
    for (let col = 0; col < 7; col++) {
        for (let row = 0; row < 6; row++) {
            gameBoard[col][row] = 0;
        }
    }

    document.querySelectorAll('.circle').forEach(circle => circle.remove());

    currentPlayer = redCircle;
}

//win  check function
function checkWin(col, row, real, blockCheck) {
    let win = false;
    let three = false;
    let block = false;
    let tie = true;

    if (!real && blockCheck) {
        //switch players
        currentPlayer = currentPlayer === redCircle ? yellowCircle : redCircle;
    }

    console.log("checking for win at column " + col + " and row " + row);
    let index = row - 1;
    let math = 1;
    console.log("Index is: " + index, "Column is: " + col);

    //check for vertical win
    while(index >= 0) {
        console.log("Index is: " + index);
        if (gameBoard[col][index] === currentPlayer.number) {
            math ++;
            console.log("vertical math: " + math);
        }
        else {
            break;
        }
        index--;
    }
    if (math >= 4) {
        if (real) {
        win = true;
        console.log("vertical win");
        ////////alert(currentPlayer.color + " wins!");
        }
        else {
            block = true;
        }
    }
    else if (math === 3) {
        console.log("three in a row vertically");
        three = true;
        inARow = "vertical";
    }

    //check for horizontal win
    math = 1;
    index = col - 1;

    while(index >= 0) {
        console.log("Index is: " + index);
        if (gameBoard[index][row] === currentPlayer.number) {
            math ++;
            console.log("horizontal math: " + math);
        }
        else {
            break;
        }
        index--;
    }

    index = col + 1;

    while(index < 7) {
        console.log("Index is: " + index);
        if (gameBoard[index][row] === currentPlayer.number) {
            math ++;
            console.log("horizontal math: " + math);
        }
        else {
            break;
        }
        index++;
        }
    if (math >= 4) {
        if (real) {
        win = true;
        console.log("horizontal win");
        ////////alert(currentPlayer.color + " wins!");
        }
        else {
            block = true;
        }
    }
    else if (math === 3) {
        console.log("three in a row horizontally");
        three = true;
        inARow = "horizontal";
    }

    //check for diagonal win
    math = 1;
    index = col - 1;
    let row_index = row - 1;

    while(index >= 0 && row_index >= 0) {
        console.log("Index is: " + index, "Row is: " + row_index);
        if (gameBoard[index][row_index] === currentPlayer.number) {
            math ++;
            console.log("diagonal math: " + math);
        }
        else {
            break;
        }
        index--;
        row_index--;
    }

    index = col + 1;
    row_index = row + 1;

    while(index < 7 && row_index < 6) {
        console.log("Index is: " + index, "Row is: " + row_index);
        if (gameBoard[index][row_index] === currentPlayer.number) {
            math ++;
            console.log("diagonal math: " + math);
        }
        else {
            break;
        }
        index++;
        row_index++;
    }

    if (math >= 4) {
        if (real) {
            win = true;
            console.log("diagonal win");
            ////////alert(currentPlayer.color + " wins!");
        }
        else {
            block = true;
        }
    }
    else if (math === 3) {
        console.log("three in a row diagonally");
        three = true;
        inARow = "diagonalFromTopLeft";
    }

    math = 1;
    index = col - 1;
    row_index = row + 1;

    while(index >= 0 && row_index < 6) {
        if (gameBoard[index][row_index] === currentPlayer.number) {
            math ++;
            console.log("diagonal math: " + math);
        }
        else {
            break;
        }
        index--;
        row_index++;
    }

    index = col + 1;
    row_index = row - 1;
    while(index < 7 && row_index >= 0) {
        if (gameBoard[index][row_index] === currentPlayer.number) {
            math ++;
            console.log("diagonal math: " + math);
        }
        else {
            break;
        }
        index++;
        row_index--;
    }

    if (math >= 4) {
        if (real) {
            win = true;
            console.log("diagonal win");
            ////////alert(currentPlayer.color + " wins!");
        }
        else {
            block = true;
        }
    }
    else if (math === 3) {
        console.log("three in a row diagonally");
        three = true;
        inARow = "diagonalFromTopRight";
    }

    //tie check

    for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 6; j++) {
        if (gameBoard[i][j] === 0) {
            tie = false;
            break;
        }
    }
    if (!tie) {
        break;
    }
}

    if (!real && blockCheck) {
        //switch players
        currentPlayer = currentPlayer === redCircle ? yellowCircle : redCircle;
    }
        return {
            win,
            three,
            block,
            tie
        };
    }

function blockCheck(blockCheck) {
    let block = false;


    for (let i = 0; i < 7; i++) {
        for (let j = 0; j < 6; j++) {
            if (gameBoard[i][j] === 0 && (j === 0 || gameBoard[i][j - 1] !== 0)) {
                gameBoard[i][j] = currentPlayer.number;
                if (checkWin(i, j, false, blockCheck).block) {
                    block = true;
                    gameBoard[i][j] = 0;
                    return {
                        block,
                        blockCol: i,
                        blockRow: j
                    };
                    break;
                }
                gameBoard[i][j] = 0;
            }
        }
    }
        return {
            block,
            tie: false
        };
}

function resetGame() {
    for (let i = 0; i < 7; i++) {
        for (let j = 0; j < 6; j++) {
            gameBoard[i][j] = 0;
        }
    }
    const circles = document.querySelectorAll('.circle');
    circles.forEach(circle => {
        circle.remove();
    });
    currentPlayer = redCircle;
}