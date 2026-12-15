
let positions = {
    economic: 0,
    luxury: 0,
    campers: 0
};

function moveSlide(id, direction) {
    let slider = document.getElementById(id);

    positions[id] += direction * 3;

    if (positions[id] < 0) {
        positions[id] = 3;
    }

    if (positions[id] > 3) {
        positions[id] = 0;
    }

    let card = slider.querySelector(".car-card");
    let gap = 12;
    let width = card.offsetWidth + gap;

    slider.style.transform = "translateX(-" + (positions[id] * width) + "px)";
}
