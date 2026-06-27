/* =====================================
   QuickEdit Editor v1.0
====================================== */

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const saveBtn = document.getElementById("saveBtn");

let drawing = false;
let tool = "brush";

// 캔버스 배경
ctx.fillStyle = "#ffffff";
ctx.fillRect(0,0,canvas.width,canvas.height);

// 홈페이지에서 업로드한 이미지 불러오기
const image = localStorage.getItem("quickedit-image");

if(image){

    const img = new Image();

    img.onload = function(){

        ctx.clearRect(0,0,canvas.width,canvas.height);

        ctx.drawImage(
            img,
            0,
            0,
            canvas.width,
            canvas.height
        );

    }

    img.src=image;

}

// 브러시

canvas.addEventListener("mousedown",startDraw);
canvas.addEventListener("mousemove",draw);
canvas.addEventListener("mouseup",stopDraw);
canvas.addEventListener("mouseleave",stopDraw);

function startDraw(e){

    drawing=true;

    ctx.beginPath();

    ctx.moveTo(e.offsetX,e.offsetY);

}

function draw(e){

    if(!drawing) return;

    ctx.lineWidth=brushSize.value;

    ctx.lineCap="round";

    if(tool==="brush"){

        ctx.strokeStyle=colorPicker.value;

    }

    if(tool==="eraser"){

        ctx.strokeStyle="#ffffff";

    }

    ctx.lineTo(e.offsetX,e.offsetY);

    ctx.stroke();

}

function stopDraw(){

    drawing=false;

}

// 툴 버튼

document
.getElementById("brushTool")
.onclick=()=>{

tool="brush";

}

document
.getElementById("eraserTool")
.onclick=()=>{

tool="eraser";

}

// 저장

saveBtn.onclick=function(){

    const link=document.createElement("a");

    link.download="QuickEdit.png";

    link.href=canvas.toDataURL("image/png");

    link.click();

}