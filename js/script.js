function incrementar(){
    const cont = document.getElementById("cont");
    cont.textContent = parseInt(cont.textContent) + 1;
}
function decrementar(){
    const cont = document.getElementById("cont");
    cont.textContent = parseInt(cont.textContent) -1;
}
function Resetar(){
    const cont = document.getElementById("cont");
    cont.textContent = parseInt(cont.textContent) *0;
}