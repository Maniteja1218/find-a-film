const watchlistContainer = document.getElementById("watchlist-movies");
let watchlist = [];

try {
    watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
} catch (error) {
    console.log("Could not load watchlist:", error);
}

function saveWatchlist() {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
}

function addToWatchlist(movie) {
    const alreadySaved = watchlist.some(savedMovie => {
        return savedMovie.id === movie.id;
    });

    if (alreadySaved) {
        alert("Movie is already in your watchlist!");
        return;
    }

    watchlist.push(movie);

    saveWatchlist();
    displayWatchlist();

    alert("Movie added to your watchlist!");
}

function removeFromWatchlist(movieId) {
    watchlist = watchlist.filter(movie => {
        return movie.id !== movieId;
    });

    saveWatchlist();
    displayWatchlist();
}

function displayWatchlist() {
    if (watchlist.length === 0) {
        watchlistContainer.innerHTML = "<p>Your watchlist is empty.</p>";
        return;
    }

    displayMovies(watchlist, watchlistContainer, true);
}
