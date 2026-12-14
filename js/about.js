const images = [
"image/car1.png",
"image/car2.png",
"image/car3.png"
];

let number = 0;
const car = document.getElementById("car");

function showImage() {
if (!car || images.length === 0) return;
car.src = images[number];
}

function next() {
if (images.length === 0) return;
number++;
if (number >= images.length) {
number = 0;
}
showImage();
}

function prev() {
if (images.length === 0) return;
number--;
if (number < 0) {
number = images.length - 1;
}
showImage();
}

document.addEventListener("keydown", function (event) {
if (event.key === "ArrowRight") {
next();
} else if (event.key === "ArrowLeft") {
prev();
}
});

showImage();