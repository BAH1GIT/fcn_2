let a = parseFloat(prompt("saisissez a:"));
let b = parseFloat(prompt("saisissez b:"));
let op = prompt("saisissez op (+,-,*,/,%):");


function ad(a, b) { return a + b; }
function sous(a, b) { return a - b; }
function multi(a, b) { return a * b; }
function div(a, b) { return b !== 0 ? a / b : "la division par 0 est impossible."; }
function mod(a, b) { return b !== 0 ? a % b : "la division par 0 est impossible."; }

function calcul(a, b, op) {
    switch (op) {
        case "+": return ad(a , b);
        case "-": return sous(a , b);
        case "*": return multi(a , b);
        case "/": return div(a , b);
        case "%": return mod(a , b);
        default: return "operateur inconnu";

    }
}

let result =  calcul(a,b,op);
alert("le resultat du calcul est :" + 
    result);

