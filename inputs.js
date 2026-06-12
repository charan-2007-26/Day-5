function Greeting_afternoon() {
    let text = document.getElementById("greet");
    text.innerHTML = "Good afternoon!";
}

function change_Theme() {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
}

function Bulb_on() {
    let bulb = document.getElementById("bulb");
    bulb.src = "c:\\Users\\chara\\Downloads\\bulb_on.jpeg";
}

function Bulb_off() {
    let bulb = document.getElementById("bulb");
    bulb.src = "c:\\Users\\chara\\Downloads\\bulb_off.jpeg";
}