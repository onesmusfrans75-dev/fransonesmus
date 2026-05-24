// Grab the elements
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

// Toggle sidebar on mobile click
menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x'); // Turns 3 bars into an 'X'
    navbar.classList.toggle('active'); // Slides navigation display open/close
};

// Close menu automatically when clicking any link
window.onscroll = () => {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};