const helloButton = document.getElementById("hello-button");
const helloMessage = document.getElementById("hello-message");

helloButton.addEventListener("click", () => {
  helloMessage.textContent = "Thanks for visiting my portfolio!";
});