const hamButton = document.querySelector('#menu');
const navBtn = document.querySelector('.nav')

hamButton.addEventListener('click', () => {
    hamButton.classList.toggle('show');
    navBtn.classList.toggle('show');
    const isExpanded = navBtn.classList.contains('show');
    hamButton.setAttribute('aria-expanded', isExpanded);
});

async function fetchServices() {
    const response = await fetch("data/services.json");
    if (!response.ok) {
        throw new Error("Failed to load:" + response.status);
    }
    const services = await response.json();
    return services;
}

function renderServices(services) {
    const container = document.querySelector("#service");

    services.forEach(function (service) {
        const card = document.createElement("div");
        card.classList.add("service-card");

        const icons = document.createElement("img");
        icons.src = service.icon;
        icons.alt = service.name + " icon";
        icons.width = 48;
        icons.height = 48;
        icons.loading = "lazy";
        const name = document.createElement("h3");
        name.textContent = service.name;

        const description = document.createElement("p");
        description.textContent = service.description;

        card.append(icons, name, description);
        container.appendChild(card);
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

document.getElementById("currentYear").textContent = new Date().getFullYear();