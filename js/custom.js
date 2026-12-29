// const assignments = document.querySelector("#assignments");

// assignments.addEventListener("change", function () {
//     if (assignments.value !== "") {
//         window.location.href = assignments.value;
//     }
// });



const body = document.querySelector("body");

function toggleDarkMode() {
    body.classList.toggle("dark-mode");
}

const button = document.querySelector("button");
button.addEventListener("click", toggleDarkMode);