let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let turnO=true;
let newGamebtn=document.querySelector("#new-btn");
let msg=document.querySelector("#msg");
let msgContainer=document.querySelector(".msg-container");
const winpatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let count=0;

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("Button was clicked...");
        if(turnO){
            box.innerText="O";
            box.style.color="#d4af37";
            turnO=false;
        }else{
            box.innerText="X";
            box.style.color="#b0413e";
            turnO=true;
        }
        count++;
        box.disabled=true;
        checkWinner(count);
    })

});

const ResetGame=()=>{
   turnO=true;
   enabledboxes();
   msgContainer.classList.add("hide");
}

const disabledboxes=()=>{
    for(box of boxes){
        box.disabled=true;
    }
}
const enabledboxes=()=>{
    for(box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

const showWinner=(winner)=>{
    msg.innerText=`Congratulation! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledboxes();

}

const checkWinner=(x)=>{
    for(let pattern of winpatterns){
        
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
        if(pos1val!=""&&pos2val!=""&&pos3val!=""){
            if(pos1val===pos2val&&pos2val===pos3val){
                console.log("Winner",pos1val);
                showWinner(pos1val);
            }
            if(x===9){
               msg.innerText="Game: Draw";
               msgContainer.classList.remove("hide");
               disabledboxes(); 
            }
        }
    }
}

newGamebtn.addEventListener("click",ResetGame);
resetbtn.addEventListener("click",ResetGame);



