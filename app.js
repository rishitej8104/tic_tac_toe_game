
let boxes = document.querySelectorAll(".box");

let reset = document.querySelector("#resetbu");
let newgame = document.querySelector("#newgame");

let turn = false;

let winnermsg = document.querySelector(".msgcontainer");
let msg = document.querySelector(".msg");
let count=0;

let winningp = [
    [0,1,2],
    [0,4,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const showdraw = () => {
    msg.innerText = `Match Draw`;
    winnermsg.classList.remove("hide");
    reset.disabled=true;
};

const showwinner = (winner) => {
    msg.innerText = `Congratulations, winner is ${winner}`;
    winnermsg.classList.remove("hide");
    reset.disabled=true;
};

const gamereset = () => {
    turn = false;
    reset.disabled=false;
    count=0;
    enablebuttons();
    winnermsg.classList.add("hide");
};

const enablebuttons = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const disablebuttons = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        count++;

        if (turn) {
            box.innerText = "O";
            turn = false;
        } else {
            box.innerText = "X";
            turn = true;
        }

        box.disabled = true;
        checkwinner();
    });
});

const checkwinner = () => {

    for (let p of winningp) {

        let p1 = boxes[p[0]].innerText;
        let p2 = boxes[p[1]].innerText;
        let p3 = boxes[p[2]].innerText;

        if (p1 !== "" && p2 !== "" && p3 !== "") {

            if (p1 === p2 && p2 === p3) {

                disablebuttons();
                showwinner(p1);
                return;
            }
            

        }
    }
    if(count==9){
                 disablebuttons();
                showdraw();
                return;

            }
};

reset.addEventListener("click", gamereset);
newgame.addEventListener("click", gamereset);
