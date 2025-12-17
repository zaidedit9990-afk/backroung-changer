let colors = [
    { name: "Soft Blue", hex: "#A7C7E7" },
    { name: "Mint Green", hex: "#B7E4C7" },
    { name: "Lavender", hex: "#CDB4DB" },
    { name: "Peach", hex: "#FFC8A2" },
    { name: "Light Gray", hex: "#E5E5E5" },
    { name: "Sky", hex: "#90DBF4" }
];

function changeColor() {
    let random = Math.floor(Math.random() * colors.length);
    let selectedColor = colors[random];

    document.body.style.background = selectedColor.hex;
    document.getElementById("colorName").innerText = `Background Color is: ${selectedColor.name}`;
    document.getElementById("hexCode").innerText = `Hex: ${selectedColor.hex}`;
}