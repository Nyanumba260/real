// use a function to introduce a new p tag  with the plain text "our JS events are working"








function new_plain_text() {
    document.createElement("p").textContent = "our JS events are working";
const p = document.createElement("p");
p.textContent = "our JS events are working";
document.body.appendChild(p);
}

function new_plain_text2() {
    document.getElementsByClassName("change_color")[0].style.color = "green";
}



// function to display values entred
function showValue() {
    let name = document.getElementById("username").value;
    console.log(name);
    alert(name);
}