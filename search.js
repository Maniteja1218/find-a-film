
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");

const searchSection = document.getElementById("search-results-section");
const searchResults = document.getElementById("search-results");

searchButton.addEventListener("click", async function () {
    const searchText = searchInput.value.trim();

    if (searchText === "") {
        searchSection.style.display = "none";
        searchResults.replaceChildren();
        alert("Please enter a movie name");
        return;
    }

    searchSection.style.display = "block";
    searchResults.textContent = "Searching...";

    try {
        const movies = await searchMovies(searchText);

        if (movies.length === 0) {
            searchResults.textContent = "No movies found.";
            return;
        }

        displayMovies(movies, searchResults);

    } catch (error) {
        console.log(error);
        searchResults.textContent = "Something went wrong. Please try again.";
    }
});

searchInput.addEventListener("input", function () {
    if (searchInput.value.trim() === "") {
        searchSection.style.display = "none";
        searchResults.replaceChildren();
    }
});

searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchButton.click();
    }
});
