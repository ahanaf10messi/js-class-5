
let changeButton = document.querySelector(".change_button");

changeButton.addEventListener("click", function () {

    let red = Math.round(Math.random() * 255);

    let green = Math.round(Math.random() * 255);

    let blue = Math.round(Math.random() * 255);

    let randomClr = (`rgb(${red}, ${green}, ${blue})`);
    document.body.style.backgroundColor = randomClr
});

let range = document.querySelector(".range");

range.addEventListener("input", function () {
    let reslt = document.querySelector(".result")
    reslt.innerHTML = range.value
})