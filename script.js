
function lightmode() {
  var element = document.body;
  element.classList.toggle("light-mode");
}
document.getElementById("button").addEventListener("click",  lightmode);
