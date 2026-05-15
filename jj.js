let yo = document.getElementById("l");
let yoo = document.getElementById("k");
let ar = [1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
yoo.addEventListener("click", function () {
    let h = "#";

    for (let i = 0; i < 6; i++) {
        h += ar[gen()];

    }
    document.getElementById("l").textContent = h;
    document.body.style.background = h;
});
function gen() {
    return Math.floor(Math.random ()* ar.length);
}
// JavaScript source code

