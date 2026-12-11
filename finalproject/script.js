let carPhoto = document.getElementById("car-photo");
let nextButton = document.getElementById("next-button");

let photos = [
  "images/mc12.jpg",
  "images/gt3.jpg",
  "images/vietnam.jpg"
];

let photos2x = [
  "images/mc12-2x.jpg 2x",
  "images/gt3-2x.jpg 2x",
  "images/vietnam-2x.jpg 2x"
];

let photoText = [
  "Maserati MC12 parked by the ocean",
  "Porsche 911 GT3 driving down an open highway",
  "Scooter rider passing a red truck in Ho Chi Minh City, Vietnam"
];

let photoNumber = 0;

function showNextPhoto() {
  photoNumber++;

  if (photoNumber >= photos.length) {
    photoNumber = 0;
  }

  carPhoto.src = photos[photoNumber];
  carPhoto.srcset = photos2x[photoNumber];
  carPhoto.alt = photoText[photoNumber];
}

nextButton.addEventListener("click", showNextPhoto);