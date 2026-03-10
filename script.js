let boxes = document.querySelectorAll(".box");
let playagain=document.querySelector("#play_again");
let reset = document.querySelector("#reset");
let audioTurn = new Audio("ting.mp3");
let audiowin = new Audio("win.mp3");
let audioDraw = new Audio("draw.mp3");

let info_details = document.querySelector(".info");
let popup = document.querySelector(".pop_up");
let popupheading = document.querySelector(".pop_up_heading");
let pop_up_para=document.querySelector(".pop_up_para");
// function to check win
const win=()=>{
    for (let i = 0; i < boxes.length; i++) {
        if(boxes[0].innerHTML==boxes[1].innerHTML && boxes[1].innerHTML==boxes[2].innerHTML && boxes[0].innerHTML!=""){
            let winner=boxes[0].innerHTML;
            pop_up_para.innerHTML="Congratulations! "+winner+" has won the game.";
            popup.style.display="flex";
            audiowin.play();
        }
        else if(boxes[3].innerHTML==boxes[4].innerHTML && boxes[4].innerHTML==boxes[5].innerHTML && boxes[3].innerHTML!=""){
            let winner=boxes[3].innerHTML;
            pop_up_para.innerHTML="Congratulations! "+winner+" has won the game.";
            popup.style.display="flex";
            audiowin.play();
        }
        else if(boxes[6].innerHTML==boxes[7].innerHTML && boxes[7].innerHTML==boxes[8].innerHTML && boxes[6].innerHTML!=""){
            let winner=boxes[6].innerHTML;
            pop_up_para.innerHTML="Congratulations! "+winner+" has won the game.";
            popup.style.display="flex";
            audiowin.play();
        }
        else if(boxes[0].innerHTML==boxes[3].innerHTML && boxes[3].innerHTML==boxes[6].innerHTML && boxes[0].innerHTML!=""){
            let winner=boxes[0].innerHTML;
            pop_up_para.innerHTML="Congratulations! "+winner+" has won the game.";
            popup.style.display="flex";
            audiowin.play();
        }
        else if(boxes[1].innerHTML==boxes[4].innerHTML && boxes[4].innerHTML==boxes[7].innerHTML && boxes[1].innerHTML!=""){
            let winner=boxes[1].innerHTML;  
            pop_up_para.innerHTML="Congratulations! "+winner+" has won the game.";
            popup.style.display="flex";
            audiowin.play();
    }

        else if(boxes[2].innerHTML==boxes[5].innerHTML && boxes[5].innerHTML==boxes[8].innerHTML && boxes[2].innerHTML!=""){
            let winner=boxes[2].innerHTML;
            pop_up_para.innerHTML="Congratulations! "+winner+" has won the game.";
            popup.style.display="flex";
            audiowin.play();
        }
        else if(boxes[0].innerHTML==boxes[4].innerHTML && boxes[4].innerHTML==boxes[8].innerHTML && boxes[0].innerHTML!=""){
            let winner=boxes[0].innerHTML;
            pop_up_para.innerHTML="Congratulations! "+winner+" has won the game.";
            popup.style.display="flex"; 
            audiowin.play();
        }
        else if(boxes[2].innerHTML==boxes[4].innerHTML && boxes[4].innerHTML==boxes[6].innerHTML && boxes[2].innerHTML!=""){
            let winner=boxes[2].innerHTML;
            popup.style.display="flex";
            pop_up_para.innerHTML="Congratulations! "+winner+" has won the game.";
            audiowin.play();
        }
        else if(boxes[0].innerHTML!="" && boxes[1].innerHTML!="" && boxes[2].innerHTML!="" && boxes[3].innerHTML!="" && boxes[4].innerHTML!="" && boxes[5].innerHTML!="" && boxes[6].innerHTML!="" && boxes[7].innerHTML!="" && boxes[8].innerHTML!=""){
            pop_up_para.innerHTML="It's a draw!";
            popupheading.innerHTML="OHH NO!";
            popup.style.display="flex";
            audioDraw.play();
        }   
            

    
}

}
// FUNCTION FOR RESET



let turn = "X";
// change the X value into 0 function
const changeturn = () => {
    if (turn == "X") {
        turn = "0";
    }
    else {
        turn = "X";
    }
}

// iterate through all the boxes and add event listener to them 
for (let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener('click', (e) => {

        if (e.target.innerText == "") {
            e.target.innerHTML = turn;
            changeturn();
            audioTurn.play();
            info_details.innerHTML = "Turn for " + turn;
            win();
            



        }

    })

}

 const resetfun=reset.addEventListener('click', (e) => {
    for (let i = 0; i < boxes.length; i++) {
        boxes[i].innerText = "";

    }
    turn = "X";

    audioTurn.play();
})
playagain.addEventListener('click', (e) => {
    for (let i = 0; i < boxes.length; i++) {
        boxes[i].innerText = "";
        popup.style.display = "none";


    }
    turn = "X";
    
    audioTurn.play();
})