// Wait for the DOM to be fully loaded before executing JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Get the button element
    const helloButton = document.getElementById('helloButton');
    
    // Add click event listener to the button
    helloButton.addEventListener('click', function() {
        // Show an alert when the button is clicked
        alert('Hello! Thanks for visiting our website!');
        
        // Bonus: Change the button text after clicking
        helloButton.textContent = 'Thanks for clicking!';
        
        // Bonus: Change the button color after clicking
        helloButton.style.backgroundColor = '#27ae60';
    });
    
    // Bonus: Change section background on mouseover
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.addEventListener('mouseover', function() {
            this.style.backgroundColor = '#f9f9f9';
        });
        
        section.addEventListener('mouseout', function() {
            this.style.backgroundColor = 'white';
        });
    });
});