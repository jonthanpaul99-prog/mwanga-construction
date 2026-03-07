const form = document.getElementById('contact-form');
const successMessage = document.getElementById('successMessage');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value.trim();

    // basic required check
    if (!name || !email || !message || !phone || !subject) {
        successMessage.textContent = "Please fill in all required fields.";
        successMessage.style.color = "red";
        return;
    }

    // validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        successMessage.textContent = "Please enter a valid email address.";
        successMessage.style.color = "red";
        return;
    }

    // optional phone validation (10 digits or with country code)
    const phonePattern = /^\+?\d{7,15}$/;
    if (!phonePattern.test(phone)) {
        successMessage.textContent = "Please enter a valid phone number.";
        successMessage.style.color = "red";
        return;
    }

    // success
    successMessage.textContent = "Thank you for your message! We'll get back to you soon.";
    successMessage.style.color = "green";
    form.reset();
});
