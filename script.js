// Linking the HTML ID Tags to the JavaScript
const canvas = document.querySelector ("#canvas");
const gridSizeInput = document.querySelector ("#grid-size");
const colorPicker = document.querySelector ("#color-picker");

// Linking the HTML buttons to the JavaScript
const defaultBtn = document.querySelector ("#default-button");
const clearScreenBtn = document.querySelector ("#clear-screen");
const rainbowBtn = document.querySelector ("#rainbow-button");
const eraserBtn = document.querySelector ("#eraser");

let currentMode = "progressive";
let currentSize = 16;

// Grid creation
function createGrid (size){
    canvas.innerHTML = "";
    currentSize = size;

    const squareSize = 100/size;

    for(let i=0; i<size*size; i++){
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${squareSize}%`;
        square.style.height = `${squareSize}%`;
        square.style.backgroundColor = "#e0e0e0";
        square.style.opacity = "0.1";
        square.addEventListener("mouseover",changeColor)//changeColor function to be later created
        canvas.appendChild(square);
    }//end of the for loop
}//end of the createGrid function

//Toggling colors
function changeColor(e){
    const square = e.target;

    if(currentMode==="rainbow"){
        const r = Math.floor(Math.random()*256);
        const g = Math.floor(Math.random()*256);
        const b = Math.floor(Math.random()*256);
        square.style.backgroundColor = `rgb(${r},${g},${b})`;
        square.style.opacity = "1";
    }//Choosing random rainbow color if condition ends

    else if(currentMode==="custom"){
        square.style.backgroundColor = colorPicker.value;
        square.style.opacity = "1";
    }//Choosing the custom color from the HTML color picker condition ends

    else if(currentMode==="eraser"){
        square.style.backgroundColor = "#e0e0e0";
        square.style.opacity = "1";
    }
    
    else if(currentMode==="progressive"){
        square.style.backgroundColor = "black";
        let currentOpacity = parseFloat(square.style.opacity);
        if (currentOpacity<1){
            square.style.opacity = (currentOpacity+0.1).toString();
        }
    }
}//end of changing the color function

gridSizeInput.addEventListener("change",()=>{
    const size = Number(gridSizeInput.value);//Checking if the entered number is between 16 and 100

    if(size<16||size>100||!Number.isInteger(size)){
        alert("Please enter a whole number between 16 to 100");
        gridSizeInput.value = "";
        return;
    }
    createGrid(size);
});

defaultBtn.addEventListener("click",()=>{
    currentMode = "progressive";
});
rainbowBtn.addEventListener("click",()=>{
    currentMode = "rainbow";
});
eraserBtn.addEventListener("click",()=>{
    currentMode = "eraser";
});
colorPicker.addEventListener("change",()=>{
    currentMode = "custom";
});
clearScreenBtn.addEventListener("click",()=>{
    createGrid(currentSize);
});
createGrid(16);

