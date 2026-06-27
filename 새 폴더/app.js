/* ===================================
   QuickEdit - app.js
=================================== */

const uploadInput = document.querySelector('input[type="file"]');

const allowedTypes = [
    "image/png",
    "image/jpeg",
    "image/webp",
    "image/gif"
];

// 업로드
uploadInput.addEventListener("change", handleFile);

// 드래그앤드롭
document.addEventListener("dragover", (e)=>{
    e.preventDefault();
});

document.addEventListener("drop",(e)=>{
    e.preventDefault();

    const file = e.dataTransfer.files[0];

    if(file){
        handleImage(file);
    }
});

function handleFile(e){

    const file=e.target.files[0];

    if(file){
        handleImage(file);
    }

}

function handleImage(file){

    if(!allowedTypes.includes(file.type)){
        toast("지원하지 않는 파일입니다.");
        return;
    }

    // 임시 저장
    const reader=new FileReader();

    reader.onload=function(){

        localStorage.setItem("quickedit-image",reader.result);

        toast("이미지를 불러왔습니다.");

        setTimeout(()=>{

            window.location="editor.html";

        },700);

    }

    reader.readAsDataURL(file);

}

// Toast
function toast(text){

    const toast=document.createElement("div");

    toast.innerText=text;

    toast.style.position="fixed";
    toast.style.bottom="30px";
    toast.style.left="50%";
    toast.style.transform="translateX(-50%)";
    toast.style.background="#4f8cff";
    toast.style.color="white";
    toast.style.padding="15px 30px";
    toast.style.borderRadius="10px";
    toast.style.boxShadow="0 10px 30px rgba(0,0,0,.3)";
    toast.style.zIndex="99999";

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.remove();

    },2500);

}

// 카드 클릭
document.querySelectorAll(".card").forEach(card=>{

    card.addEventListener("click",()=>{

        window.location="editor.html";

    });

});