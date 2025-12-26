let myContainer = document.getElementById("myContainer");
let mainHeading = document.createElement("h1");
mainHeading.textContent = "Main heading element appended dynamically";
mainHeading.style.color = "#0000ff";
mainHeading.style.fontWeight = "600";
mainHeading.style.fontFamily = "Roboto";
myContainer.appendChild(mainHeading);