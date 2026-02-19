let sorok = document.getElementById("rows");
let oszlopok = document.getElementById("columns");
let kontener = document.getElementById("container")
let pixelElemek = document.getElementById("px")
let korvonalSzelesseg = document.getElementById("border_width");
let osszezaras = document.getElementById("collapse");
let kiemeles = document.getElementById("kiemeles");
function AddTable() {
    let ujTabla = document.createElement("table");
    for (let i = 0; i < sorok.value; i++) {
        let ujSorElem = document.createElement("tr");
        for (let j = 0; j < oszlopok.value; j++) {
            let tipus = "td";
            if (kiemeles.checked && (i === 0 || j === 0)) {
                tipus = "th"
            }
            let soronkentiUjElem = document.createElement(tipus);
            soronkentiUjElem.style.border = `${korvonalSzelesseg.value}px solid black`;
            soronkentiUjElem.textContent = Math.round(Math.random() * 9000 + 1000);
            ujSorElem.append(soronkentiUjElem);
        }
        ujTabla.append(ujSorElem);
    }
    if (osszezaras.checked) {
        ujTabla.style.borderCollapse = "collapse";
    }
    kontener.appendChild(ujTabla);
    kontener.appendChild(document.createElement("hr"));

}

function RefreshPX() {
    pixelElemek.textContent = korvonalSzelesseg.value + "px"
}

function Delete() {
    kontener.innerHTML = "";
}

