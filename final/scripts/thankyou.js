const hamButton = document.querySelector('#menu');
const navBtn = document.querySelector('.nav')

hamButton.addEventListener('click', () => {
    hamButton.classList.toggle('show');
    navBtn.classList.toggle('show');
    const isExpanded = navBtn.classList.contains('show');
    hamButton.setAttribute('aria-expanded', isExpanded);
});

const formInfo = new URLSearchParams(window.location.search);
let date = formInfo.get("timestamp");
if (date === null || date === "") {
    date = new Date().toLocaleString();
}
document.querySelector("#date-submit").textContent = date;

const form = document.getElementById('form');
form.innerHTML = `
    <p>Appointment scheduled for ${formInfo.get('first')}, ${formInfo.get('last')} With the following information:</p>
    <p>Email: ${formInfo.get('email')}</p>
    <p>Phone: ${formInfo.get('phone')}</p>
    <p>Preferred Stylist: ${formInfo.get('stylist')}</p>
    <p>Type of Services: ${formInfo.get('service')}</p>
    <p>Date of Appointment: ${formInfo.get('date')}</p>
    <p>See you soon!!</p>
`;

const visitText = document.querySelector("#booking");
let count = Number(localStorage.getItem("visitCount")) + 1;
localStorage.setItem("visitCount", count);

    if (count === 1) {
        visitText.textContent = `Congratulations on your first appointment! Book 5 times to win a free hair treatment (${count}/5).`;
    } else if (count === 2 || count === 3 || count === 4) {
        visitText.textContent = `Book 5 times to win a free hair treatment (${count}/5).`;
    } else if (count === 5) {
        visitText.textContent = `You have just won a free hair treatment! Send "AB12" to "+23489878987" to claim.`;
    } else {
        visitText.textContent = `You have visited this page ${count} time(s).`;
    }

document.getElementById("currentYear").textContent = new Date().getFullYear();