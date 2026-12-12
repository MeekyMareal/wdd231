

async function  fetchData() {
    const response = await fetch("data/services.json");
    if (!response.ok) {
        throw new Error("Failed to load: " + response.status);
    }
    const services = await response.json();
    return services;
    
}

function renderServices(services) {
    const container = document.querySelector("#services");
    services.forEach((service) => {
        const card = document.createElement("div");
        const name = document.createElement("h3");
        name.textContent = service.name;

        card.append(name);
        container.appendChild(card);
    });
}

async function displayData() {
    try {
        const services = await fetchData();
        renderServices(services);
    } catch (error) {
        console.error (error.message);
    }
    
}
displayData();







































// async function fetchData() {
//     const response = await fetch("data/services.json");
//     if (!response.ok) {
//         throw new Error ("Failed to load: " + response.status);
//     }
//     const services = await response.json();
//     return services;
// }

// function render(services) {
//     const container = document.querySelector("#services");
//     services.forEach((service) => {
//         const card = document.createElement("div");
//         card.classList.add("service-card");
//         const name = document.createElement("h3");
//         name.textContent = service.name;
//         card.append(name);
//         container.appendChild(card);
//     });
// }

// async function displayData() {
//     try {
//         const services = await fetchData();
//         render(services);
//     } catch (error) {
//         console.error (error.message);
//     }
// }

// displayData();