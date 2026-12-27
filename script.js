const colorPicker = document.getElementById("colorPicker");
const result = document.getElementById("result");
const copyButton = document.getElementById("copyButton");

colorPicker.addEventListener("input", changeColor);
copyButton.addEventListener("click", copyHex);

function changeColor() {
  const color = colorPicker.value;
  document.body.style.backgroundColor = color;
  result.textContent = color;
}

async function copyHex() {
  await navigator.clipboard.writeText(colorPicker.value);

  copyButton.textContent = "Copied!";

  setTimeout(() => {
    copyButton.textContent = "Copy HEX";
  }, 2000);
}