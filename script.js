
function lightmode() {
  var element = document.body;
  element.classList.toggle("light-mode");
}

// Only add event listener if the button element exists
document.addEventListener('DOMContentLoaded', function() {
  var button = document.getElementById("button");
  if (button) {
    button.addEventListener("click", lightmode);
  }
});
