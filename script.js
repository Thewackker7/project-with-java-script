//const body = document.getElementsByTagName("body")[0];
const body = document.body;
function changeBackground(name){
    body.style.backgroundColor=name;
}
function userdef(){
    let user = document.getElementById("code3").value;
    changeBackground(user);
}
