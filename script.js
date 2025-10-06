const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.getElementById("palette-container");

generateBtn.addEventListener("click", generatePalette);

paletteContainer.addEventListener("click", function(e) {
    let hexValue = null;
    let copyButton = null;

    if (e.target.classList.contains("copy-btn")) {
        hexValue = e.target.previousElementSibling.textContent;
        copyButton = e.target;
    } else if (e.target.classList.contains("color")) {
        hexValue = e.target.nextElementSibling.querySelector(".hex-value").textContent;
        copyButton = e.target.nextElementSibling.querySelector(".copy-btn");
    }

    if (hexValue) {
        navigator.clipboard.writeText(hexValue)
            .then(() => showCopySuccess(copyButton))
            .catch((err) => console.error("Could not copy text: ", err));
    }
});

function showCopySuccess (element){
  element.classList.remove("far", "fa-copy")
  element.classList.add("fas", "fa-check")

  element.style.color = "#48bb78"

  setTimeout(() => {
element.classList.remove("fas", "fa-check")
element.classList.add("far", "fa-copy")
element.style.color=""
  },1500)
}

function generatePalette() {
    const colors = [];

    for (let i =0; i < 5; i++)  {
        colors.push(generateRandomColor());
    }
 updatePaletteDisplay(colors)
}

function generateRandomColor(){
    const letters = "0123456789ABCDEF"
    let color ="#"

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random()* 16)]
    }
    return color;
}

function updatePaletteDisplay(colors){
    const colorBoxes = document.querySelectorAll(".color-box")

    colorBoxes.forEach((box, index) => {
        const color = colors[index]
        const colorDiv = box.querySelector(".color")
        const hexValue = box.querySelector(".hex-value")

        colorDiv.style.backgroundColor = color;
        hexValue.textContent = color;
    })
}

generatePalette();