
let pixelElemek = document.getElementById("px")
let kontener = document.getElementById("container")

AddTable()
{
    let sorokEleme = document.getElementById("rows");
    let oszlopokEleme = document.getElementById("columns");
    let osszezaras = document.getElementById("collapse");
    let korvonalSzelesseg = document.getElementById("border_width");
    let ujTabla = document.createElement("table");

    let sorokSzamanakOsszege = sorokEleme.value;
    let oszlopokSzamanakOsszege = oszlopokEleme.value;
    let korvonalSzelessegErteke = korvonalSzelesseg.value;
    let ujSorElem = document.createElement("tr");
    for (let i = 0; i < sorokEleme; i++) {
        let soronkentiUjElem = document.createElement("td");
        soronkentiUjElem.style.border = `${korvonalSzelesseg}px solid black`;
        soronkentiUjElem.textContent = Math.random(1000,9999);
        ujSorElem.append(soronkentiUjElem);
    }
    ujTabla.append(ujSorElem)



}
