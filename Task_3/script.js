// 1. Select the elements
const bookBtn = document.getElementById('book-btn');
const bookedDisplay = document.getElementById('booked-count');
const availableDisplay = document.getElementById('available-count');
// 2. Set initial values
let booked = 0;
let available = 25;

// 3. Add the click logic
bookBtn.addEventListener('click', () => {
    if (available > 0) {
        // Increment & Decrement
        booked++;
        available--;

        // Update the UI
        bookedDisplay.textContent = booked;
        availableDisplay.textContent = available;
    } else {
        // Optional: Disable button if sold out
        bookBtn.textContent = "Sold Out";
        bookBtn.style.background = "#444";
        bookBtn.disabled = true;
    }
});