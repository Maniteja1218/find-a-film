
const trendingContainer = document.getElementById("trending-movies");
const popularContainer = document.getElementById("popular-movies");

function displayMovies(movies, container, isWatchlist = false) {
    container.innerHTML = "";

    movies.forEach(movie => {
        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.addEventListener("click", function () {
            showMovieDetails(movie.id);
        });

        if (movie.poster_path) {
            const image = document.createElement("img");

            image.src = IMAGE_URL + movie.poster_path;
            image.alt = movie.title;

            card.appendChild(image);
        }

        const title = document.createElement("h3");
        title.textContent = movie.title;

        card.appendChild(title);

        const watchlistButton = document.createElement("button");
        watchlistButton.classList.add("watchlist-button");

        if (isWatchlist) {
            watchlistButton.textContent = "Remove from Watchlist";

            watchlistButton.addEventListener("click", function (event) {
                event.stopPropagation();
                removeFromWatchlist(movie.id);
            });

        } else {
            watchlistButton.textContent = "Add to Watchlist";

            watchlistButton.addEventListener("click", function (event) {
                event.stopPropagation();
                addToWatchlist(movie);
            });
        }

        card.appendChild(watchlistButton);
        container.appendChild(card);
    });
}


async function showMovies() {
    try {
        const trendingMovies = await getTrendingMovies();
        displayMovies(trendingMovies, trendingContainer);

        const popularMovies = await getPopularMovies();
        displayMovies(popularMovies, popularContainer);

    } catch (error) {
        console.log(error);

        trendingContainer.textContent =
            "Could not load trending movies.";

        popularContainer.textContent =
            "Could not load popular movies.";
    }
}

showMovies();
displayWatchlist();