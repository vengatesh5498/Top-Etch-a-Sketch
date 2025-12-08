const gridSide = 600;
let rows = 16;
let columns = 16;


const sketchArea = document.querySelector("#sketch-area")
sketchArea.computedStyleMap.width = `${gridSide}px`
sketchArea.computedStyleMap.height = `${gridSide}px`

function createGridCells(){
    for (let i=0; i<(rows*columns);i++){
        const gridCell = document.createElement("div");

        gridCell.style.width = `${(gridSide/columns)}px`;
        gridCell.style.height = `${(gridSide/rows)}px`;
        gridCell.classList.add("cell")

        sketchArea.appendChild(gridCell);
    }
}

createGridCells();