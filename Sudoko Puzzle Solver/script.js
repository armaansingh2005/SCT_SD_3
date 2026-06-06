const board =
document.getElementById("board");

const solveBtn =
document.getElementById("solveBtn");

const clearBtn =
document.getElementById("clearBtn");

const stepsDisplay =
document.getElementById("steps");

const timeDisplay =
document.getElementById("time");

const statusDisplay =
document.getElementById("status");

const speedSlider =
document.getElementById("speed");

let steps = 0;

let originalBoard = [];

function createBoard(){

board.innerHTML="";

for(let i=0;i<81;i++){

const input =
document.createElement("input");

input.classList.add("cell");

input.maxLength=1;

input.dataset.index=i;

board.appendChild(input);
}
}

createBoard();

function getGrid(){

const cells =
document.querySelectorAll(".cell");

let grid=[];

for(let r=0;r<9;r++){

grid[r]=[];

for(let c=0;c<9;c++){

const value=
cells[r*9+c].value;

grid[r][c]=
value===""
?0
:Number(value);
}
}

return grid;
}

function updateGrid(grid){

const cells=
document.querySelectorAll(".cell");

for(let r=0;r<9;r++){

for(let c=0;c<9;c++){

cells[r*9+c].value=
grid[r][c]===0
?""
:grid[r][c];
}
}
}

function isValid(
grid,row,col,num
){

for(let x=0;x<9;x++){

if(grid[row][x]===num)
return false;

if(grid[x][col]===num)
return false;
}

let startRow=
row-row%3;

let startCol=
col-col%3;

for(let i=0;i<3;i++){

for(let j=0;j<3;j++){

if(
grid[startRow+i]
[startCol+j]
===num
){
return false;
}
}
}

return true;
}

function sleep(ms){

return new Promise(
resolve=>
setTimeout(resolve,ms)
);
}

async function solve(grid){

for(let row=0;row<9;row++){

for(let col=0;col<9;col++){

if(grid[row][col]===0){

for(let num=1;num<=9;num++){

if(
isValid(
grid,row,col,num
)
){

grid[row][col]=num;

steps++;

stepsDisplay.textContent=
steps;

updateGrid(grid);

await sleep(
101-speedSlider.value
);

if(
await solve(grid)
){
return true;
}

grid[row][col]=0;

updateGrid(grid);

await sleep(
101-speedSlider.value
);
}
}

return false;
}
}
}

return true;
}

solveBtn.addEventListener(
"click",
async ()=>{

steps=0;

const start=
performance.now();

let grid=
getGrid();

statusDisplay.textContent=
"Solving...";

const solved=
await solve(grid);

const end=
performance.now();

timeDisplay.textContent=
Math.round(
end-start
)+" ms";

if(solved){

statusDisplay.textContent=
"✅ Sudoku Solved!";

document
.querySelectorAll(".cell")
.forEach(cell=>{
cell.classList.add(
"solved"
);
});
}
else{

statusDisplay.textContent=
"❌ No Solution Found";
}
});

clearBtn.addEventListener(
"click",
()=>{

document
.querySelectorAll(".cell")
.forEach(cell=>{

cell.value="";

cell.classList.remove(
"solved"
);
});

stepsDisplay.textContent=0;

timeDisplay.textContent=
"0 ms";

statusDisplay.textContent=
"Ready";
});

document
.getElementById("themeBtn")
.addEventListener(
"click",
()=>{

document.body
.classList.toggle(
"dark"
);
});