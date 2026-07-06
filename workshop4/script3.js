const btns = document.querySelector("button");
const tinput = document.querySelector("text");
btns.forEach(btn =>{
    btn.addEventListener("click",()=>{
        const showmessage=document.getElementById("count");
        if(tinput.ariaValueMax.length<0){
            showmessage.textContent="pass lower 1";
        }else{
            showmessage.textContent=tinput.ariaValueMax.length;
        }
    })
})