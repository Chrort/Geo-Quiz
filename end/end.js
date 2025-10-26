const div = document.getElementById("div");
//const textBox = document.getElementById("un")

let points = localStorage.getItem("points");
let rounds = localStorage.getItem("rounds");
let mode = localStorage.getItem("mode");


switch(mode){
    case "0":
        div.innerHTML = `Rating ${(rounds / points) * 1}`;
        break;
    case "1":
        div.innerHTML = `Rating ${(rounds / points) * 2}`;
        break;
    case "2":
        div.innerHTML = `Rating ${(rounds / points) * 4}`;
        break;
}

/*check();
function check(){
    if(points > localStorage.getItem("pos5")){
        textBox.style.display = "block"
    }
    switch(true){
        case points > localStorage.getItem("pos1"):
            localStorage.setItem("pos1", points);
    }
}*/

function back(){
    window.location.href = "/index.html";
}