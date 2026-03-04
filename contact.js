const form = document.getElementById('contact-form');
const successMessage = document.getElementById('successMessage');

form.addEventListener('submit', function(event) {
    event.preventDefault()});

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;

    if (name && email && message && phone && subject) {
        successMessage.textContent = "Thank you for your message! We'll get back to you soon.";
        form.reset();
    } else {
        successMessage.textContent = "Please fill in all required fields.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        successMessage.textContent = "Please enter a valid email address.";
        return;
    }
    const phonePattern = /^\d{10}$/;
    if (!phonePattern.test(phone)) {
        successMessage.textContent = "Please enter a valid 10-digit phone number.";
        return;
    }
    successMessage.textContent = "Message sent successfully!";
    successMessage.style.color = "green";
    form.reset();

