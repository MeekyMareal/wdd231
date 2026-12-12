const hamButton = document.querySelector('#menu');
const navBtn = document.querySelector('.nav')

hamButton.addEventListener('click', () => {
    hamButton.classList.toggle('show');
    navBtn.classList.toggle('show');
    const isExpanded = navBtn.classList.contains('show');
    hamButton.setAttribute('aria-expanded', isExpanded);
});


const timeInput = document.querySelector("#timestamp");
if (timeInput) {
    timeInput.value = new Date().toLocaleString();
}

async function fetchServices() {
    const response = await fetch("data/services.json");
    if (!response.ok) {
        throw new Error("Failed to load:" + response.status);
    }
    const services = await response.json();
    return services;
}

function renderServices(services) {
    const container = document.querySelector("#option");

    services.forEach(function (service) {
    const option = document.createElement("option");
        option.value = service.name;
        option.textContent = service.name;
        container.appendChild(option);
    });
}

async function displayServices() {
    try {
        const services = await fetchServices();
        renderServices(services);
    } catch (error) { 
        console.error(error.message); 
    }
}

displayServices();



async function fetchReviews() {
    const response = await fetch("data/reviews.json");
    if (!response.ok) {
        throw new Error("Failed to load: " + response.status);
    }
    const reviews = await response.json();
    return reviews;
}

function showSpotlights(reviews) {
    const container = document.querySelector("#reviews");

    const branch = reviews.filter((review) => {
        const address = review.branch.toLowerCase();
        return address === "lagos" || address === "benin" || address === "abuja";
    });
    const random = branch.sort(() => 0.5 - Math.random()).slice(0, 4);
        

    container.innerHTML = random
        .map((spot) => {
            return `
                <div class="spot-service">
                  <div>
                    <img src="${spot.image}" width="85" height="85" alt="${spot.name} photograph" loading="lazy">
                    <h3>${spot.name}</h3>
                    <p>${spot.branch} • ${spot.stars}</p>
                    <p>${spot.review}</p>
                  </div>
                </div>
            `;
        })
        .join("");
}

async function displayReviews() {
    try {
        const reviews = await fetchReviews();
        showSpotlights(reviews);
    } catch (error) { 
        console.error(error.message); 
    }
}

document.addEventListener("DOMContentLoaded", displayReviews);



document.getElementById("currentYear").textContent = new Date().getFullYear();