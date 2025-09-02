const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

const width = canvas.width;
const height = canvas.height;

const imageData = ctx.createImageData(width, height);

let drawData = imageData.data;
let copyData;

let myGameArea = {
    start: function () {
        let interval = setInterval(updateGameArea, 100);
        window.setGameInterval(interval); // Register the interval with the global system
    },
    clear: function () {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

function setPixel(imageData, drawData, x, y, { r, g, b, a = 255 } ) {
    /* Implement this function */
}

function getPixel(imageData, drawData, x, y) {
    /* Implement this function */
}

function startGame() {
    myGameArea.clear();

    /* Implement this function: */
    // initialize all cells to dead
    // create some random living cells

    ctx.putImageData(imageData, 0, 0);
    myGameArea.start();
}


function updateGameArea() {
    copyData = Array.from(drawData); // create a copy from "drawData" to read from
    myGameArea.clear(); // clear the canvas

    /* Implement this function */

    ctx.putImageData(imageData, 0, 0);
}

startGame();
