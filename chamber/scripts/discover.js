const hamButton = document.querySelector('#menu');
const navBtn = document.querySelector('.nav')

hamButton.addEventListener('click', () => {
    const isOpen = navBtn.classList.toggle('show');
    hamButton.classList.toggle('show', isOpen);
    hamButton.setAttribute('aria-expanded', isOpen);
});

import { places } from "../data/places.mjs";
console.log(places);

function displayPlaces(placesCard) {
    let container = document.getElementById('place');

    for (let i = 0; i < placesCard.length; i++) {
        const placeDetails = placesCard[i];

        container.innerHTML += `
            <section class="place-card">
                <h2>${placeDetails.name}</h2>
                <p class="description">${placeDetails.description}</p>
                <address>${placeDetails.address}</address>
                <figure><img src="${placeDetails.image}" width="400" height="300" alt="${placeDetails.name}" fetchpriority="high"></figure>
                <button type="button" class="learn">Learn More</button>


            </section>
        `;
    }
    const learnBtn = container.querySelectorAll(".learn");
    for (let i = 0; i < learnBtn.length; i++) {
        learnBtn[i].addEventListener("click", () => {
            placeDialog(placesCard[i]);
        });

    }
    
}
displayPlaces(places);
function placeDialog(place) {
    document.getElementById("category").textContent = `Category: ${place.category}`;
    document.getElementById("cost").textContent = `Cost: ${place.cost}`;
    learnDialog.showModal();
}
const learnDialog =  document.querySelector("#learnDialog")
const close = document.querySelector('#closeModal1');
close.addEventListener("click",  () => {
    learnDialog.close();
});

const visitText = document.getElementById("visit");
const lastVisit = localStorage.getItem("lastVisit");
const now = Date.now();
const day = 86400000;

if (lastVisit === null) {
    visitText.textContent = "Welcome! Let us know if you have any questions.";
} else {
    const days = Math.floor((now - Number(lastVisit)) / day);
    if (days < 1) {
        visitText.textContent = "Back so soon! Awesome!";
    } else if (days === 1) {
        visitText.textContent = "You last visited 1 day ago.";
    } else {
        visitText.textContent = `You last visited ${days} days ago.`;
    }
}

localStorage.setItem("lastVisit", now);

document.getElementById("currentYear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;