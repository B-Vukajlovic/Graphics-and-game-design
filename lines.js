const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

const width = canvas.width;
const height = canvas.height;

const imageData = ctx.createImageData(width, height);
let drawData = imageData.data;

function setPixel(imageData, drawData, x, y, r, g, b, a = 255) {
    /* Copy this function from conway.js */
}

function plotLineAllOctants(x0, y0, x1, y1) {
    /* Implement this function */
}

const startX = width/2;
const startY = height/2;
const amount = 22;
const length = 32;
for(let i = 0; i < amount; i++) {
    const angle = (i * 2 * Math.PI) / amount;
    const x1 = Math.round(startX + Math.cos(angle) * length);
    const y1 = Math.round(startY + Math.sin(angle) * length);
    plotLineAllOctants(startX,startY, x1, y1);
}

// Put the modified pixel data back onto the canvas
ctx.putImageData(imageData, 0, 0);