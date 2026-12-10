const hamButton = document.querySelector('#menu');
const navBtn = document.querySelector('.nav')
const isOpen = hamButton.classList.contains('show');
hamButton.addEventListener('click', () => {
    hamButton.classList.toggle('show');
    navBtn.classList.toggle('show');
    hamButton.setAttribute('aria-expanded', isOpen);
});

import { price } from "../data/price.mjs";
console.log(price);

function displayPrice(priceCard) {
    let container = document.querySelector('#price');

    for (let i = 0; i < priceCard.length; i++) {
        const index = priceCard[i];

        container.innerHTML += `
            <div class="price-card">
                <h3>${index.name}</h3>
                <p><span>Duration:</span> ${index.durationMinutes} Minutes</p>
                <p>$${index.price}</p>
                <p><span>Category:</span> ${index.category}</p>
            </div>
        `;
    }
    
}

displayPrice(price);


const barberDetail1 = document.querySelector('#barberDetail1');
const barberDialog1 = document.querySelector('#barber-dialog1');
const closeModal1 = document.querySelector('#closeModal1');

const barberDetail2 = document.querySelector('#barberDetail2');
const barberDialog2 = document.querySelector('#barber-dialog2');

const barberDetail3 = document.querySelector('#barberDetail3');
const barberDialog3 = document.querySelector('#barber-dialog3');

barberDetail1.addEventListener("click",  () => {
    barberDialog1.showModal();
});

closeModal1.addEventListener("click",  () => {
    barberDialog1.close();
});
barberDetail2.addEventListener("click",  () => {
    barberDialog2.showModal();
});

closeModal2.addEventListener("click",  () => {
    barberDialog2.close();
});
barberDetail3.addEventListener("click",  () => {
    barberDialog3.showModal();
});

closeModal3.addEventListener("click",  () => {
    barberDialog3.close();
});

document.getElementById("currentYear").textContent = new Date().getFullYear();