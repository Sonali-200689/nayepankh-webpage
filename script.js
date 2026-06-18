const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    
    navLinks.classList.toggle('active');
});


const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            
            entry.target.classList.add('show-element');
        }
    });
}, {
    threshold: 0.1 
});

const hiddenElements = document.querySelectorAll('.hidden-element');


hiddenElements.forEach((el) => observer.observe(el));

// --- MODAL LOGIC ---
const modal = document.getElementById('donate-modal');
const donateBtns = document.querySelectorAll('.donate-btn'); // Grabs any button with this class
const closeBtn = document.querySelector('.close-btn');
const donateForm = document.getElementById('donate-form');

// 1. Open the modal when any "Donate Now" button is clicked
donateBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Change display from 'none' to 'flex' so the CSS centering works
        modal.style.display = 'flex'; 
    });
});

// 2. Close the modal when the 'X' is clicked
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// 3. Close the modal when clicking anywhere outside of the white form box
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// 4. Simulate form submission for the demo
donateForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevents the page from reloading
    alert('Thank you for your simulated donation!');
    modal.style.display = 'none'; // Close the modal after clicking OK
    donateForm.reset(); // Clears the form fields
});