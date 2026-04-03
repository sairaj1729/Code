document.getElementById('searchBar').addEventListener('keyup', filterMesses);
document.getElementById('cuisineFilter').addEventListener('change', filterMesses); // Changed to match the correct ID

function filterMesses() {
    const query = document.getElementById('searchBar').value.toLowerCase();
    const selectedCuisine = document.getElementById('cuisineFilter').value; // Changed to match the correct ID
    const messCards = document.querySelectorAll('.mess-card');

    messCards.forEach(function(card) {
        const name = card.dataset.name.toLowerCase();
        const cuisine = card.dataset.cuisine.toLowerCase();

        // Check if the mess matches the search query
        const matchesQuery = name.includes(query) || cuisine.includes(query);

        // Check if the mess matches the selected cuisine
        const matchesCuisine = selectedCuisine === 'all' || cuisine === selectedCuisine.toLowerCase();

        // Show or hide the card based on the filters
        if (matchesQuery && matchesCuisine) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

