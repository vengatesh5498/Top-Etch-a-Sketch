const gridSide = 600;
let squaresPerSide = 16;

const sketchArea = document.querySelector("#sketch-area");
const sliderContainer = document.querySelector("#slider-container");
const slider = document.querySelector("#slider");
const sliderValue = document.querySelector("#slider-value");

sliderValue.textContent = `$(slider.value) x ${slider.value} (Resolution)`;
sketchArea.style.width = sketchArea.style.height = `${gridSide}px`

function setBackgroundColor(){
    this.style.backgroundColor="black";
}

function createGridCells(squaresPerSide){
    const numOfSquares = (squaresPerSide*squaresPerSide);
    const widthOrHeight = `${(gridSide/squaresPerSide)-2}px`
    for (let i=0; i<(rows*columns);i++){
        const gridCell = document.createElement("div");

        gridCell.style.width = gridCell.style.height = `${(gridSide/rows)}px`;
        gridCell.classList.add("cell")

        sketchArea.appendChild(gridCell);

        gridCell.addEventListener("mouseover, setBackgroundColor");
    }
}

function removeGridCells(){
    while(sketchArea.firstChild){
        sketchArea.removeChild(sketchArea.firstChild)
    }
}

createGridCells();