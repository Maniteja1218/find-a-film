const detailsModal = document.getElementById("details-modal");
const detailsInfo = document.getElementById("details-info");
const closeDetails = document.getElementById("close-details");

async function showMovieDetails(movieId) {
    detailsModal.classList.add("show");
    detailsInfo.textContent = "Loading movie details...";

    try {
        const movie = await getMovieDetails(movieId);

        detailsInfo.replaceChildren();

        if (movie.poster_path) {
            const poster = document.createElement("img");

            poster.src = IMAGE_URL + movie.poster_path;
            poster.alt = movie.title;
            poster.classList.add("details-poster");

            detailsInfo.appendChild(poster);
        }

        const text = document.createElement("div");
        text.classList.add("details-text");

        const title = document.createElement("h2");
        title.textContent = movie.title;

        const release = document.createElement("p");
        release.textContent = "Release Date: " +
            (movie.release_date || "Not available");

        const rating = document.createElement("p");
        rating.textContent = "Rating: " +
            Number(movie.vote_average || 0).toFixed(1) + "/10";

        const overview = document.createElement("p");
        overview.textContent = movie.overview ||
            "No overview available.";

        const crew = movie.credits?.crew || [];
        const cast = movie.credits?.cast || [];

        const director = crew.find(person => {
            return person.job === "Director";
        });

        const directorInfo = document.createElement("p");
        directorInfo.textContent = "Director: " +
            (director ? director.name : "Not available");

        const castMembers = cast.slice(0, 5);

        const castInfo = document.createElement("p");
        const castNames = castMembers.map(actor => {
            return actor.name;
        }).join(", ");

        castInfo.textContent = "Top Cast: " +
            (castNames || "Not available");

        text.appendChild(title);
        text.appendChild(release);
        text.appendChild(rating);
        text.appendChild(overview);
        text.appendChild(directorInfo);
        text.appendChild(castInfo);

        detailsInfo.appendChild(text);

    } catch (error) {
        console.log(error);

        detailsInfo.textContent =
            "Could not load movie details.";
    }
}

closeDetails.addEventListener("click", function () {
    detailsModal.classList.remove("show");
});

detailsModal.addEventListener("click", function (event) {
    if (event.target === detailsModal) {
        detailsModal.classList.remove("show");
    }
});
