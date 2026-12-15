const button = document.getElementById("button");

button.addEventListener("click", function() {
    const ellipse = document.getElementById("Ellipse_1");
    const illumination = document.getElementById("Illumination");

    ellipse.classList.remove("play");
    illumination.classList.remove("play");

    setTimeout(function() {
        ellipse.classList.add("play");
        illumination.classList.add("play");
    }, );

});
// idk it works so dont touch it