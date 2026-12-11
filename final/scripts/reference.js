const hamButton = document.querySelector('#menu');
const navBtn = document.querySelector('.nav')

hamButton.addEventListener('click', () => {
    hamButton.classList.toggle('show');
    navBtn.classList.toggle('show');
    const isExpanded = navBtn.classList.contains('show');
    hamButton.setAttribute('aria-expanded', isExpanded);
});


document.getElementById("currentYear").textContent = new Date().getFullYear();

