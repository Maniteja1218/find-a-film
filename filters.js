
const genreFilter = document.getElementById("genre-filter");
const yearFilter = document.getElementById("year-filter");

const applyFiltersButton = document.getElementById("apply-filters");
const filteredMoviesContainer = document.getElementById("filtered-movies");
const resetFiltersButton = document.getElementById("reset-filters");

async function loadGenres() {
    try {
        const genres = await getMovieGenres();

        genres.forEach(genre => {
            const option = document.createElement("option");

            option.value = genre.id;
            option.textContent = genre.name;

            genreFilter.appendChild(option);
        });

    } catch (error) {
        console.log(error);

        genreFilter.innerHTML = '<option value="">Genres unavailable</option>';
    }
}

function loadYears() {
    const currentYear = new Date().getFullYear();

    for (let year = currentYear; year >= 1950; year--) {
        const option = document.createElement("option");

        option.value = year;
        option.textContent = year;

        yearFilter.appendChild(option);
    }
}

async function applyFilters() {
    const genre = genreFilter.value;
    const year = yearFilter.value;

    filteredMoviesContainer.textContent = "Loading movies...";

    try {
        const movies = await getFilteredMovies(genre, year);

        if (movies.length === 0) {
            filteredMoviesContainer.textContent = "No movies found.";
            return;
        }

        displayMovies(movies, filteredMoviesContainer);

    } catch (error) {
        console.log(error);

        filteredMoviesContainer.textContent =
            "Could not load movies. Please try again.";
    }
}
function resetFilters() {
    genreFilter.value = "";
    yearFilter.value = "";

    filteredMoviesContainer.innerHTML =
        "<p>Choose your filters and click Apply Filters.</p>";
}

resetFiltersButton.addEventListener("click", resetFilters);
applyFiltersButton.addEventListener("click", applyFilters);


loadGenres();
loadYears();
