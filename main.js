const counter = document.querySelectorAll('.counter');
counter.forEach((counter) => {
    counter.innerText = '0';
    const updateCounter = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = target / 200;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCounter, 10);
        } else {
            counter.innerText = target;
        }
    };
    updateCounter();
});

const testimonials = document.querySelectorAll('.testimonial');
let index = 0;
setInterval(() => {
    testimonials[index].classList.remove('active-testimonial');
    index = (index + 1) % testimonials.length;
    testimonials[index].classList.add('active-testimonial');
}, 5000);

// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});


