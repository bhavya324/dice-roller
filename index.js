const button = document.getElementById("mybutton");
const label = document.getElementById("mylabel");
const min=1;
const max=6;
let randomNum;
button.onclick = function(){
    randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
    label.textContent = randomNum;
}