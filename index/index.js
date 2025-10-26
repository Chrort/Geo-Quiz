const modeText = document.getElementById("mode-text");
const roundsText = document.getElementById("rounds-text");

localStorage.clear();
let ld = false;

mode.oninput = function () {
    switch(document.getElementById("mode").value){
        case "0":
            modeText.innerHTML = "Easy";
            modeText.style.backgroundColor = "green"
            break;
        case "1":
            modeText.innerHTML = "Medium";
            modeText.style.backgroundColor = "yellow"
            break;
        case "2":
            modeText.innerHTML = "Hard";
            modeText.style.backgroundColor = "red"
            break;
    }
}

rounds.oninput = function(){
    roundsText.innerHTML = `${document.getElementById("rounds").value} ❔`;
}

setup();
function setup(){
    roundsText.innerHTML = `${document.getElementById("rounds").value} ❔`;
    modeText.innerHTML = "Medium";
    modeText.style.backgroundColor = "yellow"

/*    for(var i = 0; i < 5; i++){
        if(localStorage.getItem(`pos${i + 1}`) == null | undefined){
            localStorage.setItem(`pos${i + 1}`, 0);
        }
    }*/
}


function gameStart(){
    localStorage.setItem("mode", document.getElementById("mode").value);
    localStorage.setItem("rounds", document.getElementById("rounds").value);
    window.location.href = "game/game.html";
}

function leaderbord(){
    if(!ld){
        document.getElementById("leaderbord").style.display = "flex";
        document.getElementById("leaderbordi").style.zIndex = "3";
        document.getElementById("leaderbordi").textContent = "-";
        ld = true;
        updateLeaderbord();
    }else if(ld){
        document.getElementById("leaderbord").style.display = "none";
        document.getElementById("leaderbordi").style.zIndex = "0";
        document.getElementById("leaderbordi").textContent = "+";
        ld = false;
    }
}



function updateLeaderbord(){

}